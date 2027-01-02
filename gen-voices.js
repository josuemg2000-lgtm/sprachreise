// Regenera app/voices.json (frases que el servidor acepta). Ejecutar al cambiar lecciones: node gen-voices.js
const vm = require('vm'), fs = require('fs'), crypto = require('crypto');
process.chdir(__dirname);
const ctx = {}; vm.createContext(ctx);
for (const f of ['data.js', 'langs.js', 'advanced.js', 'levels.js', 'nordic.js', 'missions.js'])
  vm.runInContext(fs.readFileSync(f, 'utf8').replace(/^const (UNITS|TALKS|EXTRA|NORDIC|LEVELS|HIGH\w*|ADVANCED|FIRST_ADVANCED|PLACES|RAW|lines)\b/gm, 'var $1').replace(/if \(typeof module.*$/m, ''), ctx);
const hashes = new Set(), add = (l, t) => hashes.add(crypto.createHash('sha256').update(l + '|' + t).digest('hex').slice(0, 16));
const talkLangs = {es: 0, de: 1, en: 2, fr: 3, it: 4};
for (const l of ['de', 'en', 'fr', 'it', 'es']) {
  for (const u of ctx.UNITS) for (const x of [...u.words, ...u.phrases]) add(l, x[l]);
  for (const p of ctx.PLACES) for (const turn of p.turns) for (const s of turn) add(l, s.split('|')[talkLangs[l]]);
  for (const c of ctx.TALKS) for (const turn of c.turns) for (const s of turn) add(l, s.split('|')[talkLangs[l]]);
}
const block = fs.readFileSync('voice.js', 'utf8').match(/const REACTIONS = \{([\s\S]*?)\n\};/)[1];
for (const m of block.matchAll(/\['([^']+)'/g)) add('es', m[1]);
fs.writeFileSync('voices.json', JSON.stringify({h: [...hashes]}));
console.log(hashes.size, 'frases');
