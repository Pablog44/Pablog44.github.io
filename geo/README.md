# Jamnitzer en el Partenón

Visita del templo y de la exposición de 164 figuras en pantalla y realidad virtual.

## Publicar en GitHub Pages

1. Sube todo el contenido de esta carpeta a la raíz del repositorio de GitHub, incluyendo `.nojekyll`, `datos` y `laminas`.
2. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama `main` y la carpeta `/(root)`.
3. Abre la URL HTTPS que indique GitHub Pages. También funciona en una subcarpeta de una web existente gracias a las rutas relativas.

La carpeta es autónoma y solo contiene archivos estáticos. No requiere instalar Python, Blender ni Node.js en el servidor.

## Controles

- **W A S D** y flechas o ratón para caminar y mirar.
- **N** para alternar día y noche.
- **C** para abrir el catálogo. Elige una escultura y pulsa **Miniatura**.
- **M** o el pulsador de colores para cambiar el material de la copia.
- **Entrar en VR** desde un navegador compatible con WebXR por HTTPS. Con los mandos, usa el agarre lateral para coger la miniatura y el gatillo para cambiar su material mientras la sostienes.

## Peso de la versión web

La carpeta ocupa aproximadamente 36 MB. La descarga al comenzar la visita es de 23 MB y cada grabado se descarga al abrir su ficha.

Los 4.056.469 triángulos, las posiciones, las normales, los colores y los índices de la geometría se recuperan sin pérdidas mediante Zstandard y transformaciones reversibles. Se ha comprobado el resultado en el navegador mediante SHA-256. Los 43 grabados del catálogo conservan sus JPEG originales. La iluminación, las sombras, las miniaturas y los controles WebXR tienen los mismos datos que la versión local.

Los archivos de licencia del motor Three.js y del decodificador Zstandard se incluyen en esta carpeta.
