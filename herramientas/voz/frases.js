// Enumera todas las frases que dice el juego, cortadas por oración (igual que app.js).
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(process.argv[2], 'utf8').split('\n');
const fin = src.findIndex(l => l.startsWith('const ELOGIOS'));
const code = src.slice(0, fin + 1).join('\n') + '\n;({CATS, NUMS, FIGUS, ELOGIOS, may})';
const { CATS, NUMS, FIGUS, ELOGIOS, may } = vm.runInNewContext(code, {});
const eseDe = (C, it) => typeof C.ese === 'function' ? C.ese(it) : C.ese;
const oraciones = t => (t.match(/[^.!?]+[.!?]*/g) || []).map(s => s.trim()).filter(Boolean);
const set = new Set(); const add = t => oraciones(t).forEach(s => set.add(s));
for (const [c, C] of Object.entries(CATS)) {
  add(C.nombre); if (C.intro) add(C.intro);
  for (const it of C.items) {
    add(C.pregunta(it)); add(C.globo(it)); add(C.nuevo(it));
    add(`${eseDe(C, it)} ${C.el(it)}.`);
    add(`¡${may(C.el(it))}!`);
    if (c === 'numeros') { add(it.habla); add(`¡${may(it.habla)}!`); }
    else if (c === 'colores') add(`${may(it.id)}. ¡${may(it.id)} ${it.como}!`);
    else if (c === 'formas') add(`${may(it.art)} ${it.habla}. ¡${may(it.art)} ${it.habla} ${it.como}!`);
    else if (C.emoji) add(`${may(it.art)} ${it.habla}. ¡${may(it.art)} ${it.habla} ${it.hace}!`);
    else add(`La ${it.habla}. ${may(it.habla)}, de ${it.pal}.`);
  }
}
NUMS.slice(1, 11).forEach(add);
ELOGIOS.forEach(add); ['¡Pum!', '¡Sí!', '¡Muy bien!', '¡Bravo!'].forEach(add);
add('¡Ese todavía es una sorpresa! Jugá a buscar para descubrirlo.');
FIGUS.forEach(f => { add(`¡Ganaste ${f.g === 'f' ? 'una' : 'un'} ${f.n}!`); add(`¡${f.g === 'f' ? 'La' : 'El'} ${f.n}!`); });
['¡Mirá todos tus premios!', 'Jugá a buscar para ganar premios.', 'Hola, ¡vamos a jugar!', 'Hola.', '¿Dónde está el tres?', '¿Dónde está el rojo?'].forEach(add);
['¡Ya se abrieron los globos! ¡A jugar!', 'Los globos todavía están cerrados. ¡Jugá a buscar y aprendé cosas nuevas para abrirlos!'].forEach(add);
const lista = [...set];
fs.writeFileSync(process.argv[3], JSON.stringify(lista, null, 0));
console.log(lista.length, 'oraciones,', lista.join(' ').length, 'caracteres');
console.log(lista.slice(0, 8).join(' | '));
