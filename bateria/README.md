# Batería virtual

Batería en three.js para gafas (mandos o manos), móvil y ordenador. No necesita compilar: súbela tal cual a GitHub Pages.
Para probarla en tu ordenador hace falta un servidor local (`npx serve` o Live Server), porque el navegador no deja cargar módulos desde `file://`.

## Controles

**Gafas con mandos** · gatillo derecho o A: bombo · X: segundo bombo · gatillo izquierdo: abre el charles (según lo que aprietes) · botón lateral: deja botar la baqueta (redoble) o apaga un plato si lo agarras · B/Y: menú · palanca izquierda: moverte · palanca derecha: altura · pulsar la palanca: recolocar la batería.
**Gafas con las manos** · cierra la mano como si sujetaras una baqueta. El bombo se toca golpeándolo, con «Bombo automático con los crash» o con «Pies automáticos». El menú se abre dando con la baqueta en el botón MENÚ de tu izquierda.
**Teclado** · Espacio bombo, B segundo bombo, S y D caja, F aro, J y K charles, L charles abierto, H pie del charles, U I O P toms, Q W crash, E china, R ride, T campana. Mayúsculas = fuerte. En orquesta cambian: activa «Ver las teclas sobre las piezas».
**Ratón** · clic normal, clic derecho suave, arrastrar por el fondo gira la cámara.

## Archivos

- `js/main.js` escena, menús y controles · `js/kit.js` piezas y configuraciones · `js/fisica.js` golpe y rebote · `js/xr.js` gafas
- `js/audio.js` muestras, salas y acompañamiento · `js/salas.js` escenarios · `js/tex.js` texturas por código
- `js/escuela.js` y `js/partituras.js` escuela: para añadir un ritmo o una canción basta con escribir otra entrada en `partituras.js`
- `snd/*.bin` un paquete por instrumento, se descargan solo los del estilo elegido
