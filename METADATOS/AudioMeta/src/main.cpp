// AudioMeta - Editor de metadatos y carátulas para MP3 y FLAC (Win32 + TagLib)
#ifndef UNICODE
#define UNICODE
#endif
#ifndef _UNICODE
#define _UNICODE
#endif
#define NOMINMAX
#include <windows.h>
#include <windowsx.h>
#include <commctrl.h>
#include <commdlg.h>
#include <shellapi.h>
#include <shlobj.h>
#include <shlwapi.h>
#include <shobjidl.h>
#include <uxtheme.h>
#include <initguid.h>
#include <wincodec.h>

#include <algorithm>
#include <cwctype>
#include <memory>
#include <set>
#include <string>
#include <vector>

#include "resource.h"
#include "tagcore.h"

// ============================================================================
// Identificadores
// ============================================================================
enum : int {
    IDM_ADDFILES = 1001,
    IDM_ADDFOLDER,
    IDM_REMOVE,
    IDM_CLEAR,
    IDM_SAVE,
    IDM_REVERT,
    IDM_EXIT,
    IDM_SELECTALL,
    IDM_COVER_SET,
    IDM_COVER_PASTE,
    IDM_COVER_REMOVE,
    IDM_COVER_EXPORT,
    IDM_OPT_RESIZE,
    IDM_OPT_ID3V24,
    IDM_OPEN_LOCATION,
    IDM_ABOUT,

    IDC_LIST = 2001,
    IDC_STATUS,
    IDC_COVER,
    IDC_COVER_INFO,
    IDC_HDR_COVER,
    IDC_HDR_TAGS,
    IDC_EDIT_BASE = 2100,   // + campo
    IDC_LABEL_BASE = 2200,  // + campo
};

enum : UINT {
    WM_APP_SELCHANGED = WM_APP + 1,
    WM_APP_ADDPENDING,
};

static const wchar_t *kClassName = L"AudioMetaMainWnd";
static const wchar_t *kAppName = L"AudioMeta";
static const wchar_t *kRegKey = L"Software\\AudioMeta";
static const ULONG_PTR kCopyDataId = 0x414D4554;  // 'AMET'

static const wchar_t *kFieldLabels[am::F_COUNT] = {
    L"Título", L"Artista", L"Álbum", L"Artista del álbum", L"Año",
    L"Pista", L"Disco", L"Género", L"Compositor", L"Comentario",
};

enum Column { COL_FILE, COL_TITLE, COL_ARTIST, COL_ALBUM, COL_YEAR, COL_TRACK, COL_GENRE,
              COL_COVER, COL_FORMAT, COL_LENGTH, COL_COUNT };
static const wchar_t *kColNames[COL_COUNT] = {
    L"Archivo", L"Título", L"Artista", L"Álbum", L"Año", L"Pista", L"Género",
    L"Carátula", L"Formato", L"Duración",
};
static const int kColWidths[COL_COUNT] = {220, 180, 140, 150, 50, 50, 100, 70, 62, 66};

// Colores
static const COLORREF kBg = RGB(243, 244, 247);
static const COLORREF kAccent = RGB(0, 95, 184);
static const COLORREF kAccentDisabled = RGB(160, 176, 196);
static const COLORREF kMuted = RGB(110, 116, 126);
static const COLORREF kBorder = RGB(214, 217, 223);

// ============================================================================
// Estado
// ============================================================================
struct Item {
    std::wstring path, name;
    am::TagData orig, cur;
    am::AudioInfo info;
    bool coverChanged = false;
    bool dirty() const { return coverChanged || cur.fields != orig.fields; }
};

enum CoverMode { COVER_NOSEL, COVER_NONE, COVER_SINGLE, COVER_MIXED };

static HINSTANCE g_inst;
static HWND g_hwnd, g_list, g_status, g_cover, g_coverInfo, g_hdrCover, g_hdrTags;
static HWND g_btnAddFiles, g_btnAddFolder, g_btnRemove, g_btnSave, g_btnRevert;
static HWND g_btnCoverSet, g_btnCoverPaste, g_btnCoverRemove, g_btnCoverExport;
static HWND g_edit[am::F_COUNT], g_label[am::F_COUNT];
static HACCEL g_accel;
static HFONT g_font, g_fontBold, g_fontHeader, g_fontHint;
static HBRUSH g_bgBrush;
static UINT g_dpi = 96;
static HICON g_icoAddFiles, g_icoAddFolder, g_icoRemove;

static std::vector<std::unique_ptr<Item>> g_items;
static bool g_updatingForm = false;
static bool g_selPending = false;
static bool g_busy = false;
static std::vector<std::wstring> g_pendingPaths;
static int g_sortCol = -1;
static bool g_sortAsc = true;

static CoverMode g_coverMode = COVER_NOSEL;
static am::Cover g_shownCover;     // carátula mostrada (con datos) cuando g_coverMode == COVER_SINGLE
static HBITMAP g_coverBmp = nullptr;
static uint64_t g_coverBmpHash = 0;
static int g_coverBmpW = 0, g_coverBmpH = 0, g_coverBmpBoxW = 0, g_coverBmpBoxH = 0;

// Opciones
static bool g_optResize = false;
static DWORD g_optMaxSide = 1000;
static bool g_optId3v24 = false;

// ============================================================================
// Utilidades generales
// ============================================================================
static int S(int v) { return MulDiv(v, (int)g_dpi, 96); }

static UINT dpiForWindow(HWND h) {
    typedef UINT(WINAPI * Fn)(HWND);
    static Fn fn = (Fn)(void *)GetProcAddress(GetModuleHandleW(L"user32.dll"), "GetDpiForWindow");
    if (fn && h) return fn(h);
    HDC dc = GetDC(nullptr);
    UINT d = GetDeviceCaps(dc, LOGPIXELSX);
    ReleaseDC(nullptr, dc);
    return d;
}

static std::wstring lower(std::wstring s) {
    for (auto &c : s) c = (wchar_t)towlower(c);
    return s;
}

static std::wstring extOf(const std::wstring &p) {
    const wchar_t *e = PathFindExtensionW(p.c_str());
    return lower(e ? e : L"");
}

static std::wstring fileNameOf(const std::wstring &p) { return PathFindFileNameW(p.c_str()); }

static bool isImageExt(const std::wstring &e) {
    static const wchar_t *exts[] = {L".jpg", L".jpeg", L".jfif", L".png", L".bmp", L".gif",
                                    L".webp", L".tif", L".tiff", L".heic", L".avif"};
    for (auto x : exts)
        if (e == x) return true;
    return false;
}

static std::wstring getText(HWND h) {
    int n = GetWindowTextLengthW(h);
    std::wstring s(n + 1, L'\0');
    GetWindowTextW(h, &s[0], n + 1);
    s.resize(n);
    return s;
}

static std::wstring replaceAll(std::wstring s, const std::wstring &a, const std::wstring &b) {
    size_t p = 0;
    while ((p = s.find(a, p)) != std::wstring::npos) {
        s.replace(p, a.size(), b);
        p += b.size();
    }
    return s;
}
static std::wstring toCtrl(const std::wstring &s) { return replaceAll(replaceAll(s, L"\r\n", L"\n"), L"\n", L"\r\n"); }
static std::wstring fromCtrl(const std::wstring &s) { return replaceAll(s, L"\r\n", L"\n"); }

static std::wstring fmtDuration(int sec) {
    wchar_t b[32];
    if (sec >= 3600)
        swprintf(b, 32, L"%d:%02d:%02d", sec / 3600, (sec / 60) % 60, sec % 60);
    else
        swprintf(b, 32, L"%d:%02d", sec / 60, sec % 60);
    return b;
}

static std::wstring fmtSize(size_t n) {
    wchar_t b[32];
    if (n < 1024 * 1024)
        swprintf(b, 32, L"%u KB", (unsigned)((n + 1023) / 1024));
    else {
        unsigned tenths = (unsigned)((n * 10 + 512 * 1024) / (1024 * 1024));
        swprintf(b, 32, L"%u,%u MB", tenths / 10, tenths % 10);
    }
    return b;
}

static std::wstring fmtKHz(int hz) {
    wchar_t b[32];
    if (hz % 1000 == 0)
        swprintf(b, 32, L"%d kHz", hz / 1000);
    else
        swprintf(b, 32, L"%d,%d kHz", hz / 1000, (hz % 1000) / 100);
    return b;
}

static std::wstring mimeShort(const std::wstring &m) {
    if (m == L"image/jpeg" || m == L"image/jpg") return L"JPEG";
    if (m == L"image/png") return L"PNG";
    if (m == L"image/gif") return L"GIF";
    if (m == L"image/bmp") return L"BMP";
    if (m == L"image/webp") return L"WebP";
    return m;
}

static int msg(const std::wstring &text, UINT flags = MB_ICONINFORMATION) {
    return MessageBoxW(g_hwnd, text.c_str(), kAppName, flags);
}

static bool readWholeFile(const std::wstring &path, am::Bytes &out, size_t maxBytes) {
    HANDLE h = CreateFileW(path.c_str(), GENERIC_READ, FILE_SHARE_READ, nullptr, OPEN_EXISTING, 0, nullptr);
    if (h == INVALID_HANDLE_VALUE) return false;
    LARGE_INTEGER sz;
    bool ok = GetFileSizeEx(h, &sz) && sz.QuadPart > 0 && (size_t)sz.QuadPart <= maxBytes;
    if (ok) {
        out.resize((size_t)sz.QuadPart);
        DWORD rd = 0;
        ok = ReadFile(h, out.data(), (DWORD)out.size(), &rd, nullptr) && rd == out.size();
    }
    CloseHandle(h);
    return ok;
}

static bool writeWholeFile(const std::wstring &path, const am::Bytes &data) {
    HANDLE h = CreateFileW(path.c_str(), GENERIC_WRITE, 0, nullptr, CREATE_ALWAYS, 0, nullptr);
    if (h == INVALID_HANDLE_VALUE) return false;
    DWORD wr = 0;
    bool ok = WriteFile(h, data.data(), (DWORD)data.size(), &wr, nullptr) && wr == data.size();
    CloseHandle(h);
    return ok;
}

// Deja que la ventana se repinte durante operaciones largas sin procesar clics ni teclas.
static void pumpPaint() {
    MSG m;
    while (PeekMessageW(&m, nullptr, WM_PAINT, WM_PAINT, PM_REMOVE)) DispatchMessageW(&m);
}

static void setStatus(int part, const std::wstring &s) {
    SendMessageW(g_status, SB_SETTEXTW, part, (LPARAM)s.c_str());
}

// ============================================================================
// Opciones persistentes (HKCU\Software\AudioMeta)
// ============================================================================
static DWORD regGetDword(const wchar_t *name, DWORD def) {
    DWORD v = 0, sz = sizeof(v);
    if (RegGetValueW(HKEY_CURRENT_USER, kRegKey, name, RRF_RT_REG_DWORD, nullptr, &v, &sz) == ERROR_SUCCESS)
        return v;
    return def;
}
static void regSetDword(const wchar_t *name, DWORD v) {
    RegSetKeyValueW(HKEY_CURRENT_USER, kRegKey, name, REG_DWORD, &v, sizeof(v));
}
static void loadOptions() {
    g_optResize = regGetDword(L"ResizeCovers", 0) != 0;
    g_optMaxSide = std::max<DWORD>(200, std::min<DWORD>(4000, regGetDword(L"CoverMaxSize", 1000)));
    g_optId3v24 = regGetDword(L"Id3v24", 0) != 0;
}
static void saveOptions() {
    regSetDword(L"ResizeCovers", g_optResize ? 1 : 0);
    regSetDword(L"CoverMaxSize", g_optMaxSide);
    regSetDword(L"Id3v24", g_optId3v24 ? 1 : 0);
}

// ============================================================================
// Imágenes con WIC (JPEG, PNG, BMP, GIF, TIFF, WebP...)
// ============================================================================
template <class T>
struct Com {
    T *p = nullptr;
    Com() = default;
    Com(const Com &) = delete;
    Com &operator=(const Com &) = delete;
    ~Com() {
        if (p) p->Release();
    }
    T **operator&() { return &p; }
    T *operator->() const { return p; }
    T *get() const { return p; }
    explicit operator bool() const { return p != nullptr; }
};

static IWICImagingFactory *wic() {
    static IWICImagingFactory *f = nullptr;
    if (!f)
        CoCreateInstance(CLSID_WICImagingFactory, nullptr, CLSCTX_INPROC_SERVER, IID_IWICImagingFactory,
                         (void **)&f);
    return f;
}

struct Pixels {
    UINT w = 0, h = 0, srcW = 0, srcH = 0;
    std::vector<BYTE> bgra;  // 32 bits BGRA sin premultiplicar, de arriba abajo
};

// Decodifica una imagen y, si hace falta, la escala para que quepa en fitW x fitH.
// fitW/fitH = 0 -> tamaño original. allowUpscale permite ampliar imágenes pequeñas.
static bool decodeImage(const unsigned char *p, size_t n, UINT fitW, UINT fitH, bool allowUpscale, Pixels &out) {
    IWICImagingFactory *f = wic();
    if (!f || n == 0 || n > 0x7FFFFFFF) return false;
    Com<IWICStream> st;
    if (FAILED(f->CreateStream(&st))) return false;
    if (FAILED(st->InitializeFromMemory((BYTE *)p, (DWORD)n))) return false;
    Com<IWICBitmapDecoder> dec;
    if (FAILED(f->CreateDecoderFromStream(st.get(), nullptr, WICDecodeMetadataCacheOnDemand, &dec))) return false;
    Com<IWICBitmapFrameDecode> frame;
    if (FAILED(dec->GetFrame(0, &frame))) return false;
    UINT w = 0, h = 0;
    frame->GetSize(&w, &h);
    if (!w || !h) return false;
    out.srcW = w;
    out.srcH = h;

    UINT tw = w, th = h;
    if (fitW && fitH) {
        double sc = std::min((double)fitW / w, (double)fitH / h);
        if (sc < 1.0 || allowUpscale) {
            tw = std::max<UINT>(1, (UINT)(w * sc + 0.5));
            th = std::max<UINT>(1, (UINT)(h * sc + 0.5));
        }
    }
    IWICBitmapSource *src = frame.get();
    Com<IWICBitmapScaler> scaler;
    if (tw != w || th != h) {
        if (FAILED(f->CreateBitmapScaler(&scaler))) return false;
        if (FAILED(scaler->Initialize(frame.get(), tw, th, WICBitmapInterpolationModeFant))) return false;
        src = scaler.get();
    }
    Com<IWICFormatConverter> conv;
    if (FAILED(f->CreateFormatConverter(&conv))) return false;
    if (FAILED(conv->Initialize(src, GUID_WICPixelFormat32bppBGRA, WICBitmapDitherTypeNone, nullptr, 0.0,
                                WICBitmapPaletteTypeCustom)))
        return false;
    out.w = tw;
    out.h = th;
    out.bgra.resize((size_t)tw * th * 4);
    if (FAILED(conv->CopyPixels(nullptr, tw * 4, (UINT)out.bgra.size(), out.bgra.data()))) return false;

    // Algunas imágenes (p. ej. del portapapeles) traen el canal alfa a cero: son opacas.
    bool allZero = true;
    for (size_t i = 3; i < out.bgra.size(); i += 4)
        if (out.bgra[i]) {
            allZero = false;
            break;
        }
    if (allZero)
        for (size_t i = 3; i < out.bgra.size(); i += 4) out.bgra[i] = 255;
    return true;
}

// Mezcla la transparencia sobre un color de fondo y devuelve BGR (3 bytes/píxel, filas de 'stride').
static std::vector<BYTE> flatten(const Pixels &px, COLORREF bg, UINT bytesPerPixel, UINT &stride) {
    stride = ((px.w * bytesPerPixel) + 3) & ~3u;
    std::vector<BYTE> out((size_t)stride * px.h, 0);
    const int br = GetRValue(bg), bgc = GetGValue(bg), bb = GetBValue(bg);
    for (UINT y = 0; y < px.h; ++y) {
        const BYTE *s = &px.bgra[(size_t)y * px.w * 4];
        BYTE *d = &out[(size_t)y * stride];
        for (UINT x = 0; x < px.w; ++x, s += 4, d += bytesPerPixel) {
            int a = s[3];
            d[0] = (BYTE)((s[0] * a + bb * (255 - a)) / 255);
            d[1] = (BYTE)((s[1] * a + bgc * (255 - a)) / 255);
            d[2] = (BYTE)((s[2] * a + br * (255 - a)) / 255);
            if (bytesPerPixel == 4) d[3] = 255;
        }
    }
    return out;
}

static bool encodeJpeg(const Pixels &px, float quality, am::Bytes &out) {
    IWICImagingFactory *f = wic();
    if (!f) return false;
    UINT stride = 0;
    std::vector<BYTE> bgr = flatten(px, RGB(255, 255, 255), 3, stride);
    IStream *ms = SHCreateMemStream(nullptr, 0);
    if (!ms) return false;
    bool ok = false;
    {
        Com<IWICBitmapEncoder> enc;
        Com<IWICBitmapFrameEncode> fe;
        Com<IPropertyBag2> bag;
        if (SUCCEEDED(f->CreateEncoder(GUID_ContainerFormatJpeg, nullptr, &enc)) &&
            SUCCEEDED(enc->Initialize(ms, WICBitmapEncoderNoCache)) &&
            SUCCEEDED(enc->CreateNewFrame(&fe, &bag))) {
            PROPBAG2 opt = {};
            opt.pstrName = (LPOLESTR)L"ImageQuality";
            VARIANT v;
            VariantInit(&v);
            v.vt = VT_R4;
            v.fltVal = quality;
            bag->Write(1, &opt, &v);
            WICPixelFormatGUID fmt = GUID_WICPixelFormat24bppBGR;
            if (SUCCEEDED(fe->Initialize(bag.get())) && SUCCEEDED(fe->SetSize(px.w, px.h)) &&
                SUCCEEDED(fe->SetPixelFormat(&fmt)) && IsEqualGUID(fmt, GUID_WICPixelFormat24bppBGR) &&
                SUCCEEDED(fe->WritePixels(px.h, stride, (UINT)bgr.size(), bgr.data())) &&
                SUCCEEDED(fe->Commit()) && SUCCEEDED(enc->Commit()))
                ok = true;
        }
    }
    if (ok) {
        STATSTG stat = {};
        ok = SUCCEEDED(ms->Stat(&stat, STATFLAG_NONAME));
        if (ok) {
            LARGE_INTEGER zero = {};
            ms->Seek(zero, STREAM_SEEK_SET, nullptr);
            out.resize((size_t)stat.cbSize.QuadPart);
            ULONG rd = 0;
            ok = SUCCEEDED(ms->Read(out.data(), (ULONG)out.size(), &rd)) && rd == out.size();
        }
    }
    ms->Release();
    return ok;
}

// Convierte cualquier imagen en una carátula válida: JPEG/PNG se guardan tal cual;
// el resto (WebP, BMP, GIF, TIFF...) se convierte a JPEG. Opcionalmente reduce el tamaño.
static bool prepareCover(const am::Bytes &in, am::Cover &out, std::wstring &err) {
    const std::wstring mime = am::detectImageMime(in.data(), in.size());
    int w = 0, h = 0;
    am::imageDimensions(in.data(), in.size(), w, h);
    const bool web = mime == L"image/jpeg" || mime == L"image/png";
    const bool tooBig = g_optResize && (UINT)std::max(w, h) > g_optMaxSide;
    if (web && w > 0 && !tooBig) {
        out = am::makeCover(in);
        return true;
    }
    Pixels px;
    UINT lim = g_optResize ? g_optMaxSide : 0;
    if (!decodeImage(in.data(), in.size(), lim, lim, false, px)) {
        err = L"No se reconoce el formato de la imagen. Usa JPG, PNG, WebP, BMP o GIF.";
        return false;
    }
    am::Bytes jpg;
    if (!encodeJpeg(px, 0.92f, jpg)) {
        err = L"No se pudo convertir la imagen a JPEG.";
        return false;
    }
    out = am::makeCover(std::move(jpg));
    return true;
}

// Imagen del portapapeles: PNG (navegadores), DIB (capturas, programas de dibujo) o un
// archivo de imagen copiado en el Explorador.
static bool clipboardImage(am::Bytes &out) {
    if (!OpenClipboard(g_hwnd)) return false;
    bool ok = false;
    UINT cfPng = RegisterClipboardFormatW(L"PNG");
    if (IsClipboardFormatAvailable(cfPng)) {
        if (HANDLE h = GetClipboardData(cfPng)) {
            if (void *p = GlobalLock(h)) {
                size_t n = GlobalSize(h);
                out.assign((BYTE *)p, (BYTE *)p + n);
                GlobalUnlock(h);
                ok = n > 8;
            }
        }
    }
    if (!ok && IsClipboardFormatAvailable(CF_DIB)) {
        if (HANDLE h = GetClipboardData(CF_DIB)) {
            if (auto *bih = (BITMAPINFOHEADER *)GlobalLock(h)) {
                size_t n = GlobalSize(h);
                DWORD colors = bih->biClrUsed ? bih->biClrUsed : (bih->biBitCount <= 8 ? (1u << bih->biBitCount) : 0);
                DWORD masks = (bih->biCompression == BI_BITFIELDS && bih->biSize == sizeof(BITMAPINFOHEADER)) ? 12 : 0;
                BITMAPFILEHEADER bfh = {};
                bfh.bfType = 0x4D42;
                bfh.bfSize = (DWORD)(sizeof(bfh) + n);
                bfh.bfOffBits = (DWORD)(sizeof(bfh) + bih->biSize + masks + colors * 4);
                out.resize(sizeof(bfh) + n);
                memcpy(out.data(), &bfh, sizeof(bfh));
                memcpy(out.data() + sizeof(bfh), bih, n);
                GlobalUnlock(h);
                ok = true;
            }
        }
    }
    if (!ok && IsClipboardFormatAvailable(CF_HDROP)) {
        if (HDROP hd = (HDROP)GetClipboardData(CF_HDROP)) {
            wchar_t path[MAX_PATH * 4];
            if (DragQueryFileW(hd, 0, path, (UINT)(sizeof(path) / sizeof(path[0]))) && isImageExt(extOf(path)))
                ok = readWholeFile(path, out, 64u << 20);
        }
    }
    CloseClipboard();
    return ok;
}

// ============================================================================
// Selección y lista
// ============================================================================
static std::vector<int> selectedIndices() {
    std::vector<int> v;
    int i = -1;
    while ((i = ListView_GetNextItem(g_list, i, LVNI_SELECTED)) != -1) v.push_back(i);
    return v;
}

static bool sameCover(const am::Cover &a, const am::Cover &b) {
    if (a.present() != b.present()) return false;
    return !a.present() || (a.hash == b.hash && a.size == b.size);
}

static int dirtyCount() {
    int n = 0;
    for (auto &it : g_items)
        if (it->dirty()) ++n;
    return n;
}

static std::wstring cellText(const Item &it, int col) {
    switch (col) {
        case COL_FILE: return it.dirty() ? L"● " + it.name : it.name;
        case COL_TITLE: return it.cur.fields[am::F_TITLE];
        case COL_ARTIST: return it.cur.fields[am::F_ARTIST];
        case COL_ALBUM: return it.cur.fields[am::F_ALBUM];
        case COL_YEAR: return it.cur.fields[am::F_YEAR];
        case COL_TRACK: return it.cur.fields[am::F_TRACK];
        case COL_GENRE: return it.cur.fields[am::F_GENRE];
        case COL_COVER: return it.cur.cover.present() ? L"Sí" : L"—";
        case COL_FORMAT: return it.info.format;
        case COL_LENGTH: return it.info.lengthSec > 0 ? fmtDuration(it.info.lengthSec) : L"";
    }
    return L"";
}

static std::wstring sortKey(const Item &it, int col) {
    switch (col) {
        case COL_FILE: return it.name;
        case COL_COVER: return it.cur.cover.present() ? L"1" : L"0";
        case COL_LENGTH: {
            wchar_t b[16];
            swprintf(b, 16, L"%08d", it.info.lengthSec);
            return b;
        }
        default: return cellText(it, col);
    }
}

static void refreshListCount() {
    ListView_SetItemCountEx(g_list, (int)g_items.size(), LVSICF_NOINVALIDATEALL | LVSICF_NOSCROLL);
    InvalidateRect(g_list, nullptr, TRUE);
}

static void scheduleSelRefresh() {
    if (!g_selPending) {
        g_selPending = true;
        PostMessageW(g_hwnd, WM_APP_SELCHANGED, 0, 0);
    }
}

// ============================================================================
// Barra de estado, título y botones
// ============================================================================
static std::wstring audioInfoText(const am::AudioInfo &i) {
    std::wstring s = i.format;
    if (i.format == L"FLAC" && i.bitsPerSample) s += L" · " + std::to_wstring(i.bitsPerSample) + L" bits";
    if (i.sampleRate) s += L" · " + fmtKHz(i.sampleRate);
    if (i.channels) s += i.channels == 1 ? L" · Mono" : (i.channels == 2 ? L" · Estéreo" : L" · " + std::to_wstring(i.channels) + L" canales");
    if (i.bitrate) s += L" · " + std::to_wstring(i.bitrate) + L" kbps";
    if (i.lengthSec) s += L" · " + fmtDuration(i.lengthSec);
    return s;
}

static void updateStatus() {
    auto sel = selectedIndices();
    std::wstring s0 = std::to_wstring(g_items.size()) + (g_items.size() == 1 ? L" archivo" : L" archivos");
    if (!sel.empty()) s0 += L" · " + std::to_wstring(sel.size()) + (sel.size() == 1 ? L" seleccionado" : L" seleccionados");
    setStatus(0, s0);
    int d = dirtyCount();
    setStatus(1, d ? std::to_wstring(d) + (d == 1 ? L" archivo con cambios sin guardar" : L" archivos con cambios sin guardar")
                   : L"Sin cambios pendientes");
    setStatus(2, sel.size() == 1 ? audioInfoText(g_items[sel[0]]->info) : L"");
}

static void updateDirtyUI() {
    int d = dirtyCount();
    std::wstring title = kAppName;
    title += L" — Editor de etiquetas MP3 y FLAC";
    if (d) title = L"● " + title + L" (" + std::to_wstring(d) + L" sin guardar)";
    SetWindowTextW(g_hwnd, title.c_str());
    EnableWindow(g_btnSave, d > 0);
    bool anySelDirty = false;
    for (int i : selectedIndices())
        if (g_items[i]->dirty()) {
            anySelDirty = true;
            break;
        }
    EnableWindow(g_btnRevert, anySelDirty);
    InvalidateRect(g_btnSave, nullptr, FALSE);
    updateStatus();
}

// ============================================================================
// Carátula: estado y dibujo
// ============================================================================
static void freeCoverBitmap() {
    if (g_coverBmp) DeleteObject(g_coverBmp);
    g_coverBmp = nullptr;
    g_coverBmpHash = 0;
}

static void updateCoverDisplay(const std::vector<int> &sel) {
    bool pending = false;
    for (int i : sel)
        if (g_items[i]->coverChanged) pending = true;

    if (sel.empty()) {
        g_coverMode = COVER_NOSEL;
        g_shownCover = am::Cover();
    } else {
        const am::Cover &c0 = g_items[sel[0]]->cur.cover;
        bool same = true;
        for (int i : sel)
            if (!sameCover(g_items[i]->cur.cover, c0)) {
                same = false;
                break;
            }
        if (!same) {
            g_coverMode = COVER_MIXED;
            g_shownCover = am::Cover();
        } else if (!c0.present()) {
            g_coverMode = COVER_NONE;
            g_shownCover = am::Cover();
        } else {
            g_coverMode = COVER_SINGLE;
            if (!(g_shownCover.present() && g_shownCover.hash == c0.hash && g_shownCover.data)) {
                if (c0.data) {
                    g_shownCover = c0;
                } else {
                    // Carátula que ya está en el archivo: se lee del disco solo para mostrarla.
                    am::Cover loaded;
                    if (am::readCover(g_items[sel[0]]->path, loaded) && loaded.hash == c0.hash)
                        g_shownCover = loaded;
                    else
                        g_shownCover = c0;
                }
            }
        }
    }

    std::wstring info;
    switch (g_coverMode) {
        case COVER_NOSEL: info = L""; break;
        case COVER_NONE: info = L"Sin carátula"; break;
        case COVER_MIXED: info = L"La selección tiene\ncarátulas distintas"; break;
        case COVER_SINGLE: {
            if (g_shownCover.width > 0)
                info = std::to_wstring(g_shownCover.width) + L" × " + std::to_wstring(g_shownCover.height) + L" px\n";
            info += mimeShort(g_shownCover.mime) + L" · " + fmtSize(g_shownCover.size);
            break;
        }
    }
    if (pending) info += L"\nPendiente de guardar";
    SetWindowTextW(g_coverInfo, info.c_str());

    const bool any = !sel.empty();
    EnableWindow(g_btnCoverSet, any);
    EnableWindow(g_btnCoverPaste, any);
    EnableWindow(g_btnCoverRemove, any && g_coverMode != COVER_NONE);
    EnableWindow(g_btnCoverExport, g_coverMode == COVER_SINGLE && g_shownCover.data != nullptr);
    InvalidateRect(g_cover, nullptr, FALSE);
}

static void drawCenteredText(HDC dc, RECT r, const std::wstring &text, HFONT font, COLORREF color) {
    HFONT old = (HFONT)SelectObject(dc, font);
    SetTextColor(dc, color);
    SetBkMode(dc, TRANSPARENT);
    RECT calc = r;
    DrawTextW(dc, text.c_str(), -1, &calc, DT_CENTER | DT_WORDBREAK | DT_CALCRECT);
    int h = calc.bottom - calc.top;
    RECT out = r;
    out.top = r.top + ((r.bottom - r.top) - h) / 2;
    out.bottom = out.top + h;
    DrawTextW(dc, text.c_str(), -1, &out, DT_CENTER | DT_WORDBREAK);
    SelectObject(dc, old);
}

static void drawCover(const DRAWITEMSTRUCT *di) {
    HDC dc = di->hDC;
    RECT rc = di->rcItem;
    FillRect(dc, &rc, g_bgBrush);

    HPEN pen = CreatePen(PS_SOLID, 1, kBorder);
    HGDIOBJ op = SelectObject(dc, pen);
    HGDIOBJ ob = SelectObject(dc, GetStockObject(WHITE_BRUSH));
    RoundRect(dc, rc.left, rc.top, rc.right, rc.bottom, S(8), S(8));
    SelectObject(dc, ob);
    SelectObject(dc, op);
    DeleteObject(pen);

    RECT inner = rc;
    InflateRect(&inner, -S(6), -S(6));
    const int bw = inner.right - inner.left, bh = inner.bottom - inner.top;

    if (g_coverMode == COVER_SINGLE && g_shownCover.data) {
        if (!g_coverBmp || g_coverBmpHash != g_shownCover.hash || g_coverBmpBoxW != bw || g_coverBmpBoxH != bh) {
            freeCoverBitmap();
            Pixels px;
            const am::Bytes &d = *g_shownCover.data;
            if (decodeImage(d.data(), d.size(), bw, bh, true, px)) {
                if (g_shownCover.width == 0) {
                    g_shownCover.width = (int)px.srcW;
                    g_shownCover.height = (int)px.srcH;
                }
                UINT stride = 0;
                std::vector<BYTE> bits = flatten(px, RGB(255, 255, 255), 4, stride);
                BITMAPINFO bi = {};
                bi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER);
                bi.bmiHeader.biWidth = (LONG)px.w;
                bi.bmiHeader.biHeight = -(LONG)px.h;
                bi.bmiHeader.biPlanes = 1;
                bi.bmiHeader.biBitCount = 32;
                void *dst = nullptr;
                g_coverBmp = CreateDIBSection(dc, &bi, DIB_RGB_COLORS, &dst, nullptr, 0);
                if (g_coverBmp && dst) memcpy(dst, bits.data(), bits.size());
                g_coverBmpW = (int)px.w;
                g_coverBmpH = (int)px.h;
            }
            g_coverBmpHash = g_shownCover.hash;
            g_coverBmpBoxW = bw;
            g_coverBmpBoxH = bh;
        }
        if (g_coverBmp) {
            HDC mem = CreateCompatibleDC(dc);
            HGDIOBJ old = SelectObject(mem, g_coverBmp);
            int x = inner.left + (bw - g_coverBmpW) / 2, y = inner.top + (bh - g_coverBmpH) / 2;
            BitBlt(dc, x, y, g_coverBmpW, g_coverBmpH, mem, 0, 0, SRCCOPY);
            SelectObject(mem, old);
            DeleteDC(mem);
            return;
        }
        drawCenteredText(dc, inner, L"No se puede mostrar\nesta imagen", g_font, kMuted);
        return;
    }

    std::wstring text;
    switch (g_coverMode) {
        case COVER_NOSEL: text = L"Selecciona uno o\nvarios archivos"; break;
        case COVER_NONE: text = L"Sin carátula\n\nHaz clic aquí o arrastra\nuna imagen para añadirla"; break;
        case COVER_MIXED: text = L"Varias carátulas\n\nHaz clic o arrastra una\nimagen para ponerla\nen todos"; break;
        default: break;
    }
    drawCenteredText(dc, inner, text, g_fontHint, kMuted);
}

// Botón principal "Guardar cambios" dibujado con el color de acento.
static void drawAccentButton(const DRAWITEMSTRUCT *di) {
    HDC dc = di->hDC;
    RECT rc = di->rcItem;
    FillRect(dc, &rc, g_bgBrush);
    const bool disabled = (di->itemState & ODS_DISABLED) != 0;
    const bool pressed = (di->itemState & ODS_SELECTED) != 0;
    COLORREF fill = disabled ? kAccentDisabled : (pressed ? RGB(0, 74, 150) : kAccent);
    HBRUSH br = CreateSolidBrush(fill);
    HPEN pen = CreatePen(PS_SOLID, 1, fill);
    HGDIOBJ ob = SelectObject(dc, br), op = SelectObject(dc, pen);
    RoundRect(dc, rc.left, rc.top, rc.right, rc.bottom, S(6), S(6));
    SelectObject(dc, ob);
    SelectObject(dc, op);
    DeleteObject(br);
    DeleteObject(pen);
    std::wstring t = getText(di->hwndItem);
    HFONT old = (HFONT)SelectObject(dc, g_fontBold);
    SetBkMode(dc, TRANSPARENT);
    SetTextColor(dc, RGB(255, 255, 255));
    DrawTextW(dc, t.c_str(), -1, &rc, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    SelectObject(dc, old);
    if ((di->itemState & ODS_FOCUS) && !(di->itemState & ODS_NOFOCUSRECT)) {
        RECT f = rc;
        InflateRect(&f, -S(3), -S(3));
        SetTextColor(dc, RGB(255, 255, 255));
        DrawFocusRect(dc, &f);
    }
}

// ============================================================================
// Formulario de etiquetas
// ============================================================================
static void setCue(int f, const wchar_t *text) {
    if (f == am::F_GENRE)
        SendMessageW(g_edit[f], CB_SETCUEBANNER, 0, (LPARAM)text);
    else if (f != am::F_COMMENT)
        SendMessageW(g_edit[f], EM_SETCUEBANNER, TRUE, (LPARAM)text);
}

static void refreshForm() {
    g_updatingForm = true;
    auto sel = selectedIndices();
    const bool any = !sel.empty();
    for (int f = 0; f < am::F_COUNT; ++f) {
        EnableWindow(g_edit[f], any);
        if (!any) {
            SetWindowTextW(g_edit[f], L"");
            setCue(f, L"");
            continue;
        }
        const std::wstring &v0 = g_items[sel[0]]->cur.fields[f];
        bool same = true;
        for (int i : sel)
            if (g_items[i]->cur.fields[f] != v0) {
                same = false;
                break;
            }
        if (same) {
            SetWindowTextW(g_edit[f], toCtrl(v0).c_str());
            setCue(f, L"");
        } else {
            SetWindowTextW(g_edit[f], L"");
            setCue(f, L"(varios valores)");
        }
    }
    g_updatingForm = false;
    updateCoverDisplay(sel);
    updateDirtyUI();
}

static void onFieldEdited(int f, const std::wstring &value) {
    if (g_updatingForm) return;
    auto sel = selectedIndices();
    if (sel.empty()) return;
    for (int i : sel) g_items[i]->cur.fields[f] = value;
    setCue(f, L"");
    InvalidateRect(g_list, nullptr, FALSE);
    updateDirtyUI();
}

// ============================================================================
// Añadir / quitar archivos
// ============================================================================
static void scanFolder(const std::wstring &dir, std::vector<std::wstring> &out, int depth = 0) {
    if (depth > 32) return;
    WIN32_FIND_DATAW fd;
    std::wstring pattern = dir + L"\\*";
    HANDLE h = FindFirstFileExW(pattern.c_str(), FindExInfoBasic, &fd, FindExSearchNameMatch, nullptr,
                                FIND_FIRST_EX_LARGE_FETCH);
    if (h == INVALID_HANDLE_VALUE) return;
    do {
        if (!wcscmp(fd.cFileName, L".") || !wcscmp(fd.cFileName, L"..")) continue;
        std::wstring p = dir + L"\\" + fd.cFileName;
        if (fd.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY) {
            if (!(fd.dwFileAttributes & FILE_ATTRIBUTE_REPARSE_POINT)) scanFolder(p, out, depth + 1);
        } else if (am::isSupportedExtension(extOf(p))) {
            out.push_back(p);
        }
    } while (FindNextFileW(h, &fd));
    FindClose(h);
}

static void addPaths(std::vector<std::wstring> paths) {
    if (paths.empty()) return;
    std::vector<std::wstring> files;
    for (auto &p : paths) {
        while (p.size() > 3 && (p.back() == L'\\' || p.back() == L'/')) p.pop_back();
        DWORD a = GetFileAttributesW(p.c_str());
        if (a == INVALID_FILE_ATTRIBUTES) continue;
        if (a & FILE_ATTRIBUTE_DIRECTORY) {
            std::vector<std::wstring> found;
            scanFolder(p, found);
            std::sort(found.begin(), found.end(),
                      [](const std::wstring &x, const std::wstring &y) { return StrCmpLogicalW(x.c_str(), y.c_str()) < 0; });
            files.insert(files.end(), found.begin(), found.end());
        } else if (am::isSupportedExtension(extOf(p))) {
            files.push_back(p);
        }
    }
    std::set<std::wstring> known;
    for (auto &it : g_items) known.insert(lower(it->path));

    const bool hadSelection = ListView_GetSelectedCount(g_list) > 0;
    const int firstNew = (int)g_items.size();
    std::vector<std::wstring> errors;
    int skippedDup = 0;
    g_busy = true;
    HCURSOR oldCur = SetCursor(LoadCursor(nullptr, IDC_WAIT));
    for (size_t k = 0; k < files.size(); ++k) {
        const std::wstring &f = files[k];
        if (!known.insert(lower(f)).second) {
            ++skippedDup;
            continue;
        }
        if (k % 10 == 0) {
            setStatus(0, L"Leyendo archivos… " + std::to_wstring(k + 1) + L" de " + std::to_wstring(files.size()));
            UpdateWindow(g_status);
            pumpPaint();
        }
        auto it = std::make_unique<Item>();
        it->path = f;
        it->name = fileNameOf(f);
        std::wstring err;
        if (!am::readFile(f, it->orig, it->info, err, false)) {
            errors.push_back(it->name + L": " + err);
            continue;
        }
        it->cur = it->orig;
        g_items.push_back(std::move(it));
    }
    SetCursor(oldCur);
    g_busy = false;
    g_sortCol = -1;
    HWND hdr = ListView_GetHeader(g_list);
    for (int c = 0; c < COL_COUNT; ++c) {
        HDITEMW hi = {};
        hi.mask = HDI_FORMAT;
        Header_GetItem(hdr, c, &hi);
        hi.fmt &= ~(HDF_SORTUP | HDF_SORTDOWN);
        Header_SetItem(hdr, c, &hi);
    }
    refreshListCount();
    if (!hadSelection && firstNew < (int)g_items.size()) {
        ListView_SetItemState(g_list, firstNew, LVIS_SELECTED | LVIS_FOCUSED, LVIS_SELECTED | LVIS_FOCUSED);
        ListView_EnsureVisible(g_list, firstNew, FALSE);
    }
    refreshForm();

    if (files.empty()) {
        msg(L"No se ha encontrado ningún archivo MP3 o FLAC.", MB_ICONINFORMATION);
    } else if (!errors.empty()) {
        std::wstring t = L"No se pudieron leer " + std::to_wstring(errors.size()) + L" archivo(s):\n\n";
        for (size_t i = 0; i < errors.size() && i < 12; ++i) t += L"• " + errors[i] + L"\n";
        if (errors.size() > 12) t += L"…";
        msg(t, MB_ICONWARNING);
    }
}

static bool confirmDiscard(const std::vector<int> &idx, const wchar_t *what) {
    int d = 0;
    for (int i : idx)
        if (g_items[i]->dirty()) ++d;
    if (!d) return true;
    std::wstring t = std::to_wstring(d) + L" de los archivos que vas a " + what +
                     L" tienen cambios sin guardar, que se perderán.\n\n¿Continuar?";
    return msg(t, MB_ICONWARNING | MB_OKCANCEL) == IDOK;
}

static void removeIndices(std::vector<int> idx) {
    std::sort(idx.rbegin(), idx.rend());
    ListView_SetItemState(g_list, -1, 0, LVIS_SELECTED | LVIS_FOCUSED);
    for (int i : idx) g_items.erase(g_items.begin() + i);
    refreshListCount();
    if (!g_items.empty() && !idx.empty()) {
        int next = std::min(idx.back(), (int)g_items.size() - 1);
        ListView_SetItemState(g_list, next, LVIS_SELECTED | LVIS_FOCUSED, LVIS_SELECTED | LVIS_FOCUSED);
    }
    refreshForm();
}

static void cmdRemoveSelected() {
    auto sel = selectedIndices();
    if (sel.empty()) return;
    if (!confirmDiscard(sel, L"quitar de la lista")) return;
    removeIndices(sel);
}

static void cmdClear() {
    if (g_items.empty()) return;
    std::vector<int> all(g_items.size());
    for (size_t i = 0; i < all.size(); ++i) all[i] = (int)i;
    if (!confirmDiscard(all, L"quitar de la lista")) return;
    g_items.clear();
    refreshListCount();
    refreshForm();
}

// ============================================================================
// Guardar / descartar
// ============================================================================
static bool saveAll() {
    std::vector<int> todo;
    for (size_t i = 0; i < g_items.size(); ++i)
        if (g_items[i]->dirty()) todo.push_back((int)i);
    if (todo.empty()) {
        setStatus(1, L"No hay cambios que guardar");
        return true;
    }
    am::WriteOptions opt;
    opt.id3v24 = g_optId3v24;
    std::vector<std::wstring> errors;
    g_busy = true;
    HCURSOR oldCur = SetCursor(LoadCursor(nullptr, IDC_WAIT));
    int done = 0;
    for (size_t k = 0; k < todo.size(); ++k) {
        Item &it = *g_items[todo[k]];
        setStatus(1, L"Guardando " + std::to_wstring(k + 1) + L" de " + std::to_wstring(todo.size()) + L"…");
        UpdateWindow(g_status);
        pumpPaint();
        std::wstring err;
        bool ok = false;
        // El Explorador o el antivirus pueden tener el archivo abierto un instante: reintentamos.
        for (int attempt = 0; attempt < 3 && !ok; ++attempt) {
            if (attempt) Sleep(400);
            ok = am::writeFile(it.path, it.orig, it.cur, it.coverChanged, opt, err);
        }
        if (!ok) {
            errors.push_back(it.name + L": " + err);
            continue;
        }
        ++done;
        am::TagData fresh;
        am::AudioInfo info;
        std::wstring err2;
        if (am::readFile(it.path, fresh, info, err2, false)) {
            it.orig = fresh;
            it.info = info;
        } else {
            it.orig = it.cur;
        }
        it.cur = it.orig;
        it.coverChanged = false;
    }
    SetCursor(oldCur);
    g_busy = false;
    InvalidateRect(g_list, nullptr, FALSE);
    refreshForm();
    if (!errors.empty()) {
        std::wstring t = L"Se guardaron " + std::to_wstring(done) + L" archivo(s), pero " +
                         std::to_wstring(errors.size()) + L" fallaron:\n\n";
        for (size_t i = 0; i < errors.size() && i < 12; ++i) t += L"• " + errors[i] + L"\n";
        if (errors.size() > 12) t += L"…";
        t += L"\nSi el archivo se está reproduciendo, ciérralo en el reproductor y vuelve a guardar.";
        msg(t, MB_ICONWARNING);
        return false;
    }
    setStatus(1, std::to_wstring(done) + (done == 1 ? L" archivo guardado correctamente" : L" archivos guardados correctamente"));
    return true;
}

static void cmdRevert() {
    auto sel = selectedIndices();
    for (int i : sel) {
        Item &it = *g_items[i];
        it.cur = it.orig;
        it.coverChanged = false;
    }
    InvalidateRect(g_list, nullptr, FALSE);
    refreshForm();
}

// ============================================================================
// Acciones de carátula
// ============================================================================
static void applyCoverToSelection(const am::Cover &c) {
    auto sel = selectedIndices();
    if (sel.empty()) {
        msg(L"Selecciona primero uno o varios archivos de la lista.");
        return;
    }
    for (int i : sel) {
        Item &it = *g_items[i];
        it.cur.cover = c;
        it.coverChanged = !sameCover(c, it.orig.cover);
    }
    if (c.present()) g_shownCover = c;
    InvalidateRect(g_list, nullptr, FALSE);
    updateCoverDisplay(sel);
    updateDirtyUI();
}

static void setCoverFromBytes(const am::Bytes &bytes) {
    am::Cover c;
    std::wstring err;
    if (!prepareCover(bytes, c, err)) {
        msg(err, MB_ICONWARNING);
        return;
    }
    applyCoverToSelection(c);
}

static void setCoverFromFile(const std::wstring &path) {
    am::Bytes b;
    if (!readWholeFile(path, b, 64u << 20)) {
        msg(L"No se pudo leer la imagen (o es mayor de 64 MB):\n" + path, MB_ICONWARNING);
        return;
    }
    setCoverFromBytes(b);
}

static bool pickFiles(bool folders, bool images, std::vector<std::wstring> &out) {
    Com<IFileOpenDialog> dlg;
    if (FAILED(CoCreateInstance(CLSID_FileOpenDialog, nullptr, CLSCTX_INPROC_SERVER, IID_IFileOpenDialog, (void **)&dlg)))
        return false;
    DWORD opts = 0;
    dlg->GetOptions(&opts);
    opts |= FOS_FORCEFILESYSTEM | FOS_PATHMUSTEXIST;
    if (folders)
        opts |= FOS_PICKFOLDERS | FOS_ALLOWMULTISELECT;
    else if (!images)
        opts |= FOS_ALLOWMULTISELECT | FOS_FILEMUSTEXIST;
    else
        opts |= FOS_FILEMUSTEXIST;
    dlg->SetOptions(opts);
    if (folders) {
        dlg->SetTitle(L"Elige una o varias carpetas con música");
    } else if (images) {
        COMDLG_FILTERSPEC spec[] = {
            {L"Imágenes", L"*.jpg;*.jpeg;*.jfif;*.png;*.webp;*.bmp;*.gif;*.tif;*.tiff"},
            {L"Todos los archivos", L"*.*"}};
        dlg->SetFileTypes(2, spec);
        dlg->SetTitle(L"Elige la imagen de la carátula");
    } else {
        COMDLG_FILTERSPEC spec[] = {{L"Audio MP3 y FLAC", L"*.mp3;*.flac"}, {L"Todos los archivos", L"*.*"}};
        dlg->SetFileTypes(2, spec);
        dlg->SetTitle(L"Añadir archivos MP3 o FLAC");
    }
    if (FAILED(dlg->Show(g_hwnd))) return false;
    Com<IShellItemArray> arr;
    if (FAILED(dlg->GetResults(&arr))) return false;
    DWORD n = 0;
    arr->GetCount(&n);
    for (DWORD i = 0; i < n; ++i) {
        Com<IShellItem> si;
        if (SUCCEEDED(arr->GetItemAt(i, &si))) {
            PWSTR p = nullptr;
            if (SUCCEEDED(si->GetDisplayName(SIGDN_FILESYSPATH, &p))) {
                out.push_back(p);
                CoTaskMemFree(p);
            }
        }
    }
    return !out.empty();
}

static void cmdCoverSet() {
    if (ListView_GetSelectedCount(g_list) == 0) {
        msg(L"Selecciona primero uno o varios archivos de la lista.");
        return;
    }
    std::vector<std::wstring> f;
    if (pickFiles(false, true, f)) setCoverFromFile(f[0]);
}

static void cmdCoverPaste() {
    if (ListView_GetSelectedCount(g_list) == 0) {
        msg(L"Selecciona primero uno o varios archivos de la lista.");
        return;
    }
    am::Bytes b;
    if (!clipboardImage(b)) {
        msg(L"El portapapeles no contiene ninguna imagen.\n\nConsejo: en el navegador, haz clic derecho sobre la "
            L"imagen y elige «Copiar imagen».");
        return;
    }
    setCoverFromBytes(b);
}

static void cmdCoverRemove() { applyCoverToSelection(am::Cover()); }

static void cmdCoverExport() {
    if (g_coverMode != COVER_SINGLE || !g_shownCover.data) return;
    const bool png = g_shownCover.mime == L"image/png";
    Com<IFileSaveDialog> dlg;
    if (FAILED(CoCreateInstance(CLSID_FileSaveDialog, nullptr, CLSCTX_INPROC_SERVER, IID_IFileSaveDialog, (void **)&dlg)))
        return;
    COMDLG_FILTERSPEC specJ[] = {{L"Imagen JPEG", L"*.jpg"}};
    COMDLG_FILTERSPEC specP[] = {{L"Imagen PNG", L"*.png"}};
    dlg->SetFileTypes(1, png ? specP : specJ);
    dlg->SetDefaultExtension(png ? L"png" : L"jpg");
    dlg->SetFileName(png ? L"cover.png" : L"cover.jpg");
    dlg->SetTitle(L"Guardar la carátula como imagen");
    auto sel = selectedIndices();
    if (!sel.empty()) {
        std::wstring folder = g_items[sel[0]]->path;
        PathRemoveFileSpecW(&folder[0]);
        folder.resize(wcslen(folder.c_str()));
        Com<IShellItem> fi;
        if (SUCCEEDED(SHCreateItemFromParsingName(folder.c_str(), nullptr, IID_IShellItem, (void **)&fi)))
            dlg->SetFolder(fi.get());
    }
    if (FAILED(dlg->Show(g_hwnd))) return;
    Com<IShellItem> res;
    if (FAILED(dlg->GetResult(&res))) return;
    PWSTR p = nullptr;
    if (SUCCEEDED(res->GetDisplayName(SIGDN_FILESYSPATH, &p))) {
        if (!writeWholeFile(p, *g_shownCover.data)) msg(L"No se pudo guardar la imagen.", MB_ICONWARNING);
        CoTaskMemFree(p);
    }
}

// ============================================================================
// Ordenar
// ============================================================================
static void sortBy(int col) {
    if (g_sortCol == col)
        g_sortAsc = !g_sortAsc;
    else {
        g_sortCol = col;
        g_sortAsc = true;
    }
    std::set<Item *> selected;
    for (int i : selectedIndices()) selected.insert(g_items[i].get());
    std::stable_sort(g_items.begin(), g_items.end(), [col](const std::unique_ptr<Item> &a, const std::unique_ptr<Item> &b) {
        int r = StrCmpLogicalW(sortKey(*a, col).c_str(), sortKey(*b, col).c_str());
        if (r == 0) r = StrCmpLogicalW(a->path.c_str(), b->path.c_str());
        return g_sortAsc ? r < 0 : r > 0;
    });
    ListView_SetItemState(g_list, -1, 0, LVIS_SELECTED | LVIS_FOCUSED);
    for (size_t i = 0; i < g_items.size(); ++i)
        if (selected.count(g_items[i].get()))
            ListView_SetItemState(g_list, (int)i, LVIS_SELECTED, LVIS_SELECTED);
    HWND hdr = ListView_GetHeader(g_list);
    for (int c = 0; c < COL_COUNT; ++c) {
        HDITEMW hi = {};
        hi.mask = HDI_FORMAT;
        Header_GetItem(hdr, c, &hi);
        hi.fmt &= ~(HDF_SORTUP | HDF_SORTDOWN);
        if (c == col) hi.fmt |= g_sortAsc ? HDF_SORTUP : HDF_SORTDOWN;
        Header_SetItem(hdr, c, &hi);
    }
    InvalidateRect(g_list, nullptr, FALSE);
}

// ============================================================================
// Creación de controles y disposición
// ============================================================================
static void createFonts() {
    for (HFONT *f : {&g_font, &g_fontBold, &g_fontHeader, &g_fontHint})
        if (*f) DeleteObject(*f);
    auto mk = [](int pt10, int weight) {
        return CreateFontW(-MulDiv(pt10, (int)g_dpi, 720), 0, 0, 0, weight, FALSE, FALSE, FALSE, DEFAULT_CHARSET,
                           OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, CLEARTYPE_QUALITY, DEFAULT_PITCH, L"Segoe UI");
    };
    g_font = mk(90, FW_NORMAL);
    g_fontBold = mk(90, FW_SEMIBOLD);
    g_fontHeader = mk(110, FW_SEMIBOLD);
    g_fontHint = mk(90, FW_NORMAL);
}

static void applyFonts() {
    EnumChildWindows(g_hwnd, [](HWND h, LPARAM) -> BOOL {
        SendMessageW(h, WM_SETFONT, (WPARAM)g_font, FALSE);
        return TRUE;
    }, 0);
    SendMessageW(g_hdrCover, WM_SETFONT, (WPARAM)g_fontHeader, FALSE);
    SendMessageW(g_hdrTags, WM_SETFONT, (WPARAM)g_fontHeader, FALSE);
}

static HWND mkCtl(const wchar_t *cls, const wchar_t *text, DWORD style, DWORD ex, int id) {
    return CreateWindowExW(ex, cls, text, WS_CHILD | WS_VISIBLE | style, 0, 0, 10, 10, g_hwnd,
                           (HMENU)(INT_PTR)id, g_inst, nullptr);
}

static HICON stockIcon(SHSTOCKICONID id) {
    SHSTOCKICONINFO sii = {};
    sii.cbSize = sizeof(sii);
    if (SUCCEEDED(SHGetStockIconInfo(id, SHGSI_ICON | SHGSI_SMALLICON, &sii))) return sii.hIcon;
    return nullptr;
}

static LRESULT CALLBACK listSubclass(HWND h, UINT m, WPARAM wp, LPARAM lp, UINT_PTR, DWORD_PTR) {
    if (m == WM_PAINT) {
        LRESULT r = DefSubclassProc(h, m, wp, lp);
        if (g_items.empty()) {
            RECT rc;
            GetClientRect(h, &rc);
            RECT hr;
            if (GetWindowRect(ListView_GetHeader(h), &hr)) rc.top += hr.bottom - hr.top;
            HDC dc = GetDC(h);
            drawCenteredText(dc, rc,
                             L"Arrastra aquí tus archivos MP3 o FLAC, o carpetas enteras.\n\n"
                             L"También puedes usar «Añadir archivos» o «Añadir carpeta».",
                             g_fontHint, kMuted);
            ReleaseDC(h, dc);
        }
        return r;
    }
    if (m == WM_SIZE && g_items.empty()) InvalidateRect(h, nullptr, TRUE);
    return DefSubclassProc(h, m, wp, lp);
}

static void createControls() {
    g_btnAddFiles = mkCtl(L"BUTTON", L" Añadir archivos", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_ADDFILES);
    g_btnAddFolder = mkCtl(L"BUTTON", L" Añadir carpeta", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_ADDFOLDER);
    g_btnRemove = mkCtl(L"BUTTON", L" Quitar de la lista", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_REMOVE);
    g_btnRevert = mkCtl(L"BUTTON", L"Descartar cambios", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_REVERT);
    g_btnSave = mkCtl(L"BUTTON", L"Guardar cambios", WS_TABSTOP | BS_OWNERDRAW, 0, IDM_SAVE);
    g_icoAddFiles = stockIcon(SIID_AUDIOFILES);
    g_icoAddFolder = stockIcon(SIID_FOLDER);
    g_icoRemove = stockIcon(SIID_DELETE);
    if (g_icoAddFiles) SendMessageW(g_btnAddFiles, BM_SETIMAGE, IMAGE_ICON, (LPARAM)g_icoAddFiles);
    if (g_icoAddFolder) SendMessageW(g_btnAddFolder, BM_SETIMAGE, IMAGE_ICON, (LPARAM)g_icoAddFolder);
    if (g_icoRemove) SendMessageW(g_btnRemove, BM_SETIMAGE, IMAGE_ICON, (LPARAM)g_icoRemove);

    g_list = mkCtl(WC_LISTVIEWW, L"", WS_TABSTOP | WS_BORDER | LVS_REPORT | LVS_OWNERDATA | LVS_SHOWSELALWAYS, 0, IDC_LIST);
    ListView_SetExtendedListViewStyle(g_list, LVS_EX_FULLROWSELECT | LVS_EX_DOUBLEBUFFER | LVS_EX_HEADERDRAGDROP |
                                                  LVS_EX_INFOTIP | LVS_EX_LABELTIP);
    SetWindowTheme(g_list, L"Explorer", nullptr);
    for (int c = 0; c < COL_COUNT; ++c) {
        LVCOLUMNW col = {};
        col.mask = LVCF_TEXT | LVCF_WIDTH | LVCF_FMT;
        col.fmt = (c == COL_YEAR || c == COL_TRACK || c == COL_LENGTH) ? LVCFMT_RIGHT : LVCFMT_LEFT;
        if (c == COL_COVER || c == COL_FORMAT) col.fmt = LVCFMT_CENTER;
        col.cx = S(kColWidths[c]);
        col.pszText = (LPWSTR)kColNames[c];
        ListView_InsertColumn(g_list, c, &col);
    }
    SetWindowSubclass(g_list, listSubclass, 1, 0);

    g_hdrCover = mkCtl(L"STATIC", L"Carátula", SS_LEFT, 0, IDC_HDR_COVER);
    g_cover = mkCtl(L"STATIC", L"", SS_OWNERDRAW | SS_NOTIFY, 0, IDC_COVER);
    g_btnCoverSet = mkCtl(L"BUTTON", L"Cambiar imagen…", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_COVER_SET);
    g_btnCoverPaste = mkCtl(L"BUTTON", L"Pegar imagen", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_COVER_PASTE);
    g_btnCoverRemove = mkCtl(L"BUTTON", L"Quitar carátula", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_COVER_REMOVE);
    g_btnCoverExport = mkCtl(L"BUTTON", L"Exportar imagen…", WS_TABSTOP | BS_PUSHBUTTON, 0, IDM_COVER_EXPORT);
    g_coverInfo = mkCtl(L"STATIC", L"", SS_LEFT, 0, IDC_COVER_INFO);

    g_hdrTags = mkCtl(L"STATIC", L"Etiquetas", SS_LEFT, 0, IDC_HDR_TAGS);
    for (int f = 0; f < am::F_COUNT; ++f) {
        g_label[f] = mkCtl(L"STATIC", kFieldLabels[f], SS_LEFT | SS_CENTERIMAGE, 0, IDC_LABEL_BASE + f);
        if (f == am::F_GENRE) {
            g_edit[f] = mkCtl(WC_COMBOBOXW, L"", WS_TABSTOP | WS_VSCROLL | CBS_DROPDOWN | CBS_AUTOHSCROLL, 0, IDC_EDIT_BASE + f);
            for (auto &g : am::genreList()) SendMessageW(g_edit[f], CB_ADDSTRING, 0, (LPARAM)g.c_str());
        } else if (f == am::F_COMMENT) {
            g_edit[f] = mkCtl(L"EDIT", L"", WS_TABSTOP | WS_VSCROLL | ES_MULTILINE | ES_AUTOVSCROLL | ES_WANTRETURN,
                              WS_EX_CLIENTEDGE, IDC_EDIT_BASE + f);
        } else {
            g_edit[f] = mkCtl(L"EDIT", L"", WS_TABSTOP | ES_AUTOHSCROLL, WS_EX_CLIENTEDGE, IDC_EDIT_BASE + f);
        }
    }

    g_status = CreateWindowExW(0, STATUSCLASSNAMEW, L"", WS_CHILD | WS_VISIBLE | SBARS_SIZEGRIP, 0, 0, 0, 0, g_hwnd,
                               (HMENU)(INT_PTR)IDC_STATUS, g_inst, nullptr);
    applyFonts();
}

static void layout() {
    RECT rc;
    GetClientRect(g_hwnd, &rc);
    SendMessageW(g_status, WM_SIZE, 0, 0);
    RECT rs;
    GetWindowRect(g_status, &rs);
    const int sh = rs.bottom - rs.top;
    int parts[3] = {S(250), std::max<int>(S(250) + S(100), (int)rc.right - S(380)), -1};
    SendMessageW(g_status, SB_SETPARTS, 3, (LPARAM)parts);

    HDWP dw = BeginDeferWindowPos(40);
    auto place = [&](HWND h, int x, int y, int w, int hh) {
        dw = DeferWindowPos(dw, h, nullptr, x, y, std::max(0, w), std::max(0, hh), SWP_NOZORDER | SWP_NOACTIVATE);
    };
    const int m = S(12), bh = S(30);
    int x = m;
    place(g_btnAddFiles, x, m, S(150), bh);
    x += S(150) + S(8);
    place(g_btnAddFolder, x, m, S(146), bh);
    x += S(146) + S(8);
    place(g_btnRemove, x, m, S(160), bh);
    place(g_btnSave, rc.right - m - S(160), m, S(160), bh);
    place(g_btnRevert, rc.right - m - S(160) - S(8) - S(150), m, S(150), bh);

    const int top = m + bh + m;
    const int bottom = rc.bottom - sh - m;
    const int panelW = S(392);
    const int px = rc.right - m - panelW;
    place(g_list, m, top, px - m - S(16), bottom - top);

    int y = top - S(4);
    place(g_hdrCover, px, y, panelW, S(24));
    y += S(28);
    const int cs = S(184);
    place(g_cover, px, y, cs, cs);
    const int bx = px + cs + S(12), bw = panelW - cs - S(12);
    place(g_btnCoverSet, bx, y, bw, S(28));
    place(g_btnCoverPaste, bx, y + S(32), bw, S(28));
    place(g_btnCoverRemove, bx, y + S(64), bw, S(28));
    place(g_btnCoverExport, bx, y + S(96), bw, S(28));
    place(g_coverInfo, bx, y + S(132), bw, cs - S(132));
    y += cs + S(14);
    place(g_hdrTags, px, y, panelW, S(24));
    y += S(30);

    const int lw = S(118), ex = px + lw, ew = panelW - lw, rh = S(24), gap = S(7);
    auto row = [&](int f) {
        place(g_label[f], px, y, lw - S(6), rh);
        place(g_edit[f], ex, y, ew, f == am::F_GENRE ? S(320) : rh);
        y += rh + gap;
    };
    row(am::F_TITLE);
    row(am::F_ARTIST);
    row(am::F_ALBUM);
    row(am::F_ALBUMARTIST);
    // Año, pista y disco en la misma fila
    {
        const int yw = S(58), tl = S(38), tw = S(56), dl = S(40), sp = S(12);
        place(g_label[am::F_YEAR], px, y, lw - S(6), rh);
        place(g_edit[am::F_YEAR], ex, y, yw, rh);
        int x2 = ex + yw + sp;
        place(g_label[am::F_TRACK], x2, y, tl, rh);
        place(g_edit[am::F_TRACK], x2 + tl, y, tw, rh);
        int x3 = x2 + tl + tw + sp;
        place(g_label[am::F_DISC], x3, y, dl, rh);
        place(g_edit[am::F_DISC], x3 + dl, y, px + panelW - (x3 + dl), rh);
        y += rh + gap;
    }
    row(am::F_GENRE);
    row(am::F_COMPOSER);
    place(g_label[am::F_COMMENT], px, y, lw - S(6), rh);
    place(g_edit[am::F_COMMENT], ex, y, ew, std::max(S(40), bottom - y));
    EndDeferWindowPos(dw);
}

static HMENU buildMenu() {
    HMENU bar = CreateMenu();
    HMENU file = CreatePopupMenu();
    AppendMenuW(file, MF_STRING, IDM_ADDFILES, L"&Añadir archivos…\tCtrl+O");
    AppendMenuW(file, MF_STRING, IDM_ADDFOLDER, L"Añadir &carpeta…\tCtrl+Mayús+O");
    AppendMenuW(file, MF_SEPARATOR, 0, nullptr);
    AppendMenuW(file, MF_STRING, IDM_SAVE, L"&Guardar cambios\tCtrl+S");
    AppendMenuW(file, MF_STRING, IDM_REVERT, L"&Descartar cambios de la selección");
    AppendMenuW(file, MF_SEPARATOR, 0, nullptr);
    AppendMenuW(file, MF_STRING, IDM_REMOVE, L"&Quitar de la lista\tSupr");
    AppendMenuW(file, MF_STRING, IDM_CLEAR, L"&Vaciar la lista");
    AppendMenuW(file, MF_SEPARATOR, 0, nullptr);
    AppendMenuW(file, MF_STRING, IDM_EXIT, L"&Salir");
    AppendMenuW(bar, MF_POPUP, (UINT_PTR)file, L"&Archivo");

    HMENU edit = CreatePopupMenu();
    AppendMenuW(edit, MF_STRING, IDM_SELECTALL, L"Seleccionar &todo\tCtrl+A");
    AppendMenuW(edit, MF_SEPARATOR, 0, nullptr);
    AppendMenuW(edit, MF_STRING, IDM_COVER_SET, L"&Cambiar carátula…");
    AppendMenuW(edit, MF_STRING, IDM_COVER_PASTE, L"&Pegar carátula desde el portapapeles\tCtrl+Mayús+V");
    AppendMenuW(edit, MF_STRING, IDM_COVER_REMOVE, L"&Quitar carátula");
    AppendMenuW(edit, MF_STRING, IDM_COVER_EXPORT, L"&Exportar carátula como imagen…");
    AppendMenuW(edit, MF_SEPARATOR, 0, nullptr);
    AppendMenuW(edit, MF_STRING, IDM_OPEN_LOCATION, L"Abrir &ubicación del archivo");
    AppendMenuW(bar, MF_POPUP, (UINT_PTR)edit, L"&Editar");

    HMENU opt = CreatePopupMenu();
    AppendMenuW(opt, MF_STRING, IDM_OPT_RESIZE, L"&Reducir carátulas grandes (máx. 1000 px, JPEG)");
    AppendMenuW(opt, MF_STRING, IDM_OPT_ID3V24, L"Guardar MP3 como ID3v2.&4 (por defecto ID3v2.3, más compatible)");
    AppendMenuW(bar, MF_POPUP, (UINT_PTR)opt, L"&Opciones");

    HMENU help = CreatePopupMenu();
    AppendMenuW(help, MF_STRING, IDM_ABOUT, L"&Acerca de AudioMeta");
    AppendMenuW(bar, MF_POPUP, (UINT_PTR)help, L"Ay&uda");
    return bar;
}

static void showContextMenu(int x, int y, bool fromCover) {
    HMENU m = CreatePopupMenu();
    const bool any = ListView_GetSelectedCount(g_list) > 0;
    UINT en = any ? MF_ENABLED : MF_GRAYED;
    if (!fromCover) {
        AppendMenuW(m, MF_STRING | (dirtyCount() ? MF_ENABLED : MF_GRAYED), IDM_SAVE, L"Guardar cambios\tCtrl+S");
        AppendMenuW(m, MF_STRING | (IsWindowEnabled(g_btnRevert) ? MF_ENABLED : MF_GRAYED), IDM_REVERT, L"Descartar cambios");
        AppendMenuW(m, MF_SEPARATOR, 0, nullptr);
    }
    AppendMenuW(m, MF_STRING | en, IDM_COVER_SET, L"Cambiar carátula…");
    AppendMenuW(m, MF_STRING | en, IDM_COVER_PASTE, L"Pegar carátula");
    AppendMenuW(m, MF_STRING | (IsWindowEnabled(g_btnCoverRemove) ? MF_ENABLED : MF_GRAYED), IDM_COVER_REMOVE, L"Quitar carátula");
    AppendMenuW(m, MF_STRING | (IsWindowEnabled(g_btnCoverExport) ? MF_ENABLED : MF_GRAYED), IDM_COVER_EXPORT, L"Exportar carátula…");
    if (!fromCover) {
        AppendMenuW(m, MF_SEPARATOR, 0, nullptr);
        AppendMenuW(m, MF_STRING | (ListView_GetSelectedCount(g_list) == 1 ? MF_ENABLED : MF_GRAYED), IDM_OPEN_LOCATION,
                    L"Abrir ubicación del archivo");
        AppendMenuW(m, MF_STRING | en, IDM_REMOVE, L"Quitar de la lista\tSupr");
    }
    TrackPopupMenu(m, TPM_RIGHTBUTTON, x, y, 0, g_hwnd, nullptr);
    DestroyMenu(m);
}

static void openLocation() {
    auto sel = selectedIndices();
    if (sel.size() != 1) return;
    PIDLIST_ABSOLUTE pidl = ILCreateFromPathW(g_items[sel[0]]->path.c_str());
    if (pidl) {
        SHOpenFolderAndSelectItems(pidl, 0, nullptr, 0);
        ILFree(pidl);
    }
}

static void handleDrop(HDROP hd) {
    UINT n = DragQueryFileW(hd, 0xFFFFFFFF, nullptr, 0);
    std::vector<std::wstring> audio, images;
    for (UINT i = 0; i < n; ++i) {
        UINT len = DragQueryFileW(hd, i, nullptr, 0);
        std::wstring p(len + 1, L'\0');
        DragQueryFileW(hd, i, &p[0], len + 1);
        p.resize(len);
        DWORD a = GetFileAttributesW(p.c_str());
        if (a != INVALID_FILE_ATTRIBUTES && (a & FILE_ATTRIBUTE_DIRECTORY))
            audio.push_back(p);
        else if (isImageExt(extOf(p)))
            images.push_back(p);
        else
            audio.push_back(p);
    }
    DragFinish(hd);
    if (!audio.empty())
        addPaths(audio);
    else if (!images.empty())
        setCoverFromFile(images[0]);
}

static bool confirmClose() {
    int d = dirtyCount();
    if (!d) return true;
    std::wstring t = L"Hay " + std::to_wstring(d) +
                     (d == 1 ? L" archivo con cambios sin guardar." : L" archivos con cambios sin guardar.") +
                     L"\n\n¿Quieres guardarlos antes de salir?";
    int r = msg(t, MB_ICONQUESTION | MB_YESNOCANCEL);
    if (r == IDCANCEL) return false;
    if (r == IDYES) return saveAll();
    return true;
}

static void saveWindowPlacement() {
    WINDOWPLACEMENT wp = {};
    wp.length = sizeof(wp);
    if (!GetWindowPlacement(g_hwnd, &wp)) return;
    RegSetKeyValueW(HKEY_CURRENT_USER, kRegKey, L"WindowRect", REG_BINARY, &wp.rcNormalPosition, sizeof(RECT));
    regSetDword(L"Maximized", wp.showCmd == SW_SHOWMAXIMIZED ? 1 : 0);
}

static void restoreWindowPlacement(int nCmdShow) {
    RECT r;
    DWORD sz = sizeof(r);
    bool have = RegGetValueW(HKEY_CURRENT_USER, kRegKey, L"WindowRect", RRF_RT_REG_BINARY, nullptr, &r, &sz) == ERROR_SUCCESS &&
                sz == sizeof(r) && r.right - r.left > 200 && r.bottom - r.top > 200 &&
                MonitorFromRect(&r, MONITOR_DEFAULTTONULL) != nullptr;
    if (have) {
        WINDOWPLACEMENT wp = {};
        wp.length = sizeof(wp);
        wp.rcNormalPosition = r;
        wp.showCmd = regGetDword(L"Maximized", 0) ? SW_SHOWMAXIMIZED : nCmdShow;
        SetWindowPlacement(g_hwnd, &wp);
    } else {
        MONITORINFO mi = {sizeof(mi)};
        GetMonitorInfoW(MonitorFromWindow(g_hwnd, MONITOR_DEFAULTTOPRIMARY), &mi);
        const RECT &wa = mi.rcWork;
        int w = std::min<int>(S(1320), (wa.right - wa.left) * 94 / 100);
        int h = std::min<int>(S(800), (wa.bottom - wa.top) * 94 / 100);
        SetWindowPos(g_hwnd, nullptr, wa.left + ((wa.right - wa.left) - w) / 2, wa.top + ((wa.bottom - wa.top) - h) / 2, w, h,
                     SWP_NOZORDER);
        ShowWindow(g_hwnd, nCmdShow);
    }
}

static void showAbout() {
    std::wstring t = std::wstring(L"AudioMeta ") + AM_VERSION_WSTR +
                     L"\nEditor de etiquetas y carátulas para MP3 y FLAC.\n\n"
                     L"• Selecciona varios archivos para cambiar a la vez el álbum, el artista o la carátula.\n"
                     L"• Arrastra canciones o carpetas a la lista, e imágenes sobre la carátula.\n"
                     L"• Los cambios no se escriben hasta que pulsas «Guardar cambios» (Ctrl+S).\n\n"
                     L"Usa la biblioteca TagLib (LGPL 2.1 / MPL 1.1) — taglib.org";
    msg(t);
}

// ============================================================================
// Procedimiento de ventana
// ============================================================================
static void onCommand(int id) {
    if (g_busy) return;
    switch (id) {
        case IDM_ADDFILES: {
            std::vector<std::wstring> f;
            if (pickFiles(false, false, f)) addPaths(f);
            break;
        }
        case IDM_ADDFOLDER: {
            std::vector<std::wstring> f;
            if (pickFiles(true, false, f)) addPaths(f);
            break;
        }
        case IDM_REMOVE: cmdRemoveSelected(); break;
        case IDM_CLEAR: cmdClear(); break;
        case IDM_SAVE: saveAll(); break;
        case IDM_REVERT: cmdRevert(); break;
        case IDM_EXIT: PostMessageW(g_hwnd, WM_CLOSE, 0, 0); break;
        case IDM_SELECTALL: {
            HWND foc = GetFocus();
            wchar_t cls[32] = {};
            if (foc) GetClassNameW(foc, cls, 32);
            if (!_wcsicmp(cls, L"Edit")) {
                SendMessageW(foc, EM_SETSEL, 0, -1);
            } else {
                ListView_SetItemState(g_list, -1, LVIS_SELECTED, LVIS_SELECTED);
                SetFocus(g_list);
            }
            break;
        }
        case IDM_COVER_SET: cmdCoverSet(); break;
        case IDM_COVER_PASTE: cmdCoverPaste(); break;
        case IDM_COVER_REMOVE: cmdCoverRemove(); break;
        case IDM_COVER_EXPORT: cmdCoverExport(); break;
        case IDM_OPEN_LOCATION: openLocation(); break;
        case IDM_OPT_RESIZE:
            g_optResize = !g_optResize;
            saveOptions();
            break;
        case IDM_OPT_ID3V24:
            g_optId3v24 = !g_optId3v24;
            saveOptions();
            break;
        case IDM_ABOUT: showAbout(); break;
    }
}

static LRESULT onNotify(NMHDR *nh) {
    if (nh->idFrom != IDC_LIST) return 0;
    switch (nh->code) {
        case LVN_GETDISPINFOW: {
            auto *di = (NMLVDISPINFOW *)nh;
            if ((di->item.mask & LVIF_TEXT) && di->item.iItem >= 0 && di->item.iItem < (int)g_items.size()) {
                std::wstring s = cellText(*g_items[di->item.iItem], di->item.iSubItem);
                lstrcpynW(di->item.pszText, s.c_str(), di->item.cchTextMax);
            }
            return 0;
        }
        case LVN_GETINFOTIPW: {
            auto *ti = (NMLVGETINFOTIPW *)nh;
            if (ti->iItem >= 0 && ti->iItem < (int)g_items.size())
                lstrcpynW(ti->pszText, g_items[ti->iItem]->path.c_str(), ti->cchTextMax);
            return 0;
        }
        case LVN_ITEMCHANGED: {
            auto *lv = (NMLISTVIEW *)nh;
            if (lv->iItem == -1 || ((lv->uChanged & LVIF_STATE) && ((lv->uOldState ^ lv->uNewState) & LVIS_SELECTED)))
                scheduleSelRefresh();
            return 0;
        }
        case LVN_ODSTATECHANGED: scheduleSelRefresh(); return 0;
        case LVN_COLUMNCLICK: sortBy(((NMLISTVIEW *)nh)->iSubItem); return 0;
        case LVN_KEYDOWN: {
            auto *kd = (NMLVKEYDOWN *)nh;
            if (kd->wVKey == VK_DELETE) cmdRemoveSelected();
            return 0;
        }
        case NM_DBLCLK:
            if (ListView_GetSelectedCount(g_list) > 0) {
                SetFocus(g_edit[am::F_TITLE]);
                SendMessageW(g_edit[am::F_TITLE], EM_SETSEL, 0, -1);
            }
            return 0;
        case NM_RCLICK: {
            POINT pt;
            GetCursorPos(&pt);
            showContextMenu(pt.x, pt.y, false);
            return 0;
        }
        case NM_CUSTOMDRAW: {
            auto *cd = (NMLVCUSTOMDRAW *)nh;
            if (cd->nmcd.dwDrawStage == CDDS_PREPAINT) return CDRF_NOTIFYITEMDRAW;
            if (cd->nmcd.dwDrawStage == CDDS_ITEMPREPAINT) {
                size_t i = cd->nmcd.dwItemSpec;
                if (i < g_items.size() && g_items[i]->dirty()) {
                    cd->clrText = kAccent;
                    SelectObject(cd->nmcd.hdc, g_fontBold);
                    return CDRF_NEWFONT;
                }
            }
            return CDRF_DODEFAULT;
        }
    }
    return 0;
}

static LRESULT CALLBACK wndProc(HWND h, UINT m, WPARAM wp, LPARAM lp) {
    switch (m) {
        case WM_CREATE: {
            g_hwnd = h;
            g_dpi = dpiForWindow(h);
            createFonts();
            createControls();
            DragAcceptFiles(h, TRUE);
            // Permite arrastrar archivos y recibir rutas aunque la app se ejecute como administrador.
            ChangeWindowMessageFilterEx(h, WM_DROPFILES, MSGFLT_ALLOW, nullptr);
            ChangeWindowMessageFilterEx(h, WM_COPYDATA, MSGFLT_ALLOW, nullptr);
            ChangeWindowMessageFilterEx(h, 0x0049 /*WM_COPYGLOBALDATA*/, MSGFLT_ALLOW, nullptr);
            return 0;
        }
        case WM_SIZE:
            if (wp != SIZE_MINIMIZED) layout();
            return 0;
        case WM_GETMINMAXINFO: {
            auto *mm = (MINMAXINFO *)lp;
            mm->ptMinTrackSize.x = S(940);
            mm->ptMinTrackSize.y = S(680);
            return 0;
        }
        case WM_DPICHANGED: {
            UINT old = g_dpi;
            g_dpi = HIWORD(wp);
            createFonts();
            applyFonts();
            for (int c = 0; c < COL_COUNT; ++c)
                ListView_SetColumnWidth(g_list, c, MulDiv(ListView_GetColumnWidth(g_list, c), (int)g_dpi, (int)old));
            freeCoverBitmap();
            const RECT *r = (const RECT *)lp;
            SetWindowPos(h, nullptr, r->left, r->top, r->right - r->left, r->bottom - r->top, SWP_NOZORDER | SWP_NOACTIVATE);
            layout();
            InvalidateRect(h, nullptr, TRUE);
            return 0;
        }
        case WM_CTLCOLORSTATIC: {
            HDC dc = (HDC)wp;
            HWND c = (HWND)lp;
            SetBkColor(dc, kBg);
            SetTextColor(dc, c == g_coverInfo ? kMuted : RGB(32, 34, 38));
            return (LRESULT)g_bgBrush;
        }
        case WM_CTLCOLORBTN: return (LRESULT)g_bgBrush;
        case WM_ERASEBKGND: {
            RECT rc;
            GetClientRect(h, &rc);
            FillRect((HDC)wp, &rc, g_bgBrush);
            return 1;
        }
        case WM_DRAWITEM: {
            auto *di = (DRAWITEMSTRUCT *)lp;
            if (di->CtlID == IDC_COVER) drawCover(di);
            else if (di->CtlID == IDM_SAVE) drawAccentButton(di);
            return TRUE;
        }
        case WM_COMMAND: {
            const int id = LOWORD(wp), code = HIWORD(wp);
            HWND ctl = (HWND)lp;
            if (ctl && id >= IDC_EDIT_BASE && id < IDC_EDIT_BASE + am::F_COUNT) {
                const int f = id - IDC_EDIT_BASE;
                if (f == am::F_GENRE) {
                    if (code == CBN_EDITCHANGE) onFieldEdited(f, getText(ctl));
                    else if (code == CBN_SELCHANGE) {
                        int sel = (int)SendMessageW(ctl, CB_GETCURSEL, 0, 0);
                        if (sel >= 0) {
                            int len = (int)SendMessageW(ctl, CB_GETLBTEXTLEN, sel, 0);
                            std::wstring s(len + 1, L'\0');
                            SendMessageW(ctl, CB_GETLBTEXT, sel, (LPARAM)&s[0]);
                            s.resize(len);
                            onFieldEdited(f, s);
                        }
                    }
                } else if (code == EN_CHANGE) {
                    onFieldEdited(f, fromCtrl(getText(ctl)));
                }
                return 0;
            }
            if (ctl && id == IDC_COVER) {
                if (code == STN_CLICKED || code == STN_DBLCLK) onCommand(IDM_COVER_SET);
                return 0;
            }
            if (ctl && code != BN_CLICKED) return 0;
            onCommand(id);
            return 0;
        }
        case WM_NOTIFY: return onNotify((NMHDR *)lp);
        case WM_CONTEXTMENU: {
            if ((HWND)wp == g_cover) {
                int x = GET_X_LPARAM(lp), y = GET_Y_LPARAM(lp);
                if (x == -1 && y == -1) {
                    RECT r;
                    GetWindowRect(g_cover, &r);
                    x = r.left + S(20);
                    y = r.top + S(20);
                }
                showContextMenu(x, y, true);
                return 0;
            }
            break;
        }
        case WM_INITMENUPOPUP: {
            HMENU menu = (HMENU)wp;
            CheckMenuItem(menu, IDM_OPT_RESIZE, MF_BYCOMMAND | (g_optResize ? MF_CHECKED : MF_UNCHECKED));
            CheckMenuItem(menu, IDM_OPT_ID3V24, MF_BYCOMMAND | (g_optId3v24 ? MF_CHECKED : MF_UNCHECKED));
            const bool any = ListView_GetSelectedCount(g_list) > 0;
            EnableMenuItem(menu, IDM_SAVE, MF_BYCOMMAND | (dirtyCount() ? MF_ENABLED : MF_GRAYED));
            EnableMenuItem(menu, IDM_REVERT, MF_BYCOMMAND | (IsWindowEnabled(g_btnRevert) ? MF_ENABLED : MF_GRAYED));
            EnableMenuItem(menu, IDM_REMOVE, MF_BYCOMMAND | (any ? MF_ENABLED : MF_GRAYED));
            EnableMenuItem(menu, IDM_CLEAR, MF_BYCOMMAND | (g_items.empty() ? MF_GRAYED : MF_ENABLED));
            EnableMenuItem(menu, IDM_COVER_SET, MF_BYCOMMAND | (any ? MF_ENABLED : MF_GRAYED));
            EnableMenuItem(menu, IDM_COVER_PASTE, MF_BYCOMMAND | (any ? MF_ENABLED : MF_GRAYED));
            EnableMenuItem(menu, IDM_COVER_REMOVE, MF_BYCOMMAND | (IsWindowEnabled(g_btnCoverRemove) ? MF_ENABLED : MF_GRAYED));
            EnableMenuItem(menu, IDM_COVER_EXPORT, MF_BYCOMMAND | (IsWindowEnabled(g_btnCoverExport) ? MF_ENABLED : MF_GRAYED));
            EnableMenuItem(menu, IDM_OPEN_LOCATION,
                           MF_BYCOMMAND | (ListView_GetSelectedCount(g_list) == 1 ? MF_ENABLED : MF_GRAYED));
            return 0;
        }
        case WM_DROPFILES:
            if (!g_busy) handleDrop((HDROP)wp);
            else DragFinish((HDROP)wp);
            return 0;
        case WM_COPYDATA: {
            auto *cds = (COPYDATASTRUCT *)lp;
            if (cds && cds->dwData == kCopyDataId && cds->cbData >= sizeof(wchar_t)) {
                const wchar_t *p = (const wchar_t *)cds->lpData;
                size_t n = cds->cbData / sizeof(wchar_t), start = 0;
                for (size_t i = 0; i <= n; ++i) {
                    if (i == n || p[i] == L'\0') {
                        if (i > start) g_pendingPaths.emplace_back(p + start, i - start);
                        start = i + 1;
                    }
                }
                PostMessageW(h, WM_APP_ADDPENDING, 0, 0);
            }
            if (IsIconic(h)) ShowWindow(h, SW_RESTORE);
            SetForegroundWindow(h);
            return TRUE;
        }
        case WM_APP_ADDPENDING: {
            if (g_busy) {
                PostMessageW(h, WM_APP_ADDPENDING, 0, 0);
                return 0;
            }
            std::vector<std::wstring> paths;
            paths.swap(g_pendingPaths);
            addPaths(paths);
            return 0;
        }
        case WM_APP_SELCHANGED:
            g_selPending = false;
            refreshForm();
            return 0;
        case WM_CLOSE:
            if (g_busy) return 0;
            if (!confirmClose()) return 0;
            saveWindowPlacement();
            DestroyWindow(h);
            return 0;
        case WM_DESTROY:
            freeCoverBitmap();
            PostQuitMessage(0);
            return 0;
    }
    return DefWindowProcW(h, m, wp, lp);
}

// ============================================================================
// Punto de entrada
// ============================================================================
static std::vector<std::wstring> commandLinePaths() {
    std::vector<std::wstring> v;
    int argc = 0;
    LPWSTR *argv = CommandLineToArgvW(GetCommandLineW(), &argc);
    if (argv) {
        for (int i = 1; i < argc; ++i) {
            wchar_t full[MAX_PATH * 4];
            DWORD n = GetFullPathNameW(argv[i], (DWORD)(sizeof(full) / sizeof(full[0])), full, nullptr);
            v.push_back(n ? full : argv[i]);
        }
        LocalFree(argv);
    }
    return v;
}

int WINAPI wWinMain(HINSTANCE inst, HINSTANCE, PWSTR, int nCmdShow) {
    g_inst = inst;
    std::vector<std::wstring> args = commandLinePaths();

    // Una sola ventana: si ya hay una abierta, le pasamos los archivos (útil con el menú
    // contextual del Explorador al seleccionar varias canciones a la vez).
    HANDLE mutex = CreateMutexW(nullptr, FALSE, L"Local\\AudioMeta.SingleInstance");
    if (mutex && GetLastError() == ERROR_ALREADY_EXISTS) {
        HWND other = nullptr;
        for (int i = 0; i < 60 && !(other = FindWindowW(kClassName, nullptr)); ++i) Sleep(100);
        if (other) {
            std::wstring payload;
            for (auto &a : args) {
                payload += a;
                payload += L'\0';
            }
            COPYDATASTRUCT cds = {};
            cds.dwData = kCopyDataId;
            cds.cbData = (DWORD)(payload.size() * sizeof(wchar_t));
            cds.lpData = payload.empty() ? nullptr : (void *)payload.data();
            DWORD pid = 0;
            GetWindowThreadProcessId(other, &pid);
            AllowSetForegroundWindow(pid);
            DWORD_PTR res = 0;
            SendMessageTimeoutW(other, WM_COPYDATA, 0, (LPARAM)&cds, SMTO_ABORTIFHUNG, 10000, &res);
            return 0;
        }
    }

    CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED | COINIT_DISABLE_OLE1DDE);
    INITCOMMONCONTROLSEX icc = {sizeof(icc), ICC_LISTVIEW_CLASSES | ICC_BAR_CLASSES | ICC_STANDARD_CLASSES};
    InitCommonControlsEx(&icc);
    am::init();
    loadOptions();
    g_bgBrush = CreateSolidBrush(kBg);

    WNDCLASSEXW wc = {sizeof(wc)};
    wc.style = CS_HREDRAW | CS_VREDRAW;
    wc.lpfnWndProc = wndProc;
    wc.hInstance = inst;
    wc.hIcon = (HICON)LoadImageW(inst, MAKEINTRESOURCEW(IDI_APP), IMAGE_ICON, 0, 0, LR_DEFAULTSIZE);
    wc.hIconSm = (HICON)LoadImageW(inst, MAKEINTRESOURCEW(IDI_APP), IMAGE_ICON, GetSystemMetrics(SM_CXSMICON),
                                   GetSystemMetrics(SM_CYSMICON), 0);
    wc.hCursor = LoadCursor(nullptr, IDC_ARROW);
    wc.hbrBackground = g_bgBrush;
    wc.lpszClassName = kClassName;
    RegisterClassExW(&wc);

    HWND hwnd = CreateWindowExW(WS_EX_ACCEPTFILES, kClassName, kAppName, WS_OVERLAPPEDWINDOW | WS_CLIPCHILDREN, CW_USEDEFAULT,
                                CW_USEDEFAULT, 1200, 760, nullptr, buildMenu(), inst, nullptr);
    if (!hwnd) return 1;

    ACCEL acc[] = {
        {FCONTROL | FVIRTKEY, 'O', IDM_ADDFILES},
        {FCONTROL | FSHIFT | FVIRTKEY, 'O', IDM_ADDFOLDER},
        {FCONTROL | FVIRTKEY, 'S', IDM_SAVE},
        {FCONTROL | FVIRTKEY, 'A', IDM_SELECTALL},
        {FCONTROL | FSHIFT | FVIRTKEY, 'V', IDM_COVER_PASTE},
    };
    g_accel = CreateAcceleratorTableW(acc, (int)(sizeof(acc) / sizeof(acc[0])));

    restoreWindowPlacement(nCmdShow);
    layout();
    refreshForm();
    UpdateWindow(hwnd);
    if (!args.empty()) {
        g_pendingPaths = args;
        PostMessageW(hwnd, WM_APP_ADDPENDING, 0, 0);
    }

    MSG msgv;
    while (GetMessageW(&msgv, nullptr, 0, 0)) {
        if (TranslateAcceleratorW(hwnd, g_accel, &msgv)) continue;
        if (IsDialogMessageW(hwnd, &msgv)) continue;
        TranslateMessage(&msgv);
        DispatchMessageW(&msgv);
    }
    DestroyAcceleratorTable(g_accel);
    if (mutex) CloseHandle(mutex);
    CoUninitialize();
    return 0;
}
