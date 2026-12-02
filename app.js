'use strict';
/* Aprendo Jugando — números, colores y letras con voz, para chiquitos. */
const VERSION = '11';
const $ = (s, r = document) => r.querySelector(s);
const azar = a => a[Math.floor(Math.random() * a.length)];
const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const espera = ms => new Promise(r => setTimeout(r, ms));
const may = s => s.charAt(0).toUpperCase() + s.slice(1);
const suma = a => a.reduce((x, y) => x + y, 0);
const RONDA = 5;

const NUMS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];
const PALETA = ['#ff595e', '#ff924c', '#e0a100', '#5aa51f', '#2a9d8f', '#1982c4', '#4361ee', '#7b2cbf', '#c9184a', '#f72585'];
const OBJ_CONTAR = ['🍎', '⭐', '🎈', '🐤', '🍓', '🌸', '🚗', '🐟', '🍪', '⚽'];

const CATS = {
  numeros: {
    nombre: 'Números', color: '#ff924c', inicio: 3, ese: 'Ese es',
    ico: '<span class="d" style="color:#ff595e">1</span><span class="d" style="color:#1982c4">2</span><span class="d" style="color:#5aa51f">3</span>',
    items: NUMS.slice(1).map((h, i) => ({ id: String(i + 1), habla: h, n: i + 1 })),
    el: it => 'el ' + it.habla,
    pregunta: it => `¿Dónde está el ${it.habla}?`,
    globo: it => `¡Tocá el globo con el ${it.habla}!`,
    nuevo: it => `¡Mirá! ¡Un número nuevo! Este es el ${it.habla}.`,
    intro: '¡Vamos a conocer los números!'
  },
  colores: {
    nombre: 'Colores', color: '#7b2cbf', inicio: 3, ese: 'Ese es',
    ico: '<span class="p" style="background:#e53935"></span><span class="p" style="background:#fdd835"></span><span class="p" style="background:#1e5bd8"></span>',
    items: [
      ['rojo', '#e53935', '🍎', 'como la manzana'], ['azul', '#1e5bd8', '🌊', 'como el mar'],
      ['amarillo', '#fdd835', '🌞', 'como el sol'], ['verde', '#43a047', '🐸', 'como la ranita'],
      ['naranja', '#fb8c00', '🍊', 'como la naranja'], ['rosado', '#f48fb1', '🐷', 'como el chanchito'],
      ['morado', '#8e24aa', '🍇', 'como las uvas'], ['blanco', '#ffffff', '☁️', 'como la nube'],
      ['negro', '#212121', '🐜', 'como la hormiguita'], ['marrón', '#795548', '🐻', 'como el osito'],
      ['celeste', '#4fc3f7', '💧', 'como la gotita de agua'], ['gris', '#9e9e9e', '🐘', 'como el elefante']
    ].map(([id, hex, ej, como]) => ({ id, habla: id, hex, ej, como })),
    el: it => 'el ' + it.id,
    pregunta: it => `¿Dónde está el ${it.id}?`,
    globo: it => `¡Tocá el globo ${it.id}!`,
    nuevo: it => `¡Mirá! ¡Un color nuevo! Este es el ${it.id}.`,
    intro: '¡Vamos a conocer los colores!'
  },
  letras: {
    nombre: 'Letras', color: '#2a9d8f', inicio: 3, ese: 'Esa es',
    ico: '<span class="d" style="color:#ff595e">A</span><span class="d" style="color:#7b2cbf">B</span><span class="d" style="color:#ff924c">C</span>',
    items: [
      ['A', 'a', 'abeja', '🐝'], ['E', 'e', 'elefante', '🐘'], ['I', 'i', 'iguana', '🦎'], ['O', 'o', 'oso', '🐻'], ['U', 'u', 'uva', '🍇'],
      ['M', 'eme', 'mamá', '👩'], ['P', 'pe', 'papá', '👨'], ['S', 'ese', 'sol', '☀️'], ['L', 'ele', 'luna', '🌙'], ['T', 'te', 'tortuga', '🐢'],
      ['B', 'be', 'ballena', '🐳'], ['C', 'ce', 'casa', '🏠'], ['D', 'de', 'dinosaurio', '🦕'], ['F', 'efe', 'flor', '🌸'], ['G', 'ge', 'gato', '🐱'],
      ['N', 'ene', 'nube', '☁️'], ['R', 'erre', 'ratón', '🐭'], ['V', 'uve', 'vaca', '🐮'], ['J', 'jota', 'jirafa', '🦒'], ['H', 'hache', 'helado', '🍦'],
      ['K', 'ka', 'koala', '🐨'], ['Ñ', 'eñe', 'ñandú', '🐦'], ['Q', 'cu', 'queso', '🧀'], ['Y', 'ye', 'yoyó', '🪀'], ['Z', 'zeta', 'zapato', '👟'],
      ['W', 'uve doble', 'wafle', '🧇'], ['X', 'equis', 'xilófono', '🎹']
    ].map(([id, habla, pal, ej]) => ({ id, habla, pal, ej })),
    el: it => 'la ' + it.habla,
    pregunta: it => `¿Dónde está la ${it.habla}?`,
    globo: it => `¡Tocá el globo con la ${it.habla}!`,
    nuevo: it => `¡Mirá! ¡Una letra nueva! Esta es la ${it.habla}, de ${it.pal}.`,
    intro: '¡Vamos a conocer las letras!'
  }
};

const CAT_ANIMALES = {
  nombre: 'Animales', color: '#5aa51f', inicio: 3,
  ico: '<span>🐶</span><span>🐮</span><span>🦁</span>',
  // Primero los de la casa, después los de la granja y al final los de la selva.
  items: [
    ['perro', 'el', '🐶', 'hace guau, guau'], ['gato', 'el', '🐱', 'hace miau, miau'], ['pez', 'el', '🐟', 'nada en el agua: glu, glu'],
    ['pajarito', 'el', '🐦', 'canta pío, pío'], ['conejo', 'el', '🐰', 'salta, salta y come zanahoria'], ['tortuga', 'la', '🐢', 'camina despacito'],
    ['vaca', 'la', '🐮', 'hace muuu'], ['caballo', 'el', '🐴', 'hace iiijiji y corre: clop, clop'], ['chancho', 'el', '🐷', 'hace oinc, oinc'],
    ['gallina', 'la', '🐔', 'hace coc, coc, coc'], ['pollito', 'el', '🐤', 'hace pío, pío'], ['pato', 'el', '🦆', 'hace cua, cua'],
    ['oveja', 'la', '🐑', 'hace beee'], ['cabra', 'la', '🐐', 'hace meee'], ['pavo', 'el', '🦃', 'hace glu, glu, glu'],
    ['león', 'el', '🦁', 'ruge: ¡grrr!'], ['elefante', 'el', '🐘', 'tiene una trompa larga: ¡tuuu!'], ['mono', 'el', '🐵', 'hace u, u, a, a'],
    ['jirafa', 'la', '🦒', 'tiene el cuello muy largo'], ['tigre', 'el', '🐯', 'tiene rayas y ruge: ¡grrr!'], ['cebra', 'la', '🦓', 'tiene rayas blancas y negras'],
    ['loro', 'el', '🦜', 'dice: ¡hola, hola!'], ['cocodrilo', 'el', '🐊', 'tiene muchos dientes'], ['serpiente', 'la', '🐍', 'hace sss'],
    ['hipopótamo', 'el', '🦛', 'es muy grandote'], ['gorila', 'el', '🦍', 'se golpea el pecho: pum, pum']
  ].map(([id, art, ej, hace]) => ({ id, habla: id, art, ej, hace })),
  el: it => it.art + ' ' + it.habla,
  ese: it => it.art === 'la' ? 'Esa es' : 'Ese es',
  pregunta: it => `¿Dónde está ${it.art} ${it.habla}?`,
  globo: it => `¡Tocá el globo con ${it.art} ${it.habla}!`,
  nuevo: it => `¡Mirá! ¡Un animal nuevo! ${may(it.art)} ${it.habla} ${it.hace}.`,
  intro: '¡Vamos a conocer los animales!'
};
CAT_ANIMALES.emoji = true;
CAT_ANIMALES.fotos = true;
CATS.animales = CAT_ANIMALES;

CATS.transportes = {
  nombre: 'Transportes', color: '#1982c4', inicio: 3,
  ico: '<span>🚗</span><span>🚌</span><span>✈️</span>',
  // Primero los que ve todos los días, después los de los viajes y los especiales.
  items: [
    ['auto', 'el', '🚗', 'hace bip, bip'], ['colectivo', 'el', '🚌', 'lleva a mucha gente'], ['moto', 'la', '🏍️', 'hace brum, brum'],
    ['bicicleta', 'la', '🚲', 'anda con pedales'], ['camión', 'el', '🚚', 'lleva cosas pesadas'], ['avión', 'el', '✈️', 'vuela alto en el cielo: fiuuu'],
    ['barco', 'el', '🚢', 'navega por el agua: tuuu, tuuu'], ['tren', 'el', '🚂', 'hace chu, chu'], ['ambulancia', 'la', '🚑', 'lleva a los enfermos: iuuu, iuuu'],
    ['camión de bomberos', 'el', '🚒', 'apaga el fuego'], ['auto de policía', 'el', '🚓', 'nos cuida'], ['helicóptero', 'el', '🚁', 'hace taca, taca, taca'],
    ['tractor', 'el', '🚜', 'trabaja en el campo'], ['canoa', 'la', '🛶', 'se mueve con remos'], ['cohete', 'el', '🚀', 'viaja hasta la luna']
  ].map(([id, art, ej, hace]) => ({ id, habla: id, art, ej, hace })),
  emoji: true, fotos: true,
  el: it => it.art + ' ' + it.habla,
  ese: it => it.art === 'la' ? 'Esa es' : 'Ese es',
  pregunta: it => `¿Dónde está ${it.art} ${it.habla}?`,
  globo: it => `¡Tocá el globo con ${it.art} ${it.habla}!`,
  nuevo: it => `¡Mirá! ¡Uno nuevo! ${may(it.art)} ${it.habla} ${it.hace}.`,
  intro: '¡Vamos a conocer los transportes!'
};

CATS.comidas = {
  nombre: 'Comidas', color: '#e0a100', inicio: 3,
  ico: '<span>🍎</span><span>🍌</span><span>🍞</span>',
  // Primero las frutas de todos los días, después las comidas.
  items: [
    ['manzana', 'la', '🍎', 'es rica y crocante'], ['banana', 'la', '🍌', 'es amarilla y la pelamos'], ['naranja', 'la', '🍊', 'es jugosa'],
    ['frutilla', 'la', '🍓', 'es roja y dulce'], ['sandía', 'la', '🍉', 'es grande y fresquita'], ['uva', 'la', '🍇', 'viene en racimos'],
    ['piña', 'la', '🍍', 'tiene corona'], ['pera', 'la', '🍐', 'es dulce'], ['limón', 'el', '🍋', 'es muy ácido'],
    ['mango', 'el', '🥭', 'es dulce y jugoso'], ['cereza', 'la', '🍒', 'es chiquitita y roja'], ['durazno', 'el', '🍑', 'es suavecito'],
    ['pan', 'el', '🍞', 'se come en el desayuno'], ['leche', 'la', '🥛', 'nos hace crecer fuertes'], ['huevo', 'el', '🥚', 'lo pone la gallina'],
    ['queso', 'el', '🧀', 'tiene agujeritos'], ['galletita', 'la', '🍪', 'es crocante'], ['zanahoria', 'la', '🥕', 'la come el conejo'],
    ['choclo', 'el', '🌽', 'tiene granitos amarillos'], ['arroz', 'el', '🍚', 'es blanquito'], ['pollo', 'el', '🍗', 'es muy rico'],
    ['pizza', 'la', '🍕', 'tiene queso derretido'], ['helado', 'el', '🍦', 'es frío y dulce'], ['torta', 'la', '🎂', 'es para los cumpleaños']
  ].map(([id, art, ej, hace]) => ({ id, habla: id, art, ej, hace })),
  emoji: true, fotos: true,
  el: it => it.art + ' ' + it.habla,
  ese: it => it.art === 'la' ? 'Esa es' : 'Ese es',
  pregunta: it => `¿Dónde está ${it.art} ${it.habla}?`,
  globo: it => `¡Tocá el globo con ${it.art} ${it.habla}!`,
  nuevo: it => `¡Mirá! ¡Una comida nueva! ${may(it.art)} ${it.habla} ${it.hace}.`,
  intro: '¡Vamos a conocer las frutas y las comidas!'
};

CATS.cosas = {
  nombre: 'Cosas', color: '#ef6f9a', inicio: 3,
  ico: '<span>⚽</span><span>🧸</span><span>👟</span>',
  // Primero lo que usa todos los días, después lo de la casa y al final los instrumentos.
  items: [
    ['pelota', 'la', '⚽', 'es para jugar'], ['zapato', 'el', '👟', 'se pone en el pie'], ['osito', 'el', '🧸', 'es suavecito para abrazar'],
    ['cama', 'la', '🛏️', 'es para dormir'], ['taza', 'la', '☕', 'es para tomar la leche'], ['cuchara', 'la', '🥄', 'es para comer la sopa'],
    ['libro', 'el', '📖', 'tiene cuentos'], ['silla', 'la', '🪑', 'es para sentarse'], ['teléfono', 'el', '📱', 'hace ring, ring'],
    ['tele', 'la', '📺', 'es para mirar dibujitos'], ['llave', 'la', '🔑', 'abre la puerta'], ['reloj', 'el', '⏰', 'hace tic, tac'],
    ['lápiz', 'el', '✏️', 'es para dibujar'], ['remera', 'la', '👕', 'se pone en el cuerpo'], ['sombrero', 'el', '👒', 'se pone en la cabeza'],
    ['paraguas', 'el', '☂️', 'nos cubre de la lluvia'], ['mochila', 'la', '🎒', 'lleva las cosas'], ['cepillo de dientes', 'el', '🪥', 'limpia los dientes'],
    ['jabón', 'el', '🧼', 'hace espuma'], ['guitarra', 'la', '🎸', 'hace música'], ['tambor', 'el', '🥁', 'hace pum, pum'], ['campana', 'la', '🔔', 'hace din, don']
  ].map(([id, art, ej, hace]) => ({ id, habla: id, art, ej, hace })),
  emoji: true, fotos: true,
  el: it => it.art + ' ' + it.habla,
  ese: it => it.art === 'la' ? 'Esa es' : 'Ese es',
  pregunta: it => `¿Dónde está ${it.art} ${it.habla}?`,
  globo: it => `¡Tocá el globo con ${it.art} ${it.habla}!`,
  nuevo: it => `¡Mirá! ¡Una cosa nueva! ${may(it.art)} ${it.habla} ${it.hace}.`,
  intro: '¡Vamos a conocer las cosas de la casa!'
};

/* Formas: dibujadas en SVG (100×100). */
const poli = (n, r, giro = -90, r2) => Array.from({ length: n * (r2 ? 2 : 1) }, (_, i) => {
  const rr = r2 && i % 2 ? r2 : r, a = (giro + i * 360 / (n * (r2 ? 2 : 1))) * Math.PI / 180;
  return (50 + rr * Math.cos(a)).toFixed(1) + ',' + (52 + rr * Math.sin(a)).toFixed(1);
}).join(' ');
const FORMAS_SVG = {
  'círculo': '<circle cx="50" cy="50" r="42"/>',
  'cuadrado': '<rect x="12" y="12" width="76" height="76" rx="5"/>',
  'triángulo': '<polygon points="50,8 95,88 5,88" stroke-linejoin="round"/>',
  'estrella': `<polygon points="${poli(5, 46, -90, 20)}" stroke-linejoin="round"/>`,
  'corazón': '<path d="M50 90 C22 68 4 50 10 30 C16 10 40 6 50 26 C60 6 84 10 90 30 C96 50 78 68 50 90Z"/>',
  'rectángulo': '<rect x="5" y="25" width="90" height="50" rx="5"/>',
  'luna': '<path d="M56.7 8.6 A42 42 0 1 0 83.4 75.4 A36 36 0 0 1 56.7 8.6Z" stroke-linejoin="round"/>',
  'óvalo': '<ellipse cx="50" cy="50" rx="30" ry="45"/>',
  'rombo': '<polygon points="50,3 88,50 50,97 12,50" stroke-linejoin="round"/>',
  'cruz': '<polygon points="36,7 64,7 64,36 93,36 93,64 64,64 64,93 36,93 36,64 7,64 7,36 36,36" stroke-linejoin="round"/>',
  'hexágono': `<polygon points="${poli(6, 46, 0)}" stroke-linejoin="round"/>`
};
const formaSvg = (id, color, borde = 'rgba(0,0,0,.18)') =>
  `<svg viewBox="-4 -4 108 108" class="forma"><g fill="${color}" stroke="${borde}" stroke-width="5">${FORMAS_SVG[id]}</g></svg>`;
CATS.formas = {
  nombre: 'Formas', color: '#c9184a', inicio: 3,
  ico: '<span class="mini">' + ['círculo', 'triángulo', 'estrella'].map(f => formaSvg(f, '#fff', 'none')).join('') + '</span>',
  items: [
    ['círculo', 'el', '⚽', 'es redondo como la pelota'], ['cuadrado', 'el', '🎁', 'tiene cuatro lados iguales, como el regalo'],
    ['triángulo', 'el', '🍕', 'tiene tres lados, como un pedazo de pizza'], ['estrella', 'la', '⭐', 'brilla en el cielo'],
    ['corazón', 'el', '❤️', 'es para decir te quiero'], ['rectángulo', 'el', '🚪', 'es largo, como la puerta'],
    ['luna', 'la', '🌙', 'sale de noche'], ['óvalo', 'el', '🥚', 'tiene forma de huevo'],
    ['rombo', 'el', '🪁', 'es como la pandorga'], ['cruz', 'la', '➕', 'es como el signo de más'],
    ['hexágono', 'el', '🐝', 'tiene seis lados, como la casita de las abejas']
  ].map(([id, art, ej, como], i) => ({ id, habla: id, art, ej, como, color: PALETA[[0, 5, 3, 2, 8, 1, 7, 4, 6, 9, 2][i]] })),
  el: it => it.art + ' ' + it.habla,
  ese: it => it.art === 'la' ? 'Esa es' : 'Ese es',
  pregunta: it => `¿Dónde está ${it.art} ${it.habla}?`,
  globo: it => `¡Tocá el globo con ${it.art} ${it.habla}!`,
  nuevo: it => `¡Mirá! ¡Una forma nueva! ${may(it.art)} ${it.habla}.`,
  intro: '¡Vamos a conocer las formas!'
};

const FIGUS = [
  ['🐶', 'perrito', 'm'], ['🐱', 'gatito', 'm'], ['🐰', 'conejo', 'm'], ['🦁', 'león', 'm'], ['🐯', 'tigre', 'm'], ['🐻', 'oso', 'm'],
  ['🐼', 'panda', 'm'], ['🐨', 'koala', 'm'], ['🐸', 'ranita', 'f'], ['🐵', 'monito', 'm'], ['🐔', 'gallina', 'f'], ['🐧', 'pingüino', 'm'],
  ['🐤', 'pollito', 'm'], ['🦆', 'pato', 'm'], ['🦉', 'búho', 'm'], ['🐴', 'caballo', 'm'], ['🦄', 'unicornio', 'm'], ['🐝', 'abejita', 'f'],
  ['🦋', 'mariposa', 'f'], ['🐢', 'tortuga', 'f'], ['🐙', 'pulpo', 'm'], ['🐬', 'delfín', 'm'], ['🐳', 'ballena', 'f'], ['🦒', 'jirafa', 'f'],
  ['🐘', 'elefante', 'm'], ['🦓', 'cebra', 'f'], ['🐮', 'vaquita', 'f'], ['🐷', 'chanchito', 'm'], ['🐑', 'ovejita', 'f'], ['🦊', 'zorro', 'm'],
  ['🐊', 'cocodrilo', 'm'], ['🦖', 'dinosaurio', 'm'], ['🦜', 'loro', 'm'], ['🐞', 'vaquita de San Antonio', 'f'], ['🦀', 'cangrejo', 'm'], ['🐿️', 'ardilla', 'f']
].map(([e, n, g]) => ({ e, n, g }));
const ELOGIOS = ['¡Muy bien!', '¡Excelente!', '¡Bravo!', '¡Genial!', '¡Eso es!', '¡Qué inteligente!', '¡Perfecto!', '¡Lo lograste!', '¡Súper!', '¡Sí, señor!'];

/* ---------- Guardado ---------- */
const CLAVE = 'aprendo.v1';
let S;
/* Temas: se ven todos desde el principio; los papás pueden ocultar alguno en el panel.
   Lo que se abre jugando es la cantidad de cosas dentro de cada tema. */
function prepararTemas() {
  S.ocultos = S.ocultos || [];
  delete S.temasNuevos; delete S.temas; delete S.ultTema;
}
const temasVisibles = () => { const v = Object.keys(CATS).filter(k => !S.ocultos.includes(k)); return v.length ? v : ['numeros']; };
function cargar() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) { }
  S = Object.assign({ nombre: '', voz: '', vel: 0.9, tono: 1.15, cats: {}, figus: [], rondas: 0 }, d || {});
  prepararTemas();
  if (!S.vozGrabada) { S.voz = ''; S.vozGrabada = 1; }
}
function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) { } }
function catSt(c) { return S.cats[c] || (S.cats[c] = { abiertos: CATS[c].inicio, opc: 2, hist: [], items: {}, nuevo: null }); }
function itemSt(c, id) { const cs = catSt(c); return cs.items[id] || (cs.items[id] = { ok: 0, mal: 0, h: [] }); }
/* Lo sabe cuando acertó a la primera las 2 últimas veces que apareció. */
function dominado(st) { const h = st.h.slice(-2); return h.length >= 2 && suma(h) === 2; }

/* Registra una respuesta y hace avanzar la dificultad. */
function registrar(c, id, ok) {
  const cs = catSt(c), st = itemSt(c, id), C = CATS[c];
  st.h.push(ok ? 1 : 0); if (st.h.length > 8) st.h.shift();
  ok ? st.ok++ : st.mal++;
  cs.hist.push(ok ? 1 : 0); if (cs.hist.length > 10) cs.hist.shift();
  const tope = Math.min(4, cs.abiertos);
  if (cs.hist.length >= 5 && suma(cs.hist.slice(-5)) >= 5 && cs.opc < tope) { cs.opc++; cs.hist = []; }
  else if (cs.hist.length >= 5 && suma(cs.hist.slice(-5)) <= 2 && cs.opc > 2) { cs.opc--; cs.hist = []; }
  if (cs.abiertos < C.items.length && C.items.slice(0, cs.abiertos).every(it => dominado(itemSt(c, it.id)))) {
    cs.abiertos++;
    cs.nuevo = C.items[cs.abiertos - 1].id;
  }
  guardar();
}

/* Elige qué preguntar: más seguido lo nuevo y lo que le cuesta. */
function elegirObjetivo(c, evitar) {
  const cs = catSt(c), its = CATS[c].items.slice(0, cs.abiertos);
  const pool = its.length > 1 ? its.filter(x => x.id !== evitar) : its;
  const pesos = pool.map(it => {
    const st = itemSt(c, it.id); let w = 1;
    if (!dominado(st)) w += 3;
    w += 2 * st.h.slice(-4).filter(x => !x).length;
    if (it === its[its.length - 1] && !dominado(st)) w += 2;
    return w;
  });
  let r = Math.random() * suma(pesos);
  for (let i = 0; i < pool.length; i++) { r -= pesos[i]; if (r <= 0) return pool[i]; }
  return pool[pool.length - 1];
}

/* ---------- Voz ---------- */
const FEM = ['helena', 'laura', 'sabina', 'paulina', 'monica', 'mónica', 'elvira', 'dalia', 'elena', 'lucia', 'lucía', 'paloma', 'camila', 'salome', 'salomé', 'ximena', 'marisol', 'esperanza', 'soledad', 'penelope', 'penélope', 'mia', 'isabela', 'valentina', 'francisca', 'angelica', 'angélica', 'female', 'mujer', 'google español'];
const MASC = ['pablo', 'raul', 'raúl', 'jorge', 'diego', 'alvaro', 'álvaro', 'enrique', 'juan', 'carlos', 'miguel', 'gerardo', 'tomas', 'tomás', 'andres', 'andrés', 'alonso', 'jose', 'josé', 'dario', 'darío', 'male', 'hombre', 'jarvis'];
const SINTE = window.speechSynthesis;
let voces = [], todasVoces = 0, habId = 0, vozLista = false, vozError = '', vozDijo = 0;
function cargarVoces() { if (!SINTE) return; const vs = SINTE.getVoices() || []; todasVoces = vs.length; voces = vs.filter(v => /^es/i.test(v.lang)); }
if (SINTE) {
  cargarVoces(); SINTE.onvoiceschanged = cargarVoces;
  // Algunas tablets cargan las voces tarde y no avisan: se vuelve a mirar unas veces.
  [500, 1500, 3000, 6000].forEach(ms => setTimeout(cargarVoces, ms));
  // En Android la voz se puede quedar en pausa sola: se la despierta.
  setInterval(() => { try { if (SINTE.paused) SINTE.resume(); } catch (e) { } }, 4000);
}
/* Chrome viejo de Android solo deja hablar si la primera frase sale justo de un toque:
   en el primer toque (al soltar el dedo) se dice algo mudo y desde ahí ya puede hablar siempre. */
function desbloquearVoz() {
  if (vozLista) return;
  vozLista = true; sonido.despertar();
  if (SINTE) { cargarVoces(); try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'es-ES'; SINTE.speak(u); } catch (e) { } }
  setTimeout(() => { const p = pendiente; pendiente = null; if (p && p.id === habId) p.run(); }, 150);
}

/* Voz grabada (Tania, de Paraguay, hecha con edge-tts): una grabación por oración en voz/<n>.mp3,
   y voz/indice.json dice qué número tiene cada oración. Suena por el mismo camino que los efectos,
   así que anda aunque el equipo no tenga voz. Si una oración no está grabada se usa la voz del equipo. */
let VOZ_IDX = null, fuenteVoz = null;
const vozBuf = {};
try { fetch('voz/indice.json').then(r => r.ok ? r.json() : null).then(j => { VOZ_IDX = j; }).catch(() => { }); } catch (e) { }
const oraciones = t => (t.match(/[^.!?]+[.!?]*/g) || []).map(x => x.trim()).filter(Boolean);
const usaGrabada = () => !S.voz && !!VOZ_IDX && !!(window.AudioContext || window.webkitAudioContext);
function numVoz(o) {
  if (VOZ_IDX[o] != null) return VOZ_IDX[o];
  if (S.nombre) { const sin = o.split(', ' + S.nombre).join('').split(' ' + S.nombre).join(''); if (VOZ_IDX[sin] != null) return VOZ_IDX[sin]; }
  return null;
}
function bufferVoz(n) {
  if (vozBuf[n]) return vozBuf[n];
  const c = sonido.despertar();
  return vozBuf[n] = fetch('voz/' + n + '.mp3').then(r => { if (!r.ok) throw new Error('falta'); return r.arrayBuffer(); })
    .then(ab => new Promise((ok, mal) => { const p = c.decodeAudioData(ab, ok, mal); if (p && p.catch) p.catch(mal); }))
    .catch(e => { delete vozBuf[n]; throw e; });
}
function pararGrabada() { if (fuenteVoz) { const f = fuenteVoz; fuenteVoz = null; try { f.onended = null; f.stop(); } catch (e) { } } }
function decirGrabada(ns, id, termina) {
  const c = sonido.despertar(); let i = 0;
  ns.forEach(n => { bufferVoz(n).catch(() => { }); });
  const sig = () => {
    if (id !== habId) return;
    if (i >= ns.length) { termina(); return; }
    bufferVoz(ns[i++]).then(buf => {
      if (id !== habId) return;
      pararGrabada();
      const src = c.createBufferSource(), g = c.createGain();
      src.buffer = buf; g.gain.value = 1; src.connect(g); g.connect(c.destination);
      src.onended = () => { if (fuenteVoz === src) fuenteVoz = null; setTimeout(sig, 70); };
      fuenteVoz = src; src.start(0); vozDijo++;
    }).catch(() => { vozError = 'no cargó una grabación'; sig(); });
  };
  sig();
}
let pendiente = null;
['touchend', 'pointerup', 'mouseup', 'click', 'keydown'].forEach(ev => addEventListener(ev, desbloquearVoz, true));
function puntaje(v) {
  const n = (v.name + ' ' + v.voiceURI).toLowerCase(); let p = 0;
  if (FEM.some(f => n.includes(f))) p += 10;
  if (MASC.some(m => n.includes(m))) p -= 20;
  if (/es[-_](us|mx|419|ar|co|cl|py|uy|pe)/i.test(v.lang)) p += 3;
  if (/natural|neural|online|google/i.test(n)) p += 2;
  return p;
}
function vozActual() {
  if (S.voz && S.voz !== 'auto') { const v = voces.find(v => v.voiceURI === S.voz); if (v) return v; }
  return voces.slice().sort((a, b) => puntaje(b) - puntaje(a))[0] || null;
}
function diagVoz() {
  if (usaGrabada()) return `Usando la voz grabada (Tania)${vozDijo ? ' · ya habló ' + vozDijo + ' veces ✓' : ''}${vozError ? ' · último error: ' + vozError : ''}`;
  if (!SINTE) return '⚠️ Este navegador no tiene voz. Elegí la voz grabada.';
  const v = vozActual();
  return `Voces del equipo: ${todasVoces} · en español: ${voces.length}${v ? ' · usando: ' + v.name : ''}${vozDijo ? ' · ya habló ' + vozDijo + ' veces ✓' : ''}${vozError ? ' · último error: ' + vozError : ''}`;
}
/* Dice un texto; la promesa se cumple al terminar (si otra frase lo corta, no se cumple nunca). */
function decir(txt) {
  return new Promise(fin => {
    const id = ++habId; let listo = false;
    const termina = () => { if (listo) return; listo = true; if (id === habId) fin(); };
    if (usaGrabada()) {
      const ns = oraciones(txt).map(numVoz);
      if (ns.length && ns.every(n => n != null)) {
        if (SINTE) SINTE.cancel();
        pararGrabada();
        const run = () => decirGrabada(ns, id, termina);
        if (!vozLista) pendiente = { id, run }; else run();
        setTimeout(termina, 5000 + txt.length * 150);
        return;
      }
    }
    if (!SINTE) { setTimeout(termina, 400 + txt.length * 60); return; }
    const ocupado = SINTE.speaking || SINTE.pending;
    if (ocupado) SINTE.cancel();
    const u = new SpeechSynthesisUtterance(txt), v = vozActual();
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'es-ES'; u.rate = S.vel; u.pitch = S.tono; u.volume = 1;
    u.onstart = () => { vozDijo++; };
    u.onend = termina;
    u.onerror = e => { vozError = (e && e.error) || 'error'; termina(); };
    // En Android, hablar justo después de cortar a veces no suena: se espera un ratito.
    const dale = () => { if (id !== habId) return; try { if (SINTE.paused) SINTE.resume(); SINTE.speak(u); } catch (e) { vozError = String(e); termina(); } };
    if (!vozLista) pendiente = { id, run: dale }; // todavía no tocó la pantalla: se dice apenas la toque
    else if (ocupado) setTimeout(dale, 120); else dale();
    setTimeout(termina, 2500 + txt.length * 110 / S.vel);
  });
}
const hablar = txt => { decir(txt); };
function callar() { habId++; pararGrabada(); if (SINTE) SINTE.cancel(); }

/* ---------- Sonidos ---------- */
const sonido = (() => {
  let ctx;
  const ac = () => {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  function nota(f, t0, dur, tipo = 'sine', vol = .18, f2) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
  }
  return {
    despertar: ac,
    acierto() { [784, 988, 1319].forEach((f, i) => nota(f, i * .08, .35, 'triangle', .16)); },
    error() { nota(330, 0, .25, 'sine', .1, 220); },
    toque() { nota(700, 0, .08, 'sine', .07); },
    pop() {
      // Estallido de globo: ruido muy corto y fuerte que se apaga enseguida, más un golpe grave.
      const c = ac(); if (!c) return;
      const t = c.currentTime, n = Math.floor(c.sampleRate * .25), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6);
      const src = c.createBufferSource(); src.buffer = buf;
      const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 600;
      const g = c.createGain(); g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
      src.connect(hp).connect(g).connect(c.destination); src.start(t);
      nota(140, 0, .12, 'sine', .35, 50);
    },
    fanfarria() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * .12, .45, 'triangle', .15)); }
  };
})();

/* ---------- Efectos ---------- */
function chispas(el, n = 8) {
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'), a = (i / n) * Math.PI * 2, d = 70 + Math.random() * 60;
    s.className = 'chispa'; s.textContent = azar(['✨', '⭐', '💛', '🌟']);
    s.style.left = cx + 'px'; s.style.top = cy + 'px';
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 950);
  }
}
const confeti = (() => {
  const cv = $('#confeti'), cx = cv.getContext('2d'); let ps = [], corriendo = false, antes = 0;
  function paso(ahora) {
    const k = Math.min(20, (ahora - antes) / 16.7); antes = ahora;
    cx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => { p.vy += .25 * k; p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore(); });
    ps = ps.filter(p => p.y < cv.height + 30 && ahora - p.t < 5000);
    if (ps.length) requestAnimationFrame(paso); else { corriendo = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }
  return (n = 140) => {
    const k = Math.min(devicePixelRatio || 1, 1.5); cv.width = innerWidth * k; cv.height = innerHeight * k;
    for (let i = 0; i < n; i++) ps.push({ x: cv.width * Math.random(), y: -20 - Math.random() * cv.height * .5, vx: (Math.random() - .5) * 6 * k, vy: Math.random() * 4 * k, r: 0, vr: (Math.random() - .5) * .3, s: (8 + Math.random() * 10) * k, c: azar(PALETA), t: performance.now() });
    if (!corriendo) { corriendo = true; antes = performance.now(); requestAnimationFrame(paso); }
  };
})();

/* ---------- Fichas ---------- */
// Fotos realistas (generadas en Google Flow): fotos/<tema>/<id sin acentos>.webp. Si una no carga, se ve el emoji.
const fotoDe = (c, it) => `fotos/${c}/${it.id.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-')}.webp`;
const imgFoto = (c, it) => `<img class="foto-img" src="${fotoDe(c, it)}" alt="" draggable="false" onerror="this.style.display='none';this.nextSibling.style.display=''"><span style="display:none">${it.ej}</span>`;
function ficha(c, it, fijo) {
  if (c === 'numeros') return `<div class="tile num${it.n > 9 ? ' dos' : ''}" style="--c:${PALETA[(it.n - 1) % 10]}"><span>${it.id}</span></div>`;
  if (c === 'colores') return `<div class="tile col"><div class="mancha${it.id === 'blanco' ? ' borde' : ''}" style="--c:${it.hex}"></div></div>`;
  if (CATS[c].emoji) return CATS[c].fotos ? `<div class="tile ani foto">${imgFoto(c, it)}</div>` : `<div class="tile ani"><span>${it.ej}</span></div>`;
  if (c === 'formas') return `<div class="tile for">${formaSvg(it.id, fijo ? it.color : azar(PALETA))}</div>`;
  const i = CATS.letras.items.indexOf(it);
  return `<div class="tile let" style="--c:${PALETA[i % 10]}"><span>${it.id}</span></div>`;
}

/* ---------- Emojis dibujados ----------
   Cada emoji se muestra con su dibujo de Twemoji (carpeta emoji/), así se ve igual en una tablet vieja
   que no trae los emojis nuevos. Si el navegador no entiende la expresión, quedan los emojis del sistema. */
let RE_EMO = null;
try { RE_EMO = new RegExp('\\p{Extended_Pictographic}\\uFE0F?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?)*', 'gu'); } catch (e) { }
function archivoEmoji(e) {
  const cps = Array.from(e).map(c => c.codePointAt(0)), zwj = cps.indexOf(0x200d) >= 0;
  return cps.filter(c => zwj || c !== 0xfe0f).map(c => c.toString(16)).join('-');
}
function dibujarEmojis(raiz) {
  if (!RE_EMO || !raiz) return;
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null, false), nodos = [];
  while (w.nextNode()) {
    const n = w.currentNode; RE_EMO.lastIndex = 0;
    if (RE_EMO.test(n.nodeValue) && n.parentNode && !n.parentNode.closest('select, option, textarea')) nodos.push(n);
  }
  nodos.forEach(n => {
    const t = n.nodeValue, f = document.createDocumentFragment(); let ult = 0, m;
    RE_EMO.lastIndex = 0;
    while ((m = RE_EMO.exec(t))) {
      const e = m[0];
      if (m.index > ult) f.appendChild(document.createTextNode(t.slice(ult, m.index)));
      const img = document.createElement('img');
      img.className = 'emoji-img'; img.alt = e; img.draggable = false;
      img.onerror = () => { if (img.parentNode) img.parentNode.replaceChild(document.createTextNode(e), img); };
      img.src = 'emoji/' + archivoEmoji(e) + '.svg';
      f.appendChild(img); ult = m.index + e.length;
    }
    if (ult < t.length) f.appendChild(document.createTextNode(t.slice(ult)));
    if (n.parentNode) n.parentNode.replaceChild(f, n);
  });
}
if (RE_EMO && window.MutationObserver) new MutationObserver(ms => ms.forEach(m => {
  if (m.type === 'characterData') return dibujarEmojis(m.target.parentNode);
  for (let i = 0; i < m.addedNodes.length; i++) { const n = m.addedNodes[i]; dibujarEmojis(n.nodeType === 1 ? n : n.parentNode); }
})).observe(document.body, { childList: true, subtree: true, characterData: true });

/* ---------- Pantallas y navegación ---------- */
const app = $('#app');
let tok = 0, pila = [], alTocar = null;
const vigente = t => t === tok;
function mostrar(html) { tok++; callar(); document.body.classList.remove('escucha'); alTocar = null; app.innerHTML = html; return tok; }
function ir(ruta) { pila.push(ruta); dibujar(ruta); }
function atras() { if (pila.length > 1) { pila.pop(); dibujar(pila[pila.length - 1]); } else dibujar(pila[0]); }
function dibujar(r) {
  ({ inicio: rInicio, menu: rMenu, conocer: rConocer, buscar: rBuscar, globos: rGlobos, album: rAlbum, padres: rPadres })[r.p](r.c);
}
const barra = (centro = '', der = '<span class="redondo vacio"></span>') =>
  `<div class="barra"><button class="redondo" data-acc="atras" aria-label="Atrás">⬅️</button>${centro}${der}</div>`;

app.addEventListener('click', e => {
  const b = e.target.closest('[data-acc]'); if (!b) return;
  sonido.despertar();
  const a = b.dataset.acc;
  if (a === 'atras') { sonido.toque(); atras(); return; }
  if (alTocar) alTocar(a, b, e);
});

/* --- Inicio --- */
function rInicio() {
  if (typeof hayNueva !== 'undefined' && hayNueva) { location.reload(); return; }
  const t = mostrar(`<div class="pantalla">
    <div class="barra"><button class="redondo" data-acc="album" aria-label="Mis premios">⭐${S.figus.length ? `<b class="cuenta">${S.figus.length}</b>` : ''}</button>
      <button class="redondo engranaje" id="engranaje" aria-label="Papás (mantener apretado)">⚙️</button></div>
    <h1 class="titulo">${'Aprendo Jugando'.split('').map((l, i) => l === ' ' ? ' ' : `<span style="color:${PALETA[i % 10]};animation-delay:${i * .12}s">${l}</span>`).join('')}</h1>
    <div class="grandes cats" style="--n:${Math.max(3, temasVisibles().length)}"${temasVisibles().length > 6 ? ' data-muchos="1"' : ''}>${temasVisibles().map(k => { const C = CATS[k]; return `<button class="btn-grande" style="--c:${C.color}" data-acc="cat" data-c="${k}"><span class="ico">${C.ico}</span>${C.nombre}</button>`; }).join('')}</div>
  </div>`);
  alTocar = (a, b) => {
    if (a === 'cat') { sonido.toque(); pantallaCompleta(); ir({ p: 'menu', c: b.dataset.c }); }
    if (a === 'album') { sonido.toque(); ir({ p: 'album' }); }
  };
  mantener($('#engranaje'), () => ir({ p: 'padres' }));
}

/* --- Menú de una categoría --- */
const GLOBOS_DESDE = 2; // los globos se abren cuando aprendió 2 cosas nuevas del tema
const globosAbiertos = c => catSt(c).abiertos >= CATS[c].inicio + GLOBOS_DESDE;
function rMenu(c) {
  const C = CATS[c], cs = catSt(c), gOk = globosAbiertos(c);
  mostrar(`<div class="pantalla">${barra(`<div class="sub">${C.nombre}</div>`)}
    <div class="grandes">
      <button class="btn-grande" style="--c:#ff924c" data-acc="conocer"><span class="ico">👀</span>Conocer</button>
      <button class="btn-grande" style="--c:#1982c4" data-acc="buscar"><span class="ico">🔍</span>Buscar</button>
      <button class="btn-grande${gOk ? '' : ' cerrado'}" style="--c:#f72585" data-acc="globos"><span class="ico">🎈</span>Globos${gOk ? '' : `<small class="falta">${'★'.repeat(Math.max(0, cs.abiertos - C.inicio))}${'☆'.repeat(C.inicio + GLOBOS_DESDE - Math.max(cs.abiertos, C.inicio))}</small>`}</button>
    </div></div>`);
  if (gOk && !cs.avisoGlobos) { cs.avisoGlobos = 1; guardar(); hablar('¡Ya se abrieron los globos! ¡A jugar!'); }
  else hablar(C.nombre);
  alTocar = a => {
    if (a === 'globos' && !gOk) { sonido.error(); hablar('Los globos todavía están cerrados. ¡Jugá a buscar y aprendé cosas nuevas para abrirlos!'); return; }
    sonido.toque(); ir({ p: a, c });
  };
}

/* --- Conocer --- */
function rConocer(c) {
  const C = CATS[c], cs = catSt(c);
  const t = mostrar(`<div class="pantalla">${barra(`<div class="sub">${C.nombre}</div>`)}
    <div class="galeria">${C.items.map((it, i) => `<button class="celda${i < cs.abiertos ? '' : ' bloq'}" data-acc="ver" data-i="${i}">${ficha(c, it, true)}</button>`).join('')}</div></div>`);
  hablar(C.intro);
  alTocar = (a, b) => {
    const i = +b.dataset.i;
    if (a === 'ver') { if (i < cs.abiertos) verItem(c, i); else { sonido.error(); hablar('¡Ese todavía es una sorpresa! Jugá a buscar para descubrirlo.'); } }
  };
}
let zoomTok = 0;
function verItem(c, i) {
  const C = CATS[c], cs = catSt(c), it = C.items[i], z = ++zoomTok;
  if ($('.zoom')) $('.zoom').remove();
  const ov = document.createElement('div'); ov.className = 'zoom';
  let extra = '';
  if (c === 'numeros') extra = `<div class="extra${it.n > 10 ? ' chico' : ''}">${Array.from({ length: it.n }, (_, k) => `<span class="o">${OBJ_CONTAR[(it.n - 1) % 10]}${it.n <= 10 ? `<b>${k + 1}</b>` : ''}</span>`).join('')}</div>`;
  if (c === 'colores') extra = `<div class="emoji">${it.ej}</div><div class="palabra" style="color:${it.id === 'blanco' ? '#999' : it.hex}">${it.id}</div>`;
  if (CATS[c].emoji) extra = `<div class="palabra">${it.habla}</div>`;
  if (c === 'formas') extra = `<div class="emoji">${it.ej}</div><div class="palabra">${it.habla}</div>`;
  if (c === 'letras') extra = `<div class="emoji">${it.ej}</div><div class="palabra"><em>${it.pal.charAt(0).toUpperCase()}</em>${it.pal.slice(1)}</div>`;
  ov.innerHTML = `<button class="redondo cerrar" data-z="cerrar">✖️</button>
    ${i > 0 ? '<button class="redondo flecha izq" data-z="ant">◀️</button>' : ''}
    ${i < cs.abiertos - 1 ? '<button class="redondo flecha der" data-z="sig">▶️</button>' : ''}
    <button data-z="otra" class="grande">${ficha(c, it, true)}</button>${extra}`;
  app.appendChild(ov);
  ov.onclick = e => {
    const b = e.target.closest('[data-z]'), a = b ? b.dataset.z : 'cerrar';
    sonido.toque();
    if (a === 'ant') verItem(c, i - 1);
    else if (a === 'sig') verItem(c, i + 1);
    else if (a === 'otra') verItem(c, i);
    else { zoomTok++; callar(); ov.remove(); }
  };
  presentar(c, it, ov, z);
}
async function presentar(c, it, ov, z) {
  const sigue = () => z === zoomTok;
  if (c === 'numeros') {
    const os = ov.querySelectorAll('.extra .o');
    await decir(it.habla); if (!sigue()) return;
    if (it.n <= 10) {
      for (let k = 0; k < it.n; k++) { os[k].classList.add('ve'); sonido.toque(); await decir(NUMS[k + 1]); if (!sigue()) return; }
      await decir(`¡${may(it.habla)}!`);
    } else os.forEach(o => o.classList.add('ve'));
  } else if (c === 'colores') {
    await decir(`${may(it.id)}. ¡${may(it.id)} ${it.como}!`);
  } else if (c === 'formas') {
    await decir(`${may(it.art)} ${it.habla}. ¡${may(it.art)} ${it.habla} ${it.como}!`);
  } else if (CATS[c].emoji) {
    await decir(`${may(it.art)} ${it.habla}. ¡${may(it.art)} ${it.habla} ${it.hace}!`);
  } else {
    await decir(`La ${it.habla}. ${may(it.habla)}, de ${it.pal}.`);
  }
}

/* --- Presentar algo recién desbloqueado --- */
async function mostrarNuevo(c, t) {
  const cs = catSt(c), C = CATS[c], it = C.items.find(x => x.id === cs.nuevo);
  cs.nuevo = null; guardar(); if (!it) return;
  const ov = document.createElement('div'); ov.className = 'zoom nuevo';
  ov.innerHTML = `<div class="cartel">¡Nuevo!</div>${ficha(c, it, true)}`;
  app.appendChild(ov); sonido.fanfarria(); confeti(70);
  await decir(C.nuevo(it)); if (!vigente(t)) return;
  await espera(300); ov.remove();
}

/* --- Buscar --- */
function rBuscar(c) {
  const C = CATS[c];
  const t = mostrar(`<div class="pantalla">${barra(`<div class="progreso">${'<i></i>'.repeat(RONDA)}</div>`, '<button class="redondo" data-acc="repetir" aria-label="Repetir">🔊</button>')}
    <div class="opciones" id="ops"></div></div>`);
  const J = { c, t, aciertos: 0, obj: null, ops: [], errores: 0, contado: false, bloqueo: true, ultimo: null };
  alTocar = (a, b) => {
    if (a === 'repetir') { desbloquearVoz(); sonido.toque(); if (J.obj && !J.bloqueo) consigna(J, C.pregunta(J.obj)); }
    if (a === 'op') tocarOp(J, +b.dataset.i, b);
  };
  siguientePregunta(J);
}
async function siguientePregunta(J) {
  const C = CATS[J.c], cs = catSt(J.c);
  if (cs.nuevo) { await mostrarNuevo(J.c, J.t); if (!vigente(J.t)) return; }
  const obj = elegirObjetivo(J.c, J.ultimo), n = Math.min(cs.opc, cs.abiertos);
  const otros = mezclar(C.items.slice(0, cs.abiertos).filter(x => x !== obj)).slice(0, n - 1);
  Object.assign(J, { obj, ultimo: obj.id, errores: 0, contado: false, bloqueo: false, ops: mezclar([obj, ...otros]) });
  const ops = $('#ops'); ops.className = 'opciones n' + n;
  ops.innerHTML = J.ops.map((it, i) => `<button class="op entra" style="animation-delay:${i * 90}ms" data-acc="op" data-i="${i}">${ficha(J.c, it)}</button>`).join('');
  consigna(J, C.pregunta(obj));
}
/* Dice la consigna y no acepta toques hasta que termine (si no, cada toque la cortaba). */
async function consigna(J, txt) {
  const id = J.oyeId = (J.oyeId || 0) + 1;
  J.oye = true; document.body.classList.add('escucha');
  await decir(txt);
  if (J.oyeId === id && vigente(J.t)) { J.oye = false; document.body.classList.remove('escucha'); }
}
const eseDe = (C, it) => typeof C.ese === 'function' ? C.ese(it) : C.ese;
function marcar(n) { const i = app.querySelectorAll('.progreso i')[n - 1]; if (i) i.classList.add('lleno'); }
function elogio() { return S.nombre && Math.random() < .35 ? `¡Muy bien, ${S.nombre}!` : azar(ELOGIOS); }
async function tocarOp(J, i, btn) {
  if (J.bloqueo || J.oye) return;
  const C = CATS[J.c], it = J.ops[i];
  if (it === J.obj) {
    J.bloqueo = true;
    if (!J.contado) { J.contado = true; registrar(J.c, it.id, true); }
    btn.classList.remove('pista'); btn.classList.add('bien'); chispas(btn); sonido.acierto();
    app.querySelectorAll('.op').forEach(o => { if (o !== btn) o.classList.add('apagado'); });
    J.aciertos++; marcar(J.aciertos);
    await decir(`${elogio()} ¡${may(C.el(it))}!`); if (!vigente(J.t)) return;
    if (J.aciertos >= RONDA) celebrar(J.t, () => rBuscar(J.c));
    else { await espera(200); if (vigente(J.t)) siguientePregunta(J); }
  } else {
    if (!J.contado) { J.contado = true; registrar(J.c, J.obj.id, false); }
    J.errores++;
    btn.classList.remove('mal'); void btn.offsetWidth; btn.classList.add('mal'); sonido.error();
    if (J.errores >= 2) { const p = app.querySelectorAll('.op')[J.ops.indexOf(J.obj)]; if (p) p.classList.add('pista'); }
    consigna(J, `${eseDe(C, it)} ${C.el(it)}. ${C.pregunta(J.obj)}`);
  }
}

/* --- Globos --- */
const COL_GLOBO = ['#ff595e', '#ff924c', '#e0a100', '#5aa51f', '#2a9d8f', '#1982c4', '#7b2cbf', '#f72585'];
function rGlobos(c) {
  const C = CATS[c], cs = catSt(c);
  const t = mostrar(`<div class="pantalla">${barra(`<div class="progreso">${'<i></i>'.repeat(RONDA)}</div>`, '<button class="redondo" data-acc="repetir" aria-label="Repetir">🔊</button>')}
    <div class="cielo" id="cielo"><span class="nube" style="top:8%">☁️</span><span class="nube" style="top:45%;animation-delay:-22s">☁️</span></div></div>`);
  const cielo = $('#cielo');
  const G = { c, t, cielo, globos: [], aciertos: 0, obj: null, contado: false, errores: 0, ultSpawn: 0, ultimo: null, esperando: true };
  alTocar = a => { if (a === 'repetir') { desbloquearVoz(); sonido.toque(); if (G.obj && !G.esperando) consigna(G, C.globo(G.obj)); } };
  (async () => {
    if (cs.nuevo) { await mostrarNuevo(c, t); if (!vigente(t)) return; }
    nuevoObjetivo(G);
    let antes = performance.now();
    for (let k = 0; k < 2; k++) soltarGlobo(G, k === 0 ? G.obj : null, .45 + k * .35);
    const bucle = ahora => {
      if (!vigente(t)) return;
      const dt = Math.min(.05, (ahora - antes) / 1000); antes = ahora;
      moverGlobos(G, dt, ahora);
      requestAnimationFrame(bucle);
    };
    requestAnimationFrame(bucle);
  })();
}
function nuevoObjetivo(G) {
  const C = CATS[G.c];
  G.obj = elegirObjetivo(G.c, G.ultimo); G.ultimo = G.obj.id; G.contado = false; G.errores = 0; G.esperando = false;
  G.globos.forEach(g => g.el.classList.remove('pista'));
  consigna(G, C.globo(G.obj));
  if (!G.globos.some(g => g.it === G.obj && g.y > G.cielo.clientHeight * .25)) soltarGlobo(G, G.obj);
}
function soltarGlobo(G, it, alto = 1.02) {
  const cs = catSt(G.c), C = CATS[G.c], W = G.cielo.clientWidth, H = G.cielo.clientHeight;
  if (!it) { const its = C.items.slice(0, cs.abiertos); it = Math.random() < .15 ? G.obj : azar(its.filter(x => x !== G.obj)) || G.obj; }
  const el = document.createElement('div');
  el.className = 'globo';
  if (G.c === 'colores') { el.style.setProperty('--g', it.hex); if (it.id === 'blanco') el.classList.add('blanco'); }
  else { el.style.setProperty('--g', azar(COL_GLOBO)); if (G.c === 'formas') el.innerHTML = formaSvg(it.id, '#fff', 'rgba(0,0,0,.15)'); else if (CATS[G.c].fotos) { el.innerHTML = imgFoto(G.c, it); el.classList.add('con-foto'); } else el.textContent = CATS[G.c].emoji ? it.ej : it.id; if (G.c === 'numeros' && it.id.length > 1) el.classList.add('chico-txt'); }
  const pos = document.createElement('div'); pos.className = 'gpos'; pos.appendChild(el); G.cielo.appendChild(pos);
  const w = el.offsetWidth, carriles = Math.max(2, Math.floor(W / (w * 1.15)));
  const ocupados = new Set(G.globos.filter(g => g.y > H - w * 2.2).map(g => g.carril));
  const libres = [...Array(carriles).keys()].filter(k => !ocupados.has(k));
  const carril = libres.length ? azar(libres) : Math.floor(Math.random() * carriles);
  const g = { it, el, pos, carril, x: (carril + .5) * (W / carriles) - w / 2, y: H * alto, vel: H / (8.5 + Math.random() * 2.5), fase: Math.random() * 6 };
  pos.style.transform = 'translate3d(' + g.x + 'px,' + g.y + 'px,0)';
  el.addEventListener('pointerdown', e => { e.preventDefault(); sonido.despertar(); tocarGlobo(G, g); });
  G.globos.push(g); G.ultSpawn = performance.now();
}
function moverGlobos(G, dt, ahora) {
  const cs = catSt(G.c), H = G.cielo.clientHeight;
  const max = Math.min(cs.abiertos, cs.opc + 1) + 1;
  G.globos.forEach(g => {
    if (g.muerto) return;
    g.y -= g.vel * dt; g.fase += dt * 1.6;
    g.pos.style.transform = 'translate3d(' + (g.x + Math.sin(g.fase) * 10).toFixed(1) + 'px,' + g.y.toFixed(1) + 'px,0)';
    if (g.y < -g.el.offsetHeight * 1.8) { g.muerto = true; g.pos.remove(); }
  });
  G.globos = G.globos.filter(g => !g.muerto);
  if (G.esperando) return;
  const vivos = G.globos.filter(g => !g.pum);
  const objVisible = vivos.some(g => g.it === G.obj && g.y > H * .15);
  if (!objVisible && ahora - G.ultSpawn > 500) soltarGlobo(G, G.obj);
  else if (vivos.length < max && ahora - G.ultSpawn > 1300) soltarGlobo(G, null);
}
async function tocarGlobo(G, g) {
  if (g.pum || G.esperando || G.oye || !vigente(G.t)) return;
  const C = CATS[G.c];
  if (g.it === G.obj) {
    g.pum = true; G.esperando = true;
    if (!G.contado) { G.contado = true; registrar(G.c, g.it.id, true); }
    chispas(g.el, 10); sonido.pop(); setTimeout(() => sonido.acierto(), 260);
    g.el.classList.add('revienta'); setTimeout(() => { g.muerto = true; g.pos.remove(); }, 320);
    G.aciertos++; marcar(G.aciertos);
    await decir(`${azar(['¡Pum!', '¡Sí!', '¡Muy bien!', '¡Bravo!'])} ¡${may(C.el(g.it))}!`); if (!vigente(G.t)) return;
    if (G.aciertos >= RONDA) celebrar(G.t, () => rGlobos(G.c));
    else nuevoObjetivo(G);
  } else {
    if (!G.contado) { G.contado = true; registrar(G.c, G.obj.id, false); }
    G.errores++;
    g.el.classList.remove('mal'); void g.el.offsetWidth; g.el.classList.add('mal'); sonido.error();
    if (G.errores >= 2) G.globos.forEach(x => { if (x.it === G.obj) x.el.classList.add('pista'); });
    consigna(G, `${eseDe(C, g.it)} ${C.el(g.it)}. ${C.globo(G.obj)}`);
  }
}

/* --- Festejo de fin de ronda --- */
function celebrar(t, otraVez) {
  if (!vigente(t)) return;
  const libres = FIGUS.map((_, i) => i).filter(i => !S.figus.includes(i));
  const i = libres.length ? azar(libres) : Math.floor(Math.random() * FIGUS.length);
  if (!S.figus.includes(i)) S.figus.push(i);
  S.rondas++; guardar();
  const f = FIGUS[i];
  const ov = document.createElement('div'); ov.className = 'celebra';
  ov.innerHTML = `<div class="txt">¡Bravo!</div><div class="premio">${f.e}</div>
    <div class="fila"><button class="btn-grande" style="--c:#5aa51f" data-c="otra" aria-label="Otra vez">🔁</button><button class="btn-grande" style="--c:#1982c4" data-c="salir" aria-label="Volver">🏠</button></div>`;
  app.appendChild(ov); confeti(); sonido.fanfarria();
  setTimeout(() => { if (vigente(t)) hablar(`¡Bravo${S.nombre ? ', ' + S.nombre : ''}! ¡Ganaste ${f.g === 'f' ? 'una' : 'un'} ${f.n}!`); }, 500);
  ov.onclick = e => {
    const b = e.target.closest('[data-c]'); if (!b) return; sonido.toque();
    if (b.dataset.c === 'otra') otraVez(); else atras();
  };
}

/* --- Álbum de premios --- */
function rAlbum() {
  mostrar(`<div class="pantalla">${barra(`<div class="sub">⭐ ${S.figus.length} / ${FIGUS.length}</div>`)}
    <div class="album">${FIGUS.map((f, i) => S.figus.includes(i) ? `<button class="figu" data-acc="figu" data-i="${i}">${f.e}</button>` : '<div class="figu no">?</div>').join('')}</div></div>`);
  hablar(S.figus.length ? '¡Mirá todos tus premios!' : 'Jugá a buscar para ganar premios.');
  alTocar = (a, b) => {
    if (a !== 'figu') return;
    const f = FIGUS[+b.dataset.i];
    b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); sonido.toque();
    hablar(`¡${f.g === 'f' ? 'La' : 'El'} ${f.n}!`);
  };
}

/* --- Panel de papás --- */
function rPadres() {
  cargarVoces();
  const estado = (c, it, i) => {
    const cs = catSt(c), st = itemSt(c, it.id);
    if (i >= cs.abiertos) return 'cerrado';
    if (dominado(st)) return 'dom';
    if (st.h.length && st.h.slice(-4).filter(x => !x).length >= 2) return 'cuesta';
    return st.h.length ? 'va' : '';
  };
  mostrar(`<div class="pantalla">${barra('<div class="sub">Papás</div>')}
  <div class="padres">
    <div class="caja"><h3>Bebé</h3>
      <label for="nom">Nombre (la voz lo felicita por su nombre)</label>
      <input type="text" id="nom" maxlength="20" value="${S.nombre.replace(/"/g, '&quot;')}" placeholder="Ej.: Mateo"></div>
    <div class="caja"><h3>Temas</h3>
      <p class="leyenda">Desmarcá los que no quieras que aparezcan en el inicio.</p>
      ${Object.keys(CATS).map(k => `<label class="tema"><input type="checkbox" data-tema="${k}"${temasVisibles().includes(k) ? ' checked' : ''}> ${CATS[k].nombre}</label>`).join('')}</div>
    <div class="caja"><h3>Voz</h3>
      <label for="voz">Voz (elegí una de mujer; se elige sola si queda en automática)</label>
      <select id="voz"><option value="">Voz grabada: Tania (recomendada, anda en todos los equipos)</option><option value="auto"${S.voz === 'auto' ? ' selected' : ''}>Voz del equipo, automática${vozActual() ? ' (' + vozActual().name + ')' : ''}</option>
        ${voces.map(v => `<option value="${v.voiceURI.replace(/"/g, '&quot;')}"${v.voiceURI === S.voz ? ' selected' : ''}>${v.name} — ${v.lang}</option>`).join('')}</select>
      <p class="leyenda" id="diagvoz">${diagVoz()}</p>
      ${voces.length ? '' : '<p>⚠️ Este equipo no tiene voces en español. En Android: Ajustes → Administración general (o Idioma y entrada) → Salida de texto a voz → elegir el <b>Motor de texto a voz de Google</b> → ⚙️ → Instalar datos de voz → Español. Si no aparece el motor de Google, instalá “Servicios de voz de Google” desde Play Store.</p>'}
      <p class="leyenda">Velocidad y tono son solo para la voz del equipo.</p><label for="vel">Velocidad</label><input type="range" id="vel" min="0.6" max="1.2" step="0.05" value="${S.vel}">
      <label for="tono">Tono (más alto = más dulce)</label><input type="range" id="tono" min="0.8" max="1.6" step="0.05" value="${S.tono}">
      <button class="btn" data-acc="probar">🔊 Probar</button></div>
    ${Object.entries(CATS).map(([c, C]) => { const cs = catSt(c); return `<div class="caja"><h3>${C.nombre}</h3>
      <div class="nivel">Abiertos: <button class="btn gris" data-acc="menos" data-c="${c}">−</button><b>${cs.abiertos}</b><button class="btn" data-acc="mas" data-c="${c}">+</button> <span>· opciones en pantalla: ${Math.min(cs.opc, cs.abiertos)}</span></div>
      <div class="chips">${C.items.map((it, i) => { const st = itemSt(c, it.id); return `<span class="chip ${estado(c, it, i)}"><b>${c === 'colores' ? `<span style="color:${it.hex === '#ffffff' ? '#aaa' : it.hex}">●</span>` : C.emoji ? it.ej : c === 'formas' ? formaSvg(it.id, it.color) : it.id}</b>${st.ok}✓ ${st.mal}✗</span>`; }).join('')}</div></div>`; }).join('')}
    <div class="caja"><p class="leyenda">Verde: ya lo sabe · Amarillo: aprendiendo · Rojo: le está costando · Gris: todavía no apareció.<br>
      Cuando acierta todo lo abierto (2 veces seguidas a la primera cada uno), se abre el siguiente solo. Si acierta casi siempre, aparecen más opciones a la vez; si se equivoca seguido, vuelven a ser menos.<br>
      Si ya sabe varios, subí "Abiertos" con el +.</p>
      <p class="leyenda"><b>Para que no pueda salir con el botón de inicio</b> (una página web no lo puede bloquear sola): usá <b>Fijar ventanas</b> de Android.<br>
      1) Ajustes → Pantalla de bloqueo y seguridad (o Seguridad / Biometría y seguridad) → Otros ajustes de seguridad → <b>Fijar ventanas</b> → activar (y activar “pedir PIN para soltar”).<br>
      2) Abrí el juego, tocá el botón de apps recientes (el cuadradito o las rayitas) y tocá el <b>alfiler 📌</b> de la ventana del juego (en algunas, el ícono de arriba de la ventana → “Fijar esta app”).<br>
      3) Para soltarla: mantener apretados <b>atrás</b> y <b>recientes</b> a la vez.</p>
      <button class="btn gris" data-acc="salir">🚪 Salir de la app</button>
      <button class="btn rojo" data-acc="borrar">Borrar todo el progreso</button>
      <p class="leyenda">Versión ${VERSION} · Dibujos de emojis: Twemoji (CC-BY 4.0)</p></div>
  </div></div>`);
  app.querySelectorAll('[data-tema]').forEach(ch => ch.onchange = () => {
    const k = ch.dataset.tema;
    if (ch.checked) S.ocultos = S.ocultos.filter(x => x !== k);
    else { if (!S.ocultos.includes(k)) S.ocultos.push(k); }
    guardar();
  });
  $('#nom').oninput = e => { S.nombre = e.target.value.trim(); guardar(); };
  $('#voz').onchange = e => { S.voz = e.target.value; guardar(); hablar(`Hola${S.nombre ? ' ' + S.nombre : ''}, ¡vamos a jugar!`); };
  $('#vel').onchange = e => { S.vel = +e.target.value; guardar(); hablar('¿Dónde está el tres?'); };
  $('#tono').onchange = e => { S.tono = +e.target.value; guardar(); hablar('¿Dónde está el tres?'); };
  alTocar = (a, b) => {
    if (a === 'probar') setTimeout(() => { const d = $('#diagvoz'); if (d) d.innerHTML = diagVoz(); }, 2500);
    if (a === 'probar') hablar(`Hola${S.nombre ? ' ' + S.nombre : ''}. ¿Dónde está el rojo? ¡Muy bien!`);
    if (a === 'mas' || a === 'menos') {
      const c = b.dataset.c, cs = catSt(c);
      cs.abiertos = Math.max(2, Math.min(CATS[c].items.length, cs.abiertos + (a === 'mas' ? 1 : -1)));
      cs.nuevo = null; guardar(); rPadres();
    }
    if (a === 'borrar' && confirm('¿Borrar todo el progreso y los premios? No se puede deshacer.')) {
      const { nombre, voz, vel, tono } = S; localStorage.removeItem(CLAVE); cargar(); Object.assign(S, { nombre, voz, vel, tono }); guardar(); rPadres();
    }
    if (a === 'salir') salirDeVerdad();
  };
}

/* ---------- Que no se salga fácil ---------- */
const instalada = () => matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone;
function pantallaCompleta() {
  const d = document.documentElement;
  if (!document.fullscreenElement && d.requestFullscreen && !instalada()) { try { const p = d.requestFullscreen({ navigationUI: 'hide' }); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
}
let saliendo = false;
// El botón "atrás" de Android navega dentro del juego y nunca saca de la app.
history.replaceState({ base: 1 }, '');
history.pushState({ trampa: 1 }, '');
addEventListener('popstate', () => {
  if (saliendo) return;
  history.pushState({ trampa: 1 }, '');
  if ($('.zoom')) { zoomTok++; callar(); $('.zoom').remove(); return; }
  atras();
});
function salirDeVerdad() {
  saliendo = true;
  if (document.fullscreenElement) { try { const p = document.exitFullscreen(); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
  history.go(-2);
  setTimeout(() => { window.close(); }, 300);
  setTimeout(() => { saliendo = false; }, 1500);
}
// Mantener apretado (para papás).
// Se abre manteniendo apretado 1,5 s o tocando 5 veces seguidas (en algunos Android el "mantener" se corta solo).
function mantener(el, accion, ms = 1500) {
  let tm = null, toques = [], hecho = false;
  const parar = () => { clearTimeout(tm); tm = null; el.classList.remove('cargando'); };
  const dale = () => { if (hecho) return; hecho = true; parar(); accion(); };
  const empieza = e => {
    if (e.cancelable) e.preventDefault();
    if (tm) return;
    el.classList.add('cargando'); tm = setTimeout(dale, ms);
    const ahora = Date.now(); toques = toques.filter(x => ahora - x < 2500); toques.push(ahora);
    if (toques.length >= 5) dale();
  };
  el.addEventListener('touchstart', empieza, { passive: false });
  el.addEventListener('mousedown', empieza);
  el.addEventListener('touchend', e => { if (e.cancelable) e.preventDefault(); parar(); desbloquearVoz(); }, { passive: false });
  el.addEventListener('mouseup', parar);
  el.addEventListener('mouseleave', parar);
}
addEventListener('contextmenu', e => { if (!e.target.closest('.padres')) e.preventDefault(); });
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });
// Que la pantalla no se apague mientras juega.
let candado = null;
async function pedirCandado() { try { if ('wakeLock' in navigator && document.visibilityState === 'visible' && !candado) { candado = await navigator.wakeLock.request('screen'); candado.addEventListener('release', () => { candado = null; }); } } catch (e) { } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pedirCandado(); else callar(); });
addEventListener('pointerdown', () => { pedirCandado(); }, { once: true });

/* ---------- Arranque ---------- */
cargar();
ir({ p: 'inicio' });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
// Si llegó una versión nueva, se recarga sola la próxima vez que esté en el inicio (nunca en medio de un juego).
var hayNueva = false;
if ('serviceWorker' in navigator && navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { hayNueva = true; if (pila.length === 1) location.reload(); });
window.__aj = { S, CATS, registrar, catSt, itemSt, dominado, decir, voces: () => voces, vozActual };
