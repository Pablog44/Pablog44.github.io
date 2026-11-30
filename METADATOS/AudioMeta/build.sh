#!/usr/bin/env bash
# Compila AudioMeta para Windows (64 bits) desde Linux o WSL (Ubuntu/Debian)
# y genera el instalador en dist/AudioMeta-Setup-<versión>.exe
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
DEPS="$ROOT/.deps"
TAGLIB_VERSION=v2.1.1

need() { command -v "$1" >/dev/null 2>&1; }
if ! need x86_64-w64-mingw32-g++-posix || ! need makensis || ! need cmake || ! need git; then
  echo ">> Instalando herramientas (MinGW-w64, NSIS, CMake, Git)..."
  sudo apt-get update
  sudo apt-get install -y g++-mingw-w64-x86-64-posix nsis cmake git
fi

if [ ! -f "$DEPS/win/lib/libtag.a" ]; then
  echo ">> Compilando TagLib $TAGLIB_VERSION (estática, Windows x64)..."
  mkdir -p "$DEPS"
  [ -d "$DEPS/taglib" ] || git clone --depth 1 --branch "$TAGLIB_VERSION" https://github.com/taglib/taglib.git "$DEPS/taglib"
  [ -d "$DEPS/utfcpp" ] || git clone --depth 1 https://github.com/nemtrif/utfcpp.git "$DEPS/utfcpp"
  cmake -S "$DEPS/taglib" -B "$DEPS/build-taglib" \
    -DCMAKE_TOOLCHAIN_FILE="$ROOT/cmake/mingw-w64.cmake" -DCMAKE_BUILD_TYPE=Release \
    -DBUILD_SHARED_LIBS=OFF -DWITH_ZLIB=OFF -DBUILD_TESTING=OFF -DBUILD_EXAMPLES=OFF -DBUILD_BINDINGS=OFF \
    -Dutf8cpp_INCLUDE_DIR="$DEPS/utfcpp/source" -DCMAKE_CXX_FLAGS="-I$DEPS/utfcpp/source" \
    -DCMAKE_INSTALL_PREFIX="$DEPS/win"
  cmake --build "$DEPS/build-taglib" -j"$(nproc)"
  cmake --install "$DEPS/build-taglib"
fi

echo ">> Compilando AudioMeta.exe..."
cmake -S "$ROOT" -B "$ROOT/build-win" -DCMAKE_TOOLCHAIN_FILE="$ROOT/cmake/mingw-w64.cmake" \
  -DCMAKE_BUILD_TYPE=Release -DCMAKE_PREFIX_PATH="$DEPS/win"
cmake --build "$ROOT/build-win" -j"$(nproc)"

echo ">> Creando el instalador..."
mkdir -p "$ROOT/dist"
makensis -V2 "$ROOT/installer/AudioMeta.nsi"
ls -la "$ROOT/dist"
