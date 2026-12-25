# Dron Cámara DIY Impreso 3D · Visor CAD + Vídeo Montaje + Exportador STL

Aplicación web **100 % estática, responsiva y sin dependencias externas** (un único `index.html` con Three.js *tree-shaken*, ~150 KB comprimido en Brotli / ~180 KB en Gzip por GitHub Pages). Funciona en móvil, tablet y escritorio y también en local con doble clic sin servidor.

## Qué incluye
- **2 arquitecturas reales verificadas por datasheet y volumen STL:**
  - **NanoCam-117 (Wi-Fi ~23 €):** ESP32-CAM OV2640 (`27,0 × 40,5 mm`, 8,8 g) + GY-521 MPU-6050 + 4× 8520 + 1S 550 mAh LiPo (`58 × 18 × 7,5 mm`) · `16,01 cm³` impresos (**18,4 g PETG / 15,5 g ASA**, AUW **72,1 g**, TWR **1,83:1**).
  - **MicroFPV-78 (Brushless FPV ~78 € BNF):** AIO F411 1S 5A ELRS + 4× 0802 19000KV + Caddx Ant Lite + OVX300 + 1S 450 mAh LiHV (`61 × 15,5 × 6,7 mm`) · `11,96 cm³` impresos (**13,5 g PETG / 11,4 g ASA**, AUW **46,1 g**, TWR **3,51:1**).
- **62 taladros FDM reales** cortados en las mallas `.STL` (insertos M2 `Ø3,20 mm`, paso M2 `Ø2,35 mm`, insertos M1.6 `Ø2,50 mm`, paso M1.6 `Ø1,95 mm`, patrón 0802 `3× Ø1,70 mm` en `Ø6,60 mm`), verificados con 0 obstrucciones y sin herrajes mezclados en la exportación.
- **Exportador binario `.STL` nativo 1:1 en mm** (pieza individual o placa completa apoyada en `Z = 0`).
- **Vídeo interactivo de montaje 3D paso a paso** con subtítulos, narración en español y grabación `.WEBM` / `.MP4`.
- **Esquema eléctrico SVG**, vista explosionada, rayos-X, simulación de vuelo y calculadora en vivo por densidad de filamento.

## Publicar en GitHub Pages (`github.io`) en 1 minuto

### Opción A · Directamente desde la web de GitHub (sin terminal)
1. Crea un repositorio público en GitHub (por ejemplo `dron-camara-diy` o `<tu-usuario>.github.io`).
2. Sube los archivos `index.html` y `.nojekyll` (y opcionalmente `README.md` y la carpeta `src/`).
3. Ve a **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · carpeta `/ (root)` → **Save**.
4. En ~30 segundos estará online en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.

### Opción B · Desde terminal con Git
```bash
cd e:\antigravity\dron_diy
git init -b main
git add index.html .nojekyll .gitignore README.md build.mjs src/
git commit -m "Publicar visor CAD 3D Dron Camara DIY"
git remote add origin https://github.com/<TU-USUARIO>/<TU-REPO>.git
git push -u origin main
```
Después activa **Settings → Pages → Branch: `main` / `(root)`**.

## Recompilar tras editar `src/`
```bash
node build.mjs
```
Genera de nuevo el archivo único optimizado `index.html` (JS + CSS + HTML minificados).
