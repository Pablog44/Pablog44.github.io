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

La carpeta ocupa aproximadamente 37 MB. La descarga al comenzar la visita es de 24 MB y cada grabado se descarga al abrir su ficha.

Los 4.312.124 triángulos, las posiciones, las normales, los colores y los índices de la geometría se recuperan sin pérdidas mediante Zstandard y transformaciones reversibles. Se ha comprobado el resultado en el navegador mediante SHA-256. Los 43 grabados del catálogo conservan sus JPEG originales. La iluminación, las sombras, las miniaturas y los controles WebXR tienen los mismos datos que la versión local.

Los archivos de licencia del motor Three.js y del decodificador Zstandard se incluyen en esta carpeta.

## Revisión del ajuar y de las superficies

Niké sostiene una corona de victoria de hojas doradas ajustada a su mano. Las cornisas del friso se encuentran mediante un inglete y se ha separado el artesonado de la moldura. Las intersecciones de las esculturas de barras se han reconstruido como superficies continuas. Se han revisado las 164 obras con una prueba de solapes coplanares.

El tesoro contiene arcas de cedro paneladas, con bisagras, asas, clavos y motivos de bronce. Los vasos tienen cavidad, labios y pies modelados, asas curvas y decoración geométrica. Son interpretaciones del ajuar clásico, inspiradas entre otras referencias en la [Cratera ática de volutas del Metropolitan Museum, hacia 430 a. C.](https://www.metmuseum.org/art/collection/search/251486).
