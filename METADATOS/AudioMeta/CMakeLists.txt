cmake_minimum_required(VERSION 3.16)
project(AudioMeta VERSION 1.0.0 LANGUAGES CXX RC)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# TagLib 2.x (estática o dinámica). Con MSYS2: pacman -S mingw-w64-ucrt-x86_64-taglib
# Con vcpkg: vcpkg install taglib:x64-windows-static
find_package(TagLib 2 CONFIG REQUIRED)

add_executable(AudioMeta WIN32
    src/main.cpp
    src/tagcore.cpp
    src/app.rc
)
target_compile_definitions(AudioMeta PRIVATE UNICODE _UNICODE _WIN32_WINNT=0x0A00 WINVER=0x0A00)
target_link_libraries(AudioMeta PRIVATE TagLib::tag
    comctl32 shlwapi uxtheme ole32 oleaut32 shell32 windowscodecs uuid advapi32 user32 gdi32)

if(MINGW)
    target_link_options(AudioMeta PRIVATE -municode -static -static-libgcc -static-libstdc++ -s)
    target_compile_options(AudioMeta PRIVATE -O2 -Wall -Wno-unknown-pragmas)
elseif(MSVC)
    set_property(TARGET AudioMeta PROPERTY MSVC_RUNTIME_LIBRARY "MultiThreaded")
    target_compile_options(AudioMeta PRIVATE /utf-8 /W3)
    target_link_options(AudioMeta PRIVATE /MANIFEST:NO)
endif()
