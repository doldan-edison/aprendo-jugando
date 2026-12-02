# Aprendo Jugando

Juego para chiquitos de 2 años en adelante: números, colores y letras con voz de mujer.

- **Conocer**: toca cada ficha y la voz la nombra (los números se cuentan uno por uno).
- **Buscar**: "¿Dónde está el tres?", con 2 a 4 opciones.
- **Globos**: revienta el globo que pide la voz.

La dificultad sube sola: cuando acierta todo lo abierto se abre el siguiente número, color o letra, y si acierta casi siempre aparecen más opciones. Cada ronda de 5 aciertos gana una figurita.

Panel de papás: mantener apretado el engranaje 1,5 s (nombre del bebé, voz, velocidad, progreso, salir).

Es una página web instalable (PWA): abrila en Chrome del celular → menú ⋮ → "Agregar a pantalla principal" / "Instalar app". Funciona sin internet una vez instalada.

## Compatibilidad

Pensada también para tablets viejas (por ejemplo Galaxy Tab E con Chrome actualizado): no usa CSS ni JavaScript de Chrome nuevo y los emojis se muestran con dibujos propios.

Los dibujos de emojis son de [Twemoji](https://github.com/jdecked/twemoji) (CC-BY 4.0), en la carpeta `emoji/`. Si se agrega un emoji nuevo al código, hay que bajar su SVG a esa carpeta y correr `node herramientas/version.js <N>` (sube la versión y rearma la lista del modo sin internet).

Las fotos de Animales, Transportes, Comidas y Cosas (`fotos/<tema>/<id sin acentos>.webp`, 360 px) se generaron con Google Flow (Nano Banana) con fondo blanco y estilo realista, porque a esta edad los chicos pasan mejor lo aprendido al objeto real con fotos que con dibujos (Ganea, Pickard y DeLoache, 2008). Si falta una foto se ve el emoji. Al agregar fotos, correr `node herramientas/version.js <N>` para sumarlas al modo sin internet.

## Voz grabada

La voz es grabada (Tania, es-PY, con [edge-tts](https://pypi.org/project/edge-tts/)): una grabación por oración en `voz/<n>.mp3` y `voz/indice.json` dice qué número es cada oración. Suena con WebAudio, así que anda aunque el equipo no tenga voz (la Galaxy Tab E no hablaba). Si una oración no está grabada, se usa la voz del equipo.

Al agregar o cambiar frases en `app.js`: sumarlas en `herramientas/voz/frases.js` (al final, para no correr los números), y correr
`node herramientas/voz/frases.js app.js frases.json` y `python herramientas/voz/grabar.py frases.json voz` (graba solo las que faltan; si cambia una frase ya grabada, borrar su mp3 y subir `CACHE_VOZ` en sw.js). Después `node herramientas/version.js <N>`.
