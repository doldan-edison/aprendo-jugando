// Sube la versión en todos lados y rearma la lista de archivos del modo sin internet.
// Uso: node herramientas/version.js 8
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), v = process.argv[2];
if (!/^\d+$/.test(v || '')) { console.error('Falta el número de versión'); process.exit(1); }
const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8'), escribir = (f, t) => fs.writeFileSync(path.join(raiz, f), t);
escribir('index.html', leer('index.html').replace(/\?v=\d+/g, '?v=' + v));
escribir('app.js', leer('app.js').replace(/const VERSION = '\d+';/, `const VERSION = '${v}';`));
const emojis = fs.readdirSync(path.join(raiz, 'emoji')).filter(f => f.endsWith('.svg')).map(f => 'emoji/' + f);
const fotos = [];
fs.readdirSync(path.join(raiz, 'fotos')).forEach(t => fs.readdirSync(path.join(raiz, 'fotos', t)).filter(f => f.endsWith('.webp')).forEach(f => fotos.push('fotos/' + t + '/' + f)));
let sw = leer('sw.js').replace(/'aprendo-v\d+'/, `'aprendo-v${v}'`).replace(/\?v=\d+/g, '?v=' + v);
sw = sw.replace(/\]\.concat\(\[[^\]]*\]\);/, '].concat(' + JSON.stringify(emojis.concat(fotos).concat(['voz/indice.json'])) + ');');
const voz = fs.readdirSync(path.join(raiz, 'voz')).filter(f => f.endsWith('.mp3')).sort((a, b) => parseInt(a) - parseInt(b)).map(f => 'voz/' + f);
sw = sw.replace(/const VOZ = [[^]]*];/, 'const VOZ = ' + JSON.stringify(voz) + ';');
escribir('sw.js', sw);
console.log('versión', v, '·', emojis.length, 'emojis ·', fotos.length, 'fotos ·', voz.length, 'grabaciones');
