# AudioMeta

Editor de escritorio para Windows (C++ / Win32) que cambia las etiquetas de archivos **MP3** y **FLAC** y les añade **carátulas**.

## Instalar

Ejecuta `AudioMeta-Setup-1.0.0.exe` y sigue el asistente. Puedes elegir:

- Acceso directo en el menú Inicio
- Acceso directo en el escritorio
- Opción **«Editar etiquetas con AudioMeta»** en el menú del botón derecho del Explorador (para archivos MP3/FLAC y carpetas)

Se desinstala desde *Configuración → Aplicaciones* o con `Desinstalar AudioMeta.exe` en la carpeta de instalación.

Como el instalador no está firmado digitalmente, Windows puede mostrar «Editor desconocido» o el aviso de SmartScreen: pulsa *Más información → Ejecutar de todas formas*.

## Uso

1. Arrastra canciones o carpetas a la ventana (o usa **Añadir archivos** / **Añadir carpeta**).
2. Selecciona una o varias filas. Con varias seleccionadas, lo que escribas en un campo se aplica a todas; los campos que tienen valores distintos muestran *(varios valores)* y no se tocan si no los editas.
3. Carátula: haz clic en el recuadro, arrastra una imagen encima, o usa **Pegar imagen** (desde el navegador: clic derecho en la imagen → *Copiar imagen*). Admite JPG, PNG, WebP, BMP, GIF y TIFF; lo que no sea JPG/PNG se convierte a JPG.
4. Los archivos con cambios se ven en azul con «●». Nada se escribe en disco hasta que pulsas **Guardar cambios** (Ctrl+S). **Descartar cambios** devuelve la selección a como está en disco.

Campos: Título, Artista, Álbum, Artista del álbum, Año, Pista (`3` o `3/12`), Disco (`1` o `1/2`), Género, Compositor y Comentario.

Atajos: Ctrl+O añadir archivos · Ctrl+Mayús+O añadir carpeta · Ctrl+S guardar · Ctrl+A seleccionar todo · Supr quitar de la lista · Ctrl+Mayús+V pegar carátula.

Opciones (menú *Opciones*):
- *Reducir carátulas grandes*: las imágenes de más de 1000 px se reducen y se guardan en JPG.
- *Guardar MP3 como ID3v2.4*: por defecto se usa ID3v2.3, que es el que mejor leen Windows, coches y reproductores antiguos.

Lo que AudioMeta no toca: el audio (se modifica solo la cabecera de etiquetas), ni el resto de campos que ya tuviera el archivo (letras, ReplayGain, campos personalizados…).

## Estructura del código

| Ruta | Contenido |
|---|---|
| `src/tagcore.*` | Lectura/escritura de etiquetas y carátulas con TagLib (independiente de Windows) |
| `src/main.cpp` | Interfaz Win32: lista, editor, carátula, arrastrar y soltar, portapapeles, WIC |
| `src/app.rc`, `src/app.manifest` | Icono, versión, estilos visuales y DPI |
| `installer/AudioMeta.nsi` | Instalador NSIS (Modern UI 2, en español) |
| `tests/test_tagcore.cpp` | Pruebas del núcleo con archivos MP3/FLAC reales |
| `tools/make_art.py` | Genera el icono y las imágenes del instalador |

## Compilar

Desde Linux o desde **WSL (Ubuntu)** en Windows:

```bash
./build.sh
```

El script instala MinGW-w64, NSIS y CMake si faltan, compila TagLib 2.1.1 de forma estática, genera `build-win/AudioMeta.exe` (sin DLL externas) y el instalador en `dist/`.

## Licencias

AudioMeta usa [TagLib](https://taglib.org) (LGPL 2.1 / MPL 1.1). Ver `LICENCIAS.txt`.
