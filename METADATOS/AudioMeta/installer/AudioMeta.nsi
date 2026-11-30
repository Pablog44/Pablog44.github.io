; =============================================================================
;  Instalador de AudioMeta (NSIS 3 + Modern UI 2)
;  Compilar:  makensis installer/AudioMeta.nsi
; =============================================================================
Target amd64-unicode   ; instalador de 64 bits, igual que la app
ManifestDPIAware true
SetCompressor /SOLID lzma

!define APPNAME     "AudioMeta"
!define APPVERSION  "1.0.0"
!define PUBLISHER   "AudioMeta"
!define EXENAME     "AudioMeta.exe"
!define UNINSTNAME  "Desinstalar AudioMeta.exe"
!define UNINSTKEY   "Software\Microsoft\Windows\CurrentVersion\Uninstall\AudioMeta"
!define APPKEY      "Software\AudioMeta"
!define WNDCLASS    "AudioMetaMainWnd"

Name "${APPNAME}"
Caption "Instalación de ${APPNAME} ${APPVERSION}"
OutFile "..\dist\AudioMeta-Setup-${APPVERSION}.exe"
InstallDir "$PROGRAMFILES64\${APPNAME}"
InstallDirRegKey HKLM "${APPKEY}" "InstallDir"
RequestExecutionLevel admin
BrandingText "${APPNAME} ${APPVERSION}"
ShowInstDetails hide
ShowUninstDetails hide

VIProductVersion "${APPVERSION}.0"
VIAddVersionKey /LANG=1034 "ProductName" "${APPNAME}"
VIAddVersionKey /LANG=1034 "ProductVersion" "${APPVERSION}"
VIAddVersionKey /LANG=1034 "FileVersion" "${APPVERSION}"
VIAddVersionKey /LANG=1034 "FileDescription" "Instalador de ${APPNAME} - editor de etiquetas MP3 y FLAC"
VIAddVersionKey /LANG=1034 "CompanyName" "${PUBLISHER}"
VIAddVersionKey /LANG=1034 "LegalCopyright" "${PUBLISHER}"

!include "MUI2.nsh"
!include "x64.nsh"
!include "FileFunc.nsh"
!include "LogicLib.nsh"

; ---- Aspecto -----------------------------------------------------------------
!define MUI_ICON   "..\res\AudioMeta.ico"
!define MUI_UNICON "..\res\AudioMeta.ico"
!define MUI_WELCOMEFINISHPAGE_BITMAP   "wizard.bmp"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "wizard.bmp"
!define MUI_HEADERIMAGE
!define MUI_HEADERIMAGE_RIGHT
!define MUI_HEADERIMAGE_BITMAP   "header.bmp"
!define MUI_HEADERIMAGE_UNBITMAP "header.bmp"
!define MUI_ABORTWARNING
!define MUI_ABORTWARNING_TEXT "¿Seguro que quieres cancelar la instalación de AudioMeta?"
!define MUI_COMPONENTSPAGE_SMALLDESC

; ---- Páginas del instalador ----------------------------------------------------
!define MUI_WELCOMEPAGE_TITLE "Bienvenido a AudioMeta"
!define MUI_WELCOMEPAGE_TEXT "AudioMeta te permite cambiar el título, artista, álbum, año, número de pista, género y demás datos de tus canciones MP3 y FLAC, y añadirles carátulas.$\r$\n$\r$\nPuedes editar muchas canciones a la vez: por ejemplo, poner la misma carátula y el mismo álbum a todo un disco en un par de clics.$\r$\n$\r$\nPulsa Siguiente para continuar."
!insertmacro MUI_PAGE_WELCOME

!define MUI_COMPONENTSPAGE_TEXT_TOP "Elige qué quieres instalar. Puedes dejarlo todo como está."
!insertmacro MUI_PAGE_COMPONENTS

!define MUI_DIRECTORYPAGE_TEXT_TOP "AudioMeta se instalará en la siguiente carpeta. Para usar otra, pulsa Examinar."
!insertmacro MUI_PAGE_DIRECTORY

!insertmacro MUI_PAGE_INSTFILES

!define MUI_FINISHPAGE_TITLE "¡AudioMeta está listo!"
!define MUI_FINISHPAGE_TEXT "La instalación ha terminado correctamente.$\r$\n$\r$\nConsejo: arrastra tus canciones o carpetas a la ventana de AudioMeta, o haz clic derecho sobre ellas en el Explorador y elige «Editar etiquetas con AudioMeta»."
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_TEXT "Abrir AudioMeta ahora"
!define MUI_FINISHPAGE_RUN_FUNCTION LaunchApp
!define MUI_FINISHPAGE_NOREBOOTSUPPORT
!insertmacro MUI_PAGE_FINISH

; ---- Páginas del desinstalador -------------------------------------------------
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "Spanish"

; ---- Utilidades ------------------------------------------------------------------
!macro CLOSE_RUNNING_APP
  ${Do}
    FindWindow $0 "${WNDCLASS}"
    ${If} $0 == 0
      ${Break}
    ${EndIf}
    ${If} ${Cmd} `MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "AudioMeta está abierto.$\r$\n$\r$\nCiérralo (guardando antes tus cambios) y pulsa Reintentar." /SD IDCANCEL IDCANCEL`
      Abort
    ${EndIf}
  ${Loop}
!macroend

Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "AudioMeta necesita Windows de 64 bits."
    Abort
  ${EndIf}
  SetRegView 64
FunctionEnd

Function un.onInit
  SetRegView 64
FunctionEnd

; Abre la app sin permisos de administrador (si no, no se podrían arrastrar archivos
; desde el Explorador a la ventana).
Function LaunchApp
  Exec '"$WINDIR\explorer.exe" "$INSTDIR\${EXENAME}"'
FunctionEnd

; ---- Secciones -------------------------------------------------------------------
Section "AudioMeta (programa)" SecMain
  SectionIn RO
  !insertmacro CLOSE_RUNNING_APP
  SetOutPath "$INSTDIR"
  File "..\build-win\${EXENAME}"
  File "..\LICENCIAS.txt"
  WriteUninstaller "$INSTDIR\${UNINSTNAME}"

  WriteRegStr HKLM "${APPKEY}" "InstallDir" "$INSTDIR"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\App Paths\${EXENAME}" "" "$INSTDIR\${EXENAME}"

  ; Entrada en "Aplicaciones instaladas" de Windows
  WriteRegStr   HKLM "${UNINSTKEY}" "DisplayName"          "${APPNAME}"
  WriteRegStr   HKLM "${UNINSTKEY}" "DisplayVersion"       "${APPVERSION}"
  WriteRegStr   HKLM "${UNINSTKEY}" "Publisher"            "${PUBLISHER}"
  WriteRegStr   HKLM "${UNINSTKEY}" "DisplayIcon"          "$INSTDIR\${EXENAME},0"
  WriteRegStr   HKLM "${UNINSTKEY}" "InstallLocation"      "$INSTDIR"
  WriteRegStr   HKLM "${UNINSTKEY}" "UninstallString"      '"$INSTDIR\${UNINSTNAME}"'
  WriteRegStr   HKLM "${UNINSTKEY}" "QuietUninstallString" '"$INSTDIR\${UNINSTNAME}" /S'
  WriteRegDWORD HKLM "${UNINSTKEY}" "NoModify" 1
  WriteRegDWORD HKLM "${UNINSTKEY}" "NoRepair" 1
  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  IntFmt $0 "0x%08X" $0
  WriteRegDWORD HKLM "${UNINSTKEY}" "EstimatedSize" "$0"
SectionEnd

Section "Acceso directo en el menú Inicio" SecStartMenu
  SetShellVarContext all
  CreateShortcut "$SMPROGRAMS\${APPNAME}.lnk" "$INSTDIR\${EXENAME}" "" "$INSTDIR\${EXENAME}" 0 SW_SHOWNORMAL "" "Editor de etiquetas y carátulas MP3 y FLAC"
SectionEnd

Section "Acceso directo en el escritorio" SecDesktop
  SetShellVarContext all
  CreateShortcut "$DESKTOP\${APPNAME}.lnk" "$INSTDIR\${EXENAME}" "" "$INSTDIR\${EXENAME}" 0 SW_SHOWNORMAL "" "Editor de etiquetas y carátulas MP3 y FLAC"
SectionEnd

Section "Opción en el menú del botón derecho" SecContext
  ; Archivos MP3 y FLAC
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.mp3\shell\AudioMeta" "" "Editar etiquetas con AudioMeta"
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.mp3\shell\AudioMeta" "Icon" '"$INSTDIR\${EXENAME}",0'
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.mp3\shell\AudioMeta" "MultiSelectModel" "Player"
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.mp3\shell\AudioMeta\command" "" '"$INSTDIR\${EXENAME}" "%1"'
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.flac\shell\AudioMeta" "" "Editar etiquetas con AudioMeta"
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.flac\shell\AudioMeta" "Icon" '"$INSTDIR\${EXENAME}",0'
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.flac\shell\AudioMeta" "MultiSelectModel" "Player"
  WriteRegStr HKLM "Software\Classes\SystemFileAssociations\.flac\shell\AudioMeta\command" "" '"$INSTDIR\${EXENAME}" "%1"'
  ; Carpetas (sobre la carpeta y en el fondo de una carpeta abierta)
  WriteRegStr HKLM "Software\Classes\Directory\shell\AudioMeta" "" "Abrir en AudioMeta"
  WriteRegStr HKLM "Software\Classes\Directory\shell\AudioMeta" "Icon" '"$INSTDIR\${EXENAME}",0'
  WriteRegStr HKLM "Software\Classes\Directory\shell\AudioMeta\command" "" '"$INSTDIR\${EXENAME}" "%1"'
  WriteRegStr HKLM "Software\Classes\Directory\Background\shell\AudioMeta" "" "Abrir esta carpeta en AudioMeta"
  WriteRegStr HKLM "Software\Classes\Directory\Background\shell\AudioMeta" "Icon" '"$INSTDIR\${EXENAME}",0'
  WriteRegStr HKLM "Software\Classes\Directory\Background\shell\AudioMeta\command" "" '"$INSTDIR\${EXENAME}" "%V"'
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
SectionEnd

!insertmacro MUI_FUNCTION_DESCRIPTION_BEGIN
  !insertmacro MUI_DESCRIPTION_TEXT ${SecMain}      "El programa AudioMeta (necesario)."
  !insertmacro MUI_DESCRIPTION_TEXT ${SecStartMenu} "Añade AudioMeta al menú Inicio."
  !insertmacro MUI_DESCRIPTION_TEXT ${SecDesktop}   "Crea un icono de AudioMeta en el escritorio."
  !insertmacro MUI_DESCRIPTION_TEXT ${SecContext}   "Añade «Editar etiquetas con AudioMeta» al hacer clic derecho en archivos MP3/FLAC y carpetas."
!insertmacro MUI_FUNCTION_DESCRIPTION_END

; ---- Desinstalación ----------------------------------------------------------------
Section "Uninstall"
  !insertmacro CLOSE_RUNNING_APP
  Delete "$INSTDIR\${EXENAME}"
  Delete "$INSTDIR\LICENCIAS.txt"
  Delete "$INSTDIR\${UNINSTNAME}"
  RMDir "$INSTDIR"

  SetShellVarContext all
  Delete "$SMPROGRAMS\${APPNAME}.lnk"
  Delete "$DESKTOP\${APPNAME}.lnk"

  DeleteRegKey HKLM "Software\Classes\SystemFileAssociations\.mp3\shell\AudioMeta"
  DeleteRegKey HKLM "Software\Classes\SystemFileAssociations\.flac\shell\AudioMeta"
  DeleteRegKey HKLM "Software\Classes\Directory\shell\AudioMeta"
  DeleteRegKey HKLM "Software\Classes\Directory\Background\shell\AudioMeta"
  DeleteRegKey HKLM "Software\Microsoft\Windows\CurrentVersion\App Paths\${EXENAME}"
  DeleteRegKey HKLM "${UNINSTKEY}"
  DeleteRegKey HKLM "${APPKEY}"
  DeleteRegKey HKCU "${APPKEY}"
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
SectionEnd
