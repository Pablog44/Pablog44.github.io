# Esfera Pantalla LED 3D (Three.js)

Visor 3D interactivo **100% autocontenido** (sin servidor, sin `node_modules` ni archivos externos) listo para **GitHub Pages (`github.io`)** y para abrir directamente haciendo doble clic en `index.html`.

## Características
- **Diseño compacto:** Esfera de **Ø 110 mm** en **2 mitades encajables** con cierre bayoneta interno retraído (sin franja oscura en el ecuador).
- **1.299 micro-LEDs direccionables** en 30 anillos uniformes (huequitos Ø 3 mm) con framebuffer 128×64 para proyectar **imágenes subidas**, **texto libre 360°**, **dibujo directo 2D/3D** y 7 modos animados.
- **Ordenadorcito interior (`ESP32-S3`)** + **agujero eléctrico inferior (Ø 17 mm)** + **red eléctrica Flex-PCB completa** (30 anillos de Kapton `+5V`/`DATA`, 4 espinas meridianas, buses de cobre, puente Pogo-Pin y flujo animado de corriente/datos).
- **Animación de montaje y desmontaje en 6 fases** (`▶ Desmontar`, `◀ Montar`, `🔁 Demo Auto`, `⚡ Energía`).
- **Ligero y responsive:** ~560 KB totales (~140 KB comprimidos por GitHub Pages), geometría Flex-PCB combinada para bajas llamadas de dibujado, adaptación automática a móvil vertical/horizontal, tablet y escritorio.

## Cómo subirlo a GitHub Pages (`github.io`)

### Opción 1 — Subida rápida desde el navegador
1. Crea un repositorio público nuevo en GitHub (por ejemplo `esfera-led-3d`).
2. Pulsa **Add file → Upload files** y arrastra el contenido de esta carpeta (`index.html`, `.nojekyll`, `README.md`).
3. Haz clic en **Commit changes**.
4. Ve a **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` y carpeta `/ (root)` → **Save**.
5. En ~1 minuto tu esfera 3D estará online en `https://<tu-usuario>.github.io/esfera-led-3d/`.

### Opción 2 — Por consola Git
```bash
git init
git add .
git commit -m "Publicar Esfera Pantalla LED 3D"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/esfera-led-3d.git
git push -u origin main
```
Después activa **Settings → Pages → Branch: `main` / `(root)`**.
