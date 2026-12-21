/* Every photo-book string that exists in German, English and Spanish
   must also exist in Norwegian Bokmål. */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let failures = 0;
let added = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };

function walk(o, where, miss) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.en === 'string' && typeof o.es === 'string' && typeof o.de === 'string') {
    added++;
    if (typeof o.nb !== 'string' || !o.nb.trim()) miss.push(where + ' ' + o.en.slice(0, 40));
  } else if (o.en && o.de && o.es && typeof o.en === 'object' && o.en.full) {
    added++;
    if (!o.nb || typeof o.nb.full !== 'string' || !o.nb.full.trim() || !(/\bbody\b/.test(where) || /^(en|ei|et) /.test(o.nb.full)))
      miss.push(where + ' name ' + o.en.full);
  }
  if (Array.isArray(o)) o.forEach((v, i) => walk(v, where + '[' + i + ']', miss));
  else Object.keys(o).forEach(k => { if (k !== 'nb') walk(o[k], where + '.' + k, miss); });
}

const files = ['animals/animals.json','things/things.json','vehicles/vehicles.json','people/people.json','babies/babies.json','body/body.json','dinos/dinos.json'];
const miss = [];
for (const rel of files) walk(JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8')), rel, miss);
check(miss.length === 0, 'every photo-book string has Norwegian' + (miss.length ? ': ' + miss.slice(0, 6).join(' | ') : ' (' + added + ')'));

const packSrc = fs.readFileSync(path.join(root, 'js/photo-pack.js'), 'utf8');
const pack = JSON.parse(packSrc.slice(packSrc.indexOf('{')).replace(/;\s*$/, ''));
const packMiss = [];
walk(pack, 'photo-pack', packMiss);
check(packMiss.length === 0, 'the packed photo book has the same Norwegian strings');

const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check(sw.includes("const CACHE='explorer-v96';"), 'offline cache is explorer-v96');

const audio = fs.readFileSync(path.join(root, 'js/audio.js'), 'utf8');
check(audio.includes("nb:'nb-NO'") && /pref=L==='nb'\?\['nb','no','nn'\]/.test(audio), 'speech asks for nb-NO, then no, then nn');

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check(/id="nb"[^>]*>\s*<img[^>]+src="flags\/no\.png"/.test(html), 'the language picker has a local Norwegian flag picture');

/* Letter names: Norwegian must not fall back to the English ones ("ay", "bee"). */
const traceSrc = fs.readFileSync(path.join(root, 'js/trace.js'), 'utf8');
const fnSrc = traceSrc.slice(traceSrc.indexOf('function letterName('));
const letterName = new Function(fnSrc.slice(0, fnSrc.search(/\r?\n\}\r?\n/)) + '\n}' + '\nreturn letterName;')();
const want = {a:'a',b:'be',h:'hå',k:'kå',r:'ærr',w:'dobbel-ve',z:'sett','æ':'æ','ø':'ø','å':'å'};
const wrong = Object.entries(want).filter(([c, n]) => letterName(c, 'nb') !== n || letterName(c.toUpperCase(), 'nb') !== n);
check(wrong.length === 0, 'Norwegian letters have Norwegian names' + (wrong.length ? ': ' + wrong.map(([c]) => c + '→' + letterName(c, 'nb')).join(', ') : ''));
check(letterName('h', 'en') === 'aitch' && letterName('h', 'es') === 'hache' && letterName('h', 'de') === 'h', 'other languages keep their letter names');

/* "B som i ball": each letter's picture word must start with that letter. */
const vocab = fs.readFileSync(path.join(root, 'js/vocab.js'), 'utf8');
const lwSrc = vocab.slice(vocab.indexOf('const LETTERWORD='), vocab.indexOf('const NUMWORD='));
const LETTERWORD = new Function(lwSrc + '\nreturn LETTERWORD;')();
const offLetter = [];
for (const [lg, words] of Object.entries(LETTERWORD))
  for (const [c, w] of Object.entries(words)) if (!w[1].toLowerCase().startsWith(c)) offLetter.push(lg + ' ' + c + '→' + w[1]);
check(offLetter.length === 0, 'every letter word starts with its letter' + (offLetter.length ? ': ' + offLetter.join(', ') : ''));

console.log(failures ? `\n${failures} check(s) failed` : '\nNorwegian passed');
process.exit(failures ? 1 : 0);
