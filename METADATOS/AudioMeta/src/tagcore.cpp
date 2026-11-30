// AudioMeta - núcleo de lectura/escritura de etiquetas basado en TagLib 2.x
#include "tagcore.h"

#include <taglib/fileref.h>
#include <taglib/flacfile.h>
#include <taglib/flacproperties.h>
#include <taglib/id3v1genres.h>
#include <taglib/id3v2framefactory.h>
#include <taglib/id3v2tag.h>
#include <taglib/mpegfile.h>
#include <taglib/tpropertymap.h>
#include <taglib/tvariant.h>
#include <taglib/xiphcomment.h>

#include <algorithm>
#include <cwctype>

using namespace TagLib;

namespace am {

namespace {

// Claves de la PropertyMap de TagLib para cada campo (válidas para ID3v2 y Vorbis Comment).
const char *kKeys[F_COUNT] = {
    "TITLE", "ARTIST", "ALBUM", "ALBUMARTIST", "DATE",
    "TRACKNUMBER", "DISCNUMBER", "GENRE", "COMPOSER", "COMMENT",
};

std::wstring trim(const std::wstring &s) {
    size_t a = 0, b = s.size();
    while (a < b && iswspace(s[a])) ++a;
    while (b > a && iswspace(s[b - 1])) --b;
    return s.substr(a, b - a);
}

std::wstring join(const StringList &l) {
    std::wstring out;
    for (const auto &s : l) {
        if (!out.empty()) out += L"; ";
        out += s.toWString();
    }
    return out;
}

std::wstring getFirst(const PropertyMap &m, std::initializer_list<const char *> keys) {
    for (const char *k : keys) {
        auto it = m.find(k);
        if (it != m.end() && !it->second.isEmpty()) {
            std::wstring v = join(it->second);
            if (!v.empty()) return v;
        }
    }
    return {};
}

void setOrErase(PropertyMap &m, const char *key, const std::wstring &v) {
    if (v.empty())
        m.erase(key);
    else
        m.replace(key, StringList(String(v)));
}

// "3/12" -> ("3", "12")
void splitPair(const std::wstring &v, std::wstring &a, std::wstring &b, bool &hasSlash) {
    size_t p = v.find(L'/');
    hasSlash = p != std::wstring::npos;
    if (!hasSlash) {
        a = trim(v);
        b.clear();
    } else {
        a = trim(v.substr(0, p));
        b = trim(v.substr(p + 1));
    }
}

void readFields(const PropertyMap &m, bool xiph, TagData &out) {
    out.fields[F_TITLE] = getFirst(m, {"TITLE"});
    out.fields[F_ARTIST] = getFirst(m, {"ARTIST"});
    out.fields[F_ALBUM] = getFirst(m, {"ALBUM"});
    out.fields[F_ALBUMARTIST] = getFirst(m, {"ALBUMARTIST", "ALBUM ARTIST"});
    out.fields[F_YEAR] = getFirst(m, {"DATE", "YEAR"});
    out.fields[F_GENRE] = getFirst(m, {"GENRE"});
    out.fields[F_COMPOSER] = getFirst(m, {"COMPOSER"});
    out.fields[F_COMMENT] = getFirst(m, {"COMMENT", "DESCRIPTION"});

    std::wstring track = getFirst(m, {"TRACKNUMBER"});
    std::wstring disc = getFirst(m, {"DISCNUMBER"});
    if (xiph) {
        // En FLAC el total va en un campo aparte; lo mostramos como "3/12" igual que en MP3.
        std::wstring tt = getFirst(m, {"TRACKTOTAL", "TOTALTRACKS"});
        if (!track.empty() && !tt.empty() && track.find(L'/') == std::wstring::npos)
            track += L"/" + tt;
        std::wstring dt = getFirst(m, {"DISCTOTAL", "TOTALDISCS"});
        if (!disc.empty() && !dt.empty() && disc.find(L'/') == std::wstring::npos)
            disc += L"/" + dt;
    }
    out.fields[F_TRACK] = track;
    out.fields[F_DISC] = disc;
}

void applyField(PropertyMap &m, int f, const std::wstring &rawValue, bool xiph) {
    const std::wstring v = trim(rawValue);
    switch (f) {
        case F_TRACK:
        case F_DISC: {
            if (!xiph) {
                setOrErase(m, kKeys[f], v);
                break;
            }
            const bool track = f == F_TRACK;
            const char *numKey = track ? "TRACKNUMBER" : "DISCNUMBER";
            const char *totKey = track ? "TRACKTOTAL" : "DISCTOTAL";
            const char *altKey = track ? "TOTALTRACKS" : "TOTALDISCS";
            std::wstring num, tot;
            bool slash;
            splitPair(v, num, tot, slash);
            setOrErase(m, numKey, num);
            m.erase(altKey);
            setOrErase(m, totKey, tot);
            break;
        }
        case F_YEAR:
            setOrErase(m, "DATE", v);
            if (xiph) m.erase("YEAR");
            break;
        case F_ALBUMARTIST:
            setOrErase(m, "ALBUMARTIST", v);
            if (xiph) m.erase("ALBUM ARTIST");
            break;
        case F_COMMENT:
            // El comentario puede tener varias líneas: no lo recortamos por dentro.
            setOrErase(m, "COMMENT", trim(rawValue).empty() ? std::wstring() : rawValue);
            if (xiph) m.erase("DESCRIPTION");
            break;
        default:
            setOrErase(m, kKeys[f], v);
            break;
    }
}

// Elige la carátula principal: la "Front Cover" si existe; si no, la primera imagen.
const VariantMap *pickCover(const List<VariantMap> &pics) {
    const VariantMap *best = nullptr;
    for (const auto &p : pics) {
        if (p.value("pictureType").toString() == "Front Cover") {
            best = &p;
            break;
        }
    }
    if (!best && !pics.isEmpty()) best = &pics.front();
    return best;
}

void fillCover(const VariantMap &pic, Cover &c, bool keepData) {
    const ByteVector data = pic.value("data").toByteVector();
    const auto *p = reinterpret_cast<const unsigned char *>(data.data());
    c.size = data.size();
    c.hash = hashBytes(p, data.size());
    c.mime = pic.value("mimeType").toString().toWString();
    std::wstring sniffed = detectImageMime(p, data.size());
    if (!sniffed.empty()) c.mime = sniffed;
    if (c.mime.empty()) c.mime = L"image/jpeg";
    c.width = c.height = 0;
    imageDimensions(p, data.size(), c.width, c.height);
    if (keepData)
        c.data = std::make_shared<Bytes>(p, p + data.size());
    else
        c.data.reset();
}

FileRef openRef(const PathStr &path, bool readProps) {
    return FileRef(FileName(path.c_str()), readProps, AudioProperties::Average);
}

}  // namespace

void init() {
    // UTF-16 es la codificación que mejor entienden Windows y la mayoría de reproductores
    // en ID3v2.3 (permite acentos, ñ, caracteres japoneses, emojis...).
    ID3v2::FrameFactory::instance()->setDefaultTextEncoding(String::UTF16);
}

uint64_t hashBytes(const unsigned char *p, size_t n) {
    uint64_t h = 1469598103934665603ULL;  // FNV-1a 64 bits
    for (size_t i = 0; i < n; ++i) {
        h ^= p[i];
        h *= 1099511628211ULL;
    }
    return h ^ n;
}

std::wstring detectImageMime(const unsigned char *p, size_t n) {
    if (n >= 3 && p[0] == 0xFF && p[1] == 0xD8 && p[2] == 0xFF) return L"image/jpeg";
    if (n >= 8 && p[0] == 0x89 && p[1] == 'P' && p[2] == 'N' && p[3] == 'G') return L"image/png";
    if (n >= 6 && p[0] == 'G' && p[1] == 'I' && p[2] == 'F') return L"image/gif";
    if (n >= 2 && p[0] == 'B' && p[1] == 'M') return L"image/bmp";
    if (n >= 12 && p[0] == 'R' && p[1] == 'I' && p[2] == 'F' && p[3] == 'F' && p[8] == 'W' &&
        p[9] == 'E' && p[10] == 'B' && p[11] == 'P')
        return L"image/webp";
    return {};
}

bool imageDimensions(const unsigned char *p, size_t n, int &w, int &h) {
    w = h = 0;
    if (n >= 24 && p[0] == 0x89 && p[1] == 'P' && p[2] == 'N' && p[3] == 'G') {
        w = (p[16] << 24) | (p[17] << 16) | (p[18] << 8) | p[19];
        h = (p[20] << 24) | (p[21] << 16) | (p[22] << 8) | p[23];
        return w > 0 && h > 0;
    }
    if (n >= 4 && p[0] == 0xFF && p[1] == 0xD8) {
        size_t i = 2;
        while (i + 3 < n) {
            if (p[i] != 0xFF) {
                ++i;
                continue;
            }
            unsigned char m = p[i + 1];
            if (m == 0xFF) {
                ++i;
                continue;
            }
            if (m == 0xD8 || m == 0x01 || (m >= 0xD0 && m <= 0xD7)) {
                i += 2;
                continue;
            }
            if (m == 0xD9 || m == 0xDA) break;
            size_t len = (p[i + 2] << 8) | p[i + 3];
            if (m >= 0xC0 && m <= 0xCF && m != 0xC4 && m != 0xC8 && m != 0xCC) {
                if (i + 8 < n) {
                    h = (p[i + 5] << 8) | p[i + 6];
                    w = (p[i + 7] << 8) | p[i + 8];
                    return w > 0 && h > 0;
                }
                break;
            }
            i += 2 + len;
        }
    }
    return false;
}

Cover makeCover(Bytes bytes) {
    Cover c;
    c.size = bytes.size();
    c.hash = hashBytes(bytes.data(), bytes.size());
    c.mime = detectImageMime(bytes.data(), bytes.size());
    if (c.mime.empty()) c.mime = L"image/jpeg";
    imageDimensions(bytes.data(), bytes.size(), c.width, c.height);
    c.data = std::make_shared<Bytes>(std::move(bytes));
    return c;
}

bool isSupportedExtension(const std::wstring &ext) {
    std::wstring e;
    for (wchar_t ch : ext) e += static_cast<wchar_t>(towlower(ch));
    return e == L".mp3" || e == L".flac";
}

const std::vector<std::wstring> &genreList() {
    static std::vector<std::wstring> list = [] {
        std::vector<std::wstring> v;
        for (const auto &g : ID3v1::genreList()) v.push_back(g.toWString());
        std::sort(v.begin(), v.end(), [](const std::wstring &a, const std::wstring &b) {
            return std::lexicographical_compare(
                a.begin(), a.end(), b.begin(), b.end(),
                [](wchar_t x, wchar_t y) { return towlower(x) < towlower(y); });
        });
        return v;
    }();
    return list;
}

bool readFile(const PathStr &path, TagData &out, AudioInfo &info, std::wstring &err,
              bool loadCoverData) {
    out = TagData();
    info = AudioInfo();
    FileRef ref = openRef(path, true);
    if (ref.isNull() || !ref.file() || !ref.file()->isValid()) {
        err = L"No se pudo leer el archivo (¿está dañado o no es un MP3/FLAC?).";
        return false;
    }
    File *f = ref.file();
    auto *mp = dynamic_cast<MPEG::File *>(f);
    auto *fl = dynamic_cast<FLAC::File *>(f);
    if (!mp && !fl) {
        err = L"Formato no compatible: solo MP3 y FLAC.";
        return false;
    }

    PropertyMap props;
    if (fl && fl->hasXiphComment())
        props = fl->xiphComment()->properties();
    else
        props = f->properties();
    readFields(props, fl != nullptr, out);

    const List<VariantMap> pics = f->complexProperties("PICTURE");
    if (const VariantMap *pic = pickCover(pics)) fillCover(*pic, out.cover, loadCoverData);

    info.format = mp ? L"MP3" : L"FLAC";
    if (AudioProperties *ap = f->audioProperties()) {
        info.lengthSec = ap->lengthInSeconds();
        info.bitrate = ap->bitrate();
        info.sampleRate = ap->sampleRate();
        info.channels = ap->channels();
        if (auto *fp = dynamic_cast<FLAC::Properties *>(ap)) info.bitsPerSample = fp->bitsPerSample();
    }
    return true;
}

bool readCover(const PathStr &path, Cover &out) {
    out = Cover();
    FileRef ref = openRef(path, false);
    if (ref.isNull() || !ref.file()) return false;
    const List<VariantMap> pics = ref.file()->complexProperties("PICTURE");
    if (const VariantMap *pic = pickCover(pics)) {
        fillCover(*pic, out, true);
        return true;
    }
    return false;
}

bool writeFile(const PathStr &path, const TagData &original, const TagData &updated,
               bool coverChanged, const WriteOptions &opt, std::wstring &err) {
    FileRef ref = openRef(path, false);
    if (ref.isNull() || !ref.file() || !ref.file()->isValid()) {
        err = L"No se pudo abrir el archivo.";
        return false;
    }
    File *f = ref.file();
    if (f->readOnly()) {
        err = L"El archivo es de solo lectura o está abierto en otro programa.";
        return false;
    }
    auto *mp = dynamic_cast<MPEG::File *>(f);
    auto *fl = dynamic_cast<FLAC::File *>(f);
    if (!mp && !fl) {
        err = L"Formato no compatible: solo MP3 y FLAC.";
        return false;
    }
    const bool xiph = fl != nullptr;

    bool anyField = false;
    for (int i = 0; i < F_COUNT; ++i)
        if (updated.fields[i] != original.fields[i]) anyField = true;

    if (anyField) {
        // Partimos de todas las propiedades existentes para no perder nada (letras,
        // ReplayGain, campos personalizados...) y solo tocamos lo que ha cambiado.
        PropertyMap props;
        if (fl && fl->hasXiphComment())
            props = fl->xiphComment()->properties();
        else
            props = f->properties();
        for (int i = 0; i < F_COUNT; ++i)
            if (updated.fields[i] != original.fields[i]) applyField(props, i, updated.fields[i], xiph);
        f->setProperties(props);
    }

    if (coverChanged) {
        if (mp) mp->ID3v2Tag(true);
        List<VariantMap> pics;
        if (updated.cover.present() && updated.cover.data) {
            const Bytes &d = *updated.cover.data;
            VariantMap m;
            m.insert("data", ByteVector(reinterpret_cast<const char *>(d.data()),
                                        static_cast<unsigned int>(d.size())));
            m.insert("mimeType", String(updated.cover.mime.empty() ? std::wstring(L"image/jpeg")
                                                                   : updated.cover.mime));
            m.insert("description", String(""));
            m.insert("pictureType", String("Front Cover"));
            if (updated.cover.width > 0 && updated.cover.height > 0) {
                m.insert("width", updated.cover.width);
                m.insert("height", updated.cover.height);
                m.insert("colorDepth", 24);
                m.insert("numColors", 0);
            }
            pics.append(m);
            // Conservamos el resto de imágenes (contraportada, libreto...), pero no la
            // portada anterior ni las de tipo "Other", que muchos programas usan como portada.
            for (const auto &e : f->complexProperties("PICTURE")) {
                const String t = e.value("pictureType").toString();
                if (t != "Front Cover" && t != "Other" && !t.isEmpty()) pics.append(e);
            }
        } else if (updated.cover.present() && !updated.cover.data) {
            err = L"Error interno: falta la imagen de la carátula.";
            return false;
        }
        // Lista vacía = quitar todas las imágenes.
        f->setComplexProperties("PICTURE", pics);
    }

    bool ok;
    if (mp)
        ok = mp->save(MPEG::File::AllTags, File::StripNone, opt.id3v24 ? ID3v2::v4 : ID3v2::v3,
                      File::DoNotDuplicate);
    else
        ok = fl->save();
    if (!ok) {
        err = L"No se pudo guardar (¿falta espacio o el archivo está bloqueado?).";
        return false;
    }
    return true;
}

}  // namespace am
