// AudioMeta - núcleo de lectura/escritura de etiquetas (MP3 y FLAC) basado en TagLib.
// Este módulo no depende de Windows, así que puede probarse en cualquier sistema.
#pragma once

#include <array>
#include <cstdint>
#include <memory>
#include <string>
#include <vector>

namespace am {

enum Field {
    F_TITLE,
    F_ARTIST,
    F_ALBUM,
    F_ALBUMARTIST,
    F_YEAR,
    F_TRACK,
    F_DISC,
    F_GENRE,
    F_COMPOSER,
    F_COMMENT,
    F_COUNT
};

using Bytes = std::vector<unsigned char>;

struct Cover {
    std::shared_ptr<const Bytes> data;  // puede ser nulo si aún no se ha cargado
    std::wstring mime;                  // "image/jpeg", "image/png", ...
    uint64_t hash = 0;                  // huella del contenido, para comparar carátulas
    size_t size = 0;                    // tamaño en bytes (0 = sin carátula)
    int width = 0;
    int height = 0;
    bool present() const { return size > 0; }
};

struct AudioInfo {
    std::wstring format;  // "MP3" o "FLAC"
    int lengthSec = 0;
    int bitrate = 0;      // kbps
    int sampleRate = 0;   // Hz
    int channels = 0;
    int bitsPerSample = 0;
};

struct TagData {
    std::array<std::wstring, F_COUNT> fields;
    Cover cover;
};

#ifdef _WIN32
using PathStr = std::wstring;
#else
using PathStr = std::string;
#endif

struct WriteOptions {
    bool id3v24 = false;  // por defecto ID3v2.3 (el más compatible con Windows y coches)
};

// Inicialización global (codificación de texto por defecto, etc.). Llamar una vez.
void init();

// Lee etiquetas, carátula y datos técnicos. Si loadCoverData es false solo se guardan
// la huella, el tipo y el tamaño de la carátula (ahorra memoria con muchas canciones).
bool readFile(const PathStr &path, TagData &out, AudioInfo &info, std::wstring &err,
              bool loadCoverData = false);

// Carga los bytes de la carátula principal de un archivo.
bool readCover(const PathStr &path, Cover &out);

// Escribe en disco solo los campos que cambian entre 'original' y 'updated'.
// Si coverChanged es true se sustituye (o elimina) la carátula.
bool writeFile(const PathStr &path, const TagData &original, const TagData &updated,
               bool coverChanged, const WriteOptions &opt, std::wstring &err);

// Utilidades
uint64_t hashBytes(const unsigned char *p, size_t n);
std::wstring detectImageMime(const unsigned char *p, size_t n);  // "" si no es JPEG/PNG/...
bool imageDimensions(const unsigned char *p, size_t n, int &w, int &h);  // JPEG y PNG
Cover makeCover(Bytes bytes);  // crea una carátula a partir de bytes de imagen
const std::vector<std::wstring> &genreList();
bool isSupportedExtension(const std::wstring &ext);  // ".mp3" / ".flac"

}  // namespace am
