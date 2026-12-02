// Sube la versión en todos lados y rearma la lista de archivos del modo sin internet.
// Uso: node herramientas/version.js 8
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), v = process.argv[2];
if (!/^\d+$/.test(v || '')) { console.error('Falta el número de versión'); process.exit(1); }
const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8'), escribir = (f, t) => fs.writeFileSync(path.join(raiz, f), t);
escribir('index.html', leer('index.html').replace(/\?v=\d+/g, '?v=' + v));
escribir('app.js', leer('app.js').replace(/const VERSION = '\d+';/, `const VERSION = '${v}';`));
const emojis = fs.readdirSync(path.join(raiz, 'emoji')).filter(f => f.endsWith('.svg')).map(f => 'emoji/' + f);
let sw = leer('sw.js').replace(/'aprendo-v\d+'/, `'aprendo-v${v}'`).replace(/\?v=\d+/g, '?v=' + v);
sw = sw.replace(/\]\.concat\(\[[^\]]*\]\);/, '].concat(' + JSON.stringify(emojis) + ');');
escribir('sw.js', sw);
console.log('versión', v, '·', emojis.length, 'emojis');
