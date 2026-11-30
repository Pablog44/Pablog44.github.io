// Pruebas del núcleo de etiquetas. Uso: test_tagcore <carpeta_datos> <carpeta_trabajo>
#include "../src/tagcore.h"

#include <taglib/fileref.h>
#include <taglib/tpropertymap.h>

#include <cstdio>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <iterator>

namespace fs = std::filesystem;
using namespace am;

static int g_fail = 0, g_pass = 0;

#define CHECK(cond)                                                     \
    do {                                                                \
        if (cond) {                                                     \
            ++g_pass;                                                   \
        } else {                                                        \
            ++g_fail;                                                   \
            std::printf("FALLO línea %d: %s\n", __LINE__, #cond);     \
        }                                                               \
    } while (0)

static PathStr P(const fs::path &p) {
#ifdef _WIN32
    return p.wstring();
#else
    return p.string();
#endif
}

static Bytes loadBytes(const fs::path &p) {
    std::ifstream in(p, std::ios::binary);
    return Bytes(std::istreambuf_iterator<char>(in), {});
}

static int pictureCount(const fs::path &p) {
    TagLib::FileRef ref(TagLib::FileName(P(p).c_str()), false);
    return static_cast<int>(ref.file()->complexProperties("PICTURE").size());
}

static TagLib::PropertyMap rawProps(const fs::path &p) {
    TagLib::FileRef ref(TagLib::FileName(P(p).c_str()), false);
    return ref.file()->properties();
}

static bool roundTrip(const fs::path &file, TagData &cur, bool coverChanged, WriteOptions opt = {}) {
    TagData orig;
    AudioInfo info;
    std::wstring err;
    if (!readFile(P(file), orig, info, err)) return false;
    if (!writeFile(P(file), orig, cur, coverChanged, opt, err)) {
        std::wcout << L"  error: " << err << std::endl;
        return false;
    }
    return true;
}

static TagData readBack(const fs::path &file, AudioInfo *infoOut = nullptr) {
    TagData t;
    AudioInfo info;
    std::wstring err;
    readFile(P(file), t, info, err);
    if (infoOut) *infoOut = info;
    return t;
}

#ifdef _WIN32
int wmain(int argc, wchar_t **argv) {
#else
int main(int argc, char **argv) {
#endif
    if (argc < 3) {
        std::printf("uso: test_tagcore <datos> <trabajo>\n");
        return 2;
    }
    init();
    fs::path data(argv[1]), work(argv[2]);
    fs::create_directories(work);
    const Bytes jpg = loadBytes(data / "cover1.jpg");
    const Bytes png = loadBytes(data / "cover2.png");

    // ---------------- MP3 ----------------
    const fs::path mp3 = work / fs::path(L"Canción ñ 日本.mp3");
    fs::copy_file(data / "plain.mp3", mp3, fs::copy_options::overwrite_existing);
    {
        AudioInfo info;
        TagData t = readBack(mp3, &info);
        CHECK(t.fields[F_TITLE] == L"Original Title");
        CHECK(t.fields[F_ARTIST] == L"Orig Artist");
        CHECK(t.fields[F_ALBUM] == L"Orig Album");
        CHECK(t.fields[F_YEAR] == L"2001");
        CHECK(t.fields[F_TRACK] == L"4");
        CHECK(t.fields[F_GENRE] == L"Rock");
        CHECK(!t.cover.present());
        CHECK(info.format == L"MP3");
        CHECK(info.lengthSec == 5);
        CHECK(info.channels == 2);
        CHECK(info.bitrate >= 180 && info.bitrate <= 200);

        TagData u = t;
#ifdef _WIN32
        // En Windows wchar_t es UTF-16 (igual que TagLib), así que los emojis se conservan.
        u.fields[F_TITLE] = L"Canción ñ — 日本語 🎵";
#else
        u.fields[F_TITLE] = L"Canción ñ — 日本語";
#endif
        u.fields[F_ALBUMARTIST] = L"Varios Artistas";
        u.fields[F_TRACK] = L"3/12";
        u.fields[F_DISC] = L"1/2";
        u.fields[F_COMPOSER] = L"Compositor Ñandú";
        u.fields[F_COMMENT] = L"Línea 1\nLínea 2";
        u.fields[F_GENRE] = L"Psytrance";
        CHECK(roundTrip(mp3, u, false));
        TagData r = readBack(mp3);
        for (int i = 0; i < F_COUNT; ++i) {
            if (r.fields[i] != u.fields[i]) std::printf("  campo %d distinto\n", i);
            CHECK(r.fields[i] == u.fields[i]);
        }
        CHECK(rawProps(mp3).contains("TXXX_CUSTOM"));  // campo personalizado conservado

        // Añadir carátula JPEG
        u = r;
        u.cover = makeCover(jpg);
        CHECK(u.cover.width == 600 && u.cover.height == 600);
        CHECK(roundTrip(mp3, u, true));
        r = readBack(mp3);
        CHECK(r.cover.present());
        CHECK(r.cover.hash == hashBytes(jpg.data(), jpg.size()));
        CHECK(r.cover.mime == L"image/jpeg");
        CHECK(r.cover.width == 600);
        CHECK(r.fields[F_TITLE] == u.fields[F_TITLE]);
        CHECK(pictureCount(mp3) == 1);

        // Sustituir por PNG: debe quedar una sola imagen
        u = r;
        u.cover = makeCover(png);
        CHECK(roundTrip(mp3, u, true));
        r = readBack(mp3);
        CHECK(r.cover.mime == L"image/png");
        CHECK(r.cover.width == 800 && r.cover.height == 500);
        CHECK(pictureCount(mp3) == 1);
        Cover full;
        CHECK(readCover(P(mp3), full));
        CHECK(full.data && *full.data == png);

        // Cambiar solo el título: la carátula sigue igual
        u = r;
        u.fields[F_TITLE] = L"Solo cambia el título";
        CHECK(roundTrip(mp3, u, false));
        r = readBack(mp3);
        CHECK(r.fields[F_TITLE] == L"Solo cambia el título");
        CHECK(r.cover.hash == hashBytes(png.data(), png.size()));
        CHECK(r.fields[F_ARTIST] == L"Orig Artist");

        // Vaciar un campo lo elimina
        u = r;
        u.fields[F_COMPOSER].clear();
        CHECK(roundTrip(mp3, u, false));
        r = readBack(mp3);
        CHECK(r.fields[F_COMPOSER].empty());
        CHECK(!rawProps(mp3).contains("COMPOSER"));

        // Quitar carátula
        u = r;
        u.cover = Cover();
        CHECK(roundTrip(mp3, u, true));
        r = readBack(mp3);
        CHECK(!r.cover.present());
        CHECK(pictureCount(mp3) == 0);

        // Guardar como ID3v2.4
        u = r;
        u.fields[F_YEAR] = L"2024";
        u.cover = makeCover(jpg);
        WriteOptions o24;
        o24.id3v24 = true;
        CHECK(roundTrip(mp3, u, true, o24));
        r = readBack(mp3);
        CHECK(r.fields[F_YEAR] == L"2024");
        CHECK(r.fields[F_TITLE] == L"Solo cambia el título");
        CHECK(r.cover.present());
    }

    // ---------------- FLAC ----------------
    const fs::path flac = work / fs::path(L"Pista ü.flac");
    fs::copy_file(data / "plain.flac", flac, fs::copy_options::overwrite_existing);
    {
        AudioInfo info;
        TagData t = readBack(flac, &info);
        CHECK(t.fields[F_TITLE] == L"Flac Title");
        CHECK(t.fields[F_ARTIST] == L"Flac Artist");
        CHECK(t.fields[F_TRACK] == L"2/10");
        CHECK(info.format == L"FLAC");
        CHECK(info.lengthSec == 5);
        CHECK(info.bitsPerSample == 16);

        TagData u = t;
        u.fields[F_TITLE] = L"Título FLAC ✓";
        u.fields[F_TRACK] = L"5/12";
        u.fields[F_DISC] = L"2";
        u.fields[F_ALBUMARTIST] = L"Álbum Artista";
        u.fields[F_YEAR] = L"1999";
        u.fields[F_COMMENT] = L"Hola";
        CHECK(roundTrip(flac, u, false));
        TagData r = readBack(flac);
        for (int i = 0; i < F_COUNT; ++i) CHECK(r.fields[i] == u.fields[i]);
        TagLib::PropertyMap pm = rawProps(flac);
        CHECK(pm["TRACKNUMBER"].front() == "5");
        CHECK(pm["TRACKTOTAL"].front() == "12");
        CHECK(pm.contains("REPLAYGAIN_TRACK_GAIN"));  // ReplayGain conservado

        // Quitar el total de pistas
        u = r;
        u.fields[F_TRACK] = L"7";
        CHECK(roundTrip(flac, u, false));
        pm = rawProps(flac);
        CHECK(pm["TRACKNUMBER"].front() == "7");
        CHECK(!pm.contains("TRACKTOTAL"));

        u = readBack(flac);
        u.cover = makeCover(jpg);
        CHECK(roundTrip(flac, u, true));
        r = readBack(flac);
        CHECK(r.cover.present() && r.cover.mime == L"image/jpeg" && r.cover.width == 600);
        CHECK(pictureCount(flac) == 1);

        u = r;
        u.cover = makeCover(png);
        CHECK(roundTrip(flac, u, true));
        r = readBack(flac);
        CHECK(r.cover.mime == L"image/png");
        CHECK(pictureCount(flac) == 1);
        CHECK(r.fields[F_TITLE] == L"Título FLAC ✓");

        u = r;
        u.cover = Cover();
        CHECK(roundTrip(flac, u, true));
        CHECK(pictureCount(flac) == 0);
        CHECK(readBack(flac).fields[F_TITLE] == L"Título FLAC ✓");
    }

    // ---------------- MP3 solo con ID3v1 ----------------
    const fs::path v1 = work / "v1only.mp3";
    fs::copy_file(data / "v1only.mp3", v1, fs::copy_options::overwrite_existing);
    {
        TagData t = readBack(v1);
        CHECK(t.fields[F_TITLE] == L"V1 only");
        TagData u = t;
        u.fields[F_ARTIST] = L"Nuevo Artista";
        u.cover = makeCover(jpg);
        CHECK(roundTrip(v1, u, true));
        TagData r = readBack(v1);
        CHECK(r.fields[F_TITLE] == L"V1 only");
        CHECK(r.fields[F_ARTIST] == L"Nuevo Artista");
        CHECK(r.cover.present());
    }

    // ---------------- Errores ----------------
    {
        TagData t;
        AudioInfo info;
        std::wstring err;
        CHECK(!readFile(P(work / "no-existe.mp3"), t, info, err));
        CHECK(!err.empty());
        CHECK(isSupportedExtension(L".MP3") && isSupportedExtension(L".flac") &&
              !isSupportedExtension(L".wav"));
    }

    std::printf("\n%d comprobaciones correctas, %d fallos\n", g_pass, g_fail);
    return g_fail == 0 ? 0 : 1;
}
