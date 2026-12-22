# Jamnitzer en el Partenón

Visita del templo y de la exposición de 164 figuras en pantalla y realidad virtual.

## Publicar en GitHub Pages

1. Sube todo el contenido de esta carpeta a la raíz del repositorio de GitHub, incluyendo `.nojekyll`, `datos` y `laminas`.
2. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama `main` y la carpeta `/(root)`.
3. Abre la URL HTTPS que indique GitHub Pages. También funciona en una subcarpeta de una web existente gracias a las rutas relativas.

La carpeta es autónoma y solo contiene archivos estáticos. No requiere instalar Python, Blender ni Node.js en el servidor.

## Controles

- **W A S D** y flechas o ratón para caminar y mirar.
- **V** activa el vuelo. **Espacio** o **E** para subir, **Q** para bajar y **Mayús** para correr o acelerar en vuelo.
- **N** para alternar día y noche.
- **C** para abrir el catálogo. Elige una escultura y pulsa **Miniatura**.
- **M** o el pulsador de colores para cambiar el material de la copia.
- **Entrar en VR** desde un navegador compatible con WebXR por HTTPS. Con los mandos, usa el agarre lateral para coger la miniatura y el gatillo para cambiar su material mientras la sostienes.

## Gafas conectadas al ordenador

Con las Meta Quest conectadas por Link, el ordenador dibuja la visita y las gafas solo la muestran.

1. Conecta las gafas con Link, por cable o por wifi.
2. En la app Meta Horizon Link del ordenador, activa Meta como runtime de OpenXR.
3. Abre la página en Chrome o Edge **del ordenador** y pulsa **Entrar en VR**.

El botón **Gráficos** guarda el nivel y la resolución para las siguientes visitas.

| Nivel | Sombras del sol | Piedra | Estanque en las gafas | Resolución en las gafas |
|---|---|---|---|---|
| Medio | 4096 × 4096 | lisa | reflejo fijo | 100 % |
| Alto | 8192 × 4096 | con relieve | reflejo fijo, más nítido | 120 % |
| Ultra | 8192 × 4096 | con relieve | reflejo real de cada ojo | 140 % |

El 100 % es la resolución elegida en la app Meta Horizon Link, en **Dispositivos → Preferencias de gráficos**. Chrome en Windows no permite pedir más desde una página, así que la visita se dibuja en un lienzo mayor y se reduce al tamaño del visor. Si la gráfica no llega, la resolución baja sola y vuelve a subir después. Esa opción se puede quitar en el panel.

Al salir de VR, el panel **Gráficos** muestra las imágenes por segundo y la resolución de la última visita.

En el navegador de las propias gafas y en el móvil los gráficos son los de siempre y el botón **Gráficos** no aparece.

## Carga por tramos

La pantalla de carga se mantiene hasta que todo está listo para dibujar. Los materiales se compilan en paralelo, la geometría sube a la gráfica en bloques de unos 7 MB y las sombras y el reflejo del estanque se calculan de uno en uno. Entre tramo y tramo la página cede el turno, para que Link siga recibiendo imágenes. Si la gráfica se reinicia, la visita se vuelve a preparar sola.

## Peso de la versión web

La carpeta ocupa aproximadamente 40,7 MB. La descarga al comenzar la visita es de unos 27,5 MB y cada grabado se descarga al abrir su ficha.

Los 4.701.149 triángulos de las mallas compartidas, las posiciones, las normales, los colores y los índices de la geometría se recuperan sin pérdidas mediante Zstandard y transformaciones reversibles. Se ha comprobado el resultado en el navegador mediante SHA-256. Los 43 grabados del catálogo conservan sus JPEG originales. La iluminación, las sombras, las miniaturas y los controles WebXR tienen los mismos datos que la versión local.

Los archivos de licencia del motor Three.js y del decodificador Zstandard se incluyen en esta carpeta.

## Vuelo y carrera en la visita

Pulsa **Volar**, **V** o dos veces **Espacio**. Usa **W A S D** para desplazarte, **Espacio** o **E** para subir y **Q** para bajar. Mantén **Mayús** para acelerar. La carrera en pantalla alcanza 11,6 m/s y el vuelo rápido llega a 22 m/s. Despega al aire libre para elevarte sobre el tejado. Al pulsar **Aterrizar** o **V** vuelves a un punto transitable. Las paradas te devuelven al recorrido a pie.

En móvil, mantén **Correr** junto a las flechas y usa **+** y **−** en vuelo. En WebXR con mandos compatibles, pulsa la palanca derecha para alternar el vuelo y muévela hacia delante o atrás para cambiar la altura. Mantén pulsada la izquierda para acelerar.

## Escultura y paisaje

Los relieves de los quince personajes del escudo siguen el perfil curvo del bronce. Las diecinueve figuras del pedestal conservan su propio volumen frente al fondo. Las ofrendas combinan vasos torneados de bronce, ánforas y cráteras con volutas, corredores y palmetas. La vegetación combina olivos, pinos piñoneros, cipreses y matorral. El relieve, las casas y la costa del fondo se han compuesto para la vista panorámica. Las distancias están comprimidas y el paisaje no representa un plano arqueológico.

## Proporciones

Las dimensiones del estilóbato y la altura del orden dórico se aproximan a la relación 4 a 9. Se mantienen los valores publicados en el [apéndice de medidas de Lehman y Weinman](https://www.degruyterbrill.com/document/doi/10.1515/9781438468433-012/html). No hay base documental para ajustar el templo entero al número áureo, como explica [Chris Budd en Gresham College](https://www.gresham.ac.uk/sites/default/files/2020-02-11_Budd_MathmaticalMyths-T.pdf#page=13).

## Revisión del ajuar y de las superficies

Niké sostiene una corona de victoria de hojas doradas ajustada a su mano. Las cornisas del friso se encuentran mediante un inglete y se ha separado el artesonado de la moldura. Las intersecciones de las esculturas de barras se han reconstruido como superficies continuas. Se han revisado las 164 obras con una prueba de solapes coplanares.

El tesoro contiene arcas de cedro paneladas, con bisagras, asas, clavos y motivos de bronce. Los vasos tienen cavidad, labios y pies modelados, asas curvas y decoración geométrica. Son interpretaciones del ajuar clásico, inspiradas entre otras referencias en la [Cratera ática de volutas del Metropolitan Museum, hacia 430 a. C.](https://www.metmuseum.org/art/collection/search/251486).
