// Genera tablero/index.html a partir del banco v2 y de los videos que haya en carpetas.
//   videos/NN-nombre.mp4  -> video de la idea NN del banco
//   hechos/*.mp4          -> videos que ya existían
const fs = require('fs'), path = require('path');
const raiz = __dirname;
const banco = fs.readFileSync(path.join(raiz, '../explicativos/BANCO-DE-50-IDEAS-v2.txt'), 'utf8').split('\n');

const SEMANAS = [
  { n: 1, ideas: [1, 2, 4, 27, 23, 42, 43] },
  { n: 2, ideas: [5, 6, 9, 26, 30, 37, 44] },
  { n: 3, ideas: [3, 10, 11, 28, 34, 36, 45] },
  { n: 4, ideas: [12, 14, 17, 29, 35, 39, 46] },
];

const ideas = {};
let tipo = '', actual = null, campo = null;
for (const l of banco) {
  const t = l.match(/^(REGALO|EXPLICACI[ÓO]N|CASO|SERIE)\b.*\(\d+ ideas?\)/);
  if (t) { tipo = t[1]; actual = null; continue; }
  const m = l.match(/^(\d+)\. (.+)$/);
  if (m) { actual = ideas[+m[1]] = { n: +m[1], tipo, titulo: m[2].replace('★', '').trim(), ia: m[2].includes('★'), titular: '', mostrar: '', cta: '' }; campo = null; continue; }
  if (!actual) continue;
  const s = l.trim();
  if (s.startsWith('Titular:')) { actual.titular = s.slice(8).trim().replace(/^"|"$/g, ''); campo = 'titular'; }
  else if (s.startsWith('Mostrar:')) { actual.mostrar = s.slice(8).trim(); campo = 'mostrar'; }
  else if (s.startsWith('Comenta ')) { actual.cta = s; campo = 'cta'; }
  else if (s && campo && !s.startsWith('=')) actual[campo] += ' ' + s;
}

const listar = (d) => fs.existsSync(path.join(raiz, d)) ? fs.readdirSync(path.join(raiz, d)).filter(f => /\.(mp4|mov)$/i.test(f)) : [];
const videos = listar('videos');
for (const f of videos) { const m = f.match(/^(\d+)/); if (m && ideas[+m[1]]) ideas[+m[1]].video = 'videos/' + f; }
const hechos = listar('hechos').map(f => ({ archivo: 'hechos/' + f, nombre: f.replace(/\.(mp4|mov)$/i, '').replace(/-/g, ' ') }));
const mezcla = Object.values(ideas).filter(i => !SEMANAS.some(s => s.ideas.includes(i.n)));

const datos = JSON.stringify({ semanas: SEMANAS, ideas, hechos, otras: mezcla.map(i => i.n) });
const plantilla = fs.readFileSync(path.join(raiz, 'plantilla.html'), 'utf8');
fs.writeFileSync(path.join(raiz, 'index.html'), plantilla.replace('/*DATOS*/', 'const DATOS = ' + datos.replace(/</g, '\\u003c') + ';'));
console.log(`Tablero listo: ${Object.keys(ideas).length} ideas, ${videos.length} videos de ideas, ${hechos.length} ya hechos -> tablero/index.html`);
