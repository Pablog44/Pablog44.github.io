# Polyhedra RGB — Visor 3D Interactivo (Listo para GitHub Pages)

Web 100 % estática en **Three.js procedural** (`0` archivos `.glb`, **`~175 KB`** comprimidos totales), totalmente responsive para **móvil, tablet y ordenador**, con:

- **4 lámparas poliédricas RGB** (`141` bombillitas individuales):
  1. **Arquímedes — Icosaedro Estrellado** (31 LEDs)
  2. **Wenzel Jamnitzer — Icosaedro 1568** (19 LEDs)
  3. **Gran Rombicosidodecaedro** (61 LEDs)
  4. **Compuesto de 5 Octaedros** (piel exterior única hueca de 120 cristalitos pequeños · 30 LEDs)
- **Animación de desmontaje en 5 fases sin pegamento** (0 colisiones): bayoneta `-30°` + pines Pogo, apertura de 2 mitades con pines guía e imanes N52, araña LED interior extraíble por arriba y cristalitos en abanico.
- **5 planos CAD vectoriales acotados en mm** + esquema eléctrico **ESP32-C3 / TP4056 / Li-Ion 16340** + exportador **FastLED C++**.

## Cómo subirlo a `github.io` en 2 minutos

### Opción A — Subida directa desde la web de GitHub (sin consola)
1. Crea un repositorio nuevo en GitHub (por ejemplo `polyhedra-rgb`, o `<tu-usuario>.github.io` si quieres la raíz principal).
2. Arrastra **todo el contenido de esta carpeta `github_pages/`** (`index.html`, carpeta `assets/`, `.nojekyll` y `404.html`) usando **Add file → Upload files** y guarda el commit.
3. Ve a **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` · carpeta `/ (root)` → **Save**.
4. En ~1 minuto tu web estará online en `https://<tu-usuario>.github.io/polyhedra-rgb/` (o `https://<tu-usuario>.github.io/`).

### Opción B — Con Git desde terminal
```bash
cd github_pages
git init
git add .
git commit -m "Deploy Polyhedra RGB 3D viewer"
git branch -M main
git remote add origin https://github.com/<TU-USUARIO>/<TU-REPO>.git
git push -u origin main
```

### Opción C — Subir el código fuente (`web_viewer/`) con despliegue automático
La carpeta `web_viewer/` incluye `.github/workflows/deploy-pages.yml`: al subir `web_viewer/` a `main` y activar **Settings → Pages → Source: GitHub Actions**, GitHub compila y publica automáticamente cada cambio.
