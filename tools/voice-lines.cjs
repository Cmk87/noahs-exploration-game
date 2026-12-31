// Print the game's recorded speech corpus as JSON for build-voice-pack.py.
// Every line the app can say in German, English and Norwegian belongs here. Lines that only
// differ in capitals or a closing "!" / "." share one clip (recordedClips() in js/audio.js
// matches them the same way). `node tests/voice-coverage.js` plays the app and lists gaps.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { parse } = require('acorn');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const languages = ['de', 'en', 'nb'];
const localeKeys = new Set([...languages, 'es']);
const lines = Object.fromEntries(languages.map(language => [language, new Set()]));

function add(language, value) {
  if (!lines[language] || typeof value !== 'string') return;
  const text = value.trim().replace(/\s+/g, ' ');
  if (text.length <= 800 && /[\p{L}\p{N}]/u.test(text) &&
      !/[<>{}=]/.test(text) && !/\.(webp|png|mp3|js)$|^https?:|^#[0-9a-f]{3,8}$/i.test(text)) {
    lines[language].add(text);
  }
}

function addLiteral(language, node) {
  if (node?.type === 'Literal') add(language, node.value);
  if (node?.type === 'TemplateLiteral' && !node.expressions.length) add(language, node.quasis[0].value.cooked);
  if (node?.type === 'ArrayExpression') node.elements.forEach(entry => addLiteral(language, entry));
}

let inTown = false;
const isText = node => node?.type === 'Literal' && typeof node.value === 'string' ||
  node?.type === 'TemplateLiteral' && !node.expressions.length;

function collect(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'ObjectExpression') {
    const localized = node.properties.map(property => [property.key?.name ?? property.key?.value, property.value])
      .filter(([key]) => localeKeys.has(key));
    if (localized.length >= 2) localized.forEach(([key, value]) => addLiteral(key, value));
  }
  // The town writes its lines as [German, English, Spanish, Norwegian].
  if (inTown && node.type === 'ArrayExpression' && node.elements.length === 4 && node.elements.every(isText)) {
    addLiteral('de', node.elements[0]);
    addLiteral('en', node.elements[1]);
    addLiteral('nb', node.elements[3]);
  }
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(entry => collect(entry));
    else if (value?.type) collect(value);
  }
}

/* Lines put together while playing: prize games, sticker counts, plurals, spelling. Runs in the page. */
function extras(language, add) {
  const words = item => item[language].join(' ');
  for (const item of PLURALS) {
    for (let n = 1; n <= 4; n++) {
      plMode = {it: item, n};
      add(plQuestion(), plPhrase(item, n));
    }
  }
  plMode = null;
  // two pictures at once: "Where are the cat and the dog?"
  add({de:'Wo sind', en:'Where are', nb:'Finn'}[language], {de:'und', en:'and', nb:'og'}[language]);
  // feeding game
  for (const a of FED_ANI) {
    add(FED_SAY.hungry(a));
    a.eats.forEach(k => add(FED_SAY.yum(a, FED_FOOD[k])));
    for (const b of FED_ANI) if (a !== b && a.fav !== b.fav) add(FED_SAY.two(a, b));
  }
  Object.values(FED_FOOD).forEach(food => add(FED_SAY.no(food)));
  // caterpillar
  for (const it of prizePool(RP_FRUIT)) {
    const n = words(it), pl = rpPl(it);
    add({de:`Hunger! Wo ${pl ? 'sind' : 'ist'} ${n}?`, en:`Yum! Where ${pl ? 'are' : 'is'} ${n}?`, nb:`Nam! ${nbWhere(n)}`}[language],
      {de:`Ja! ${fwCap(n)}! Mmm!`, en:`Yes! ${fwCap(n)}! Yum!`, nb:`Ja! ${fwCap(n)}! Nam!`}[language]);
  }
  // fireworks
  for (const p of FWP) {
    add(p.n[language],
      {de:`Mach ein ${p.a} Feuerwerk!`, en:`Now make a ${p.n.en} one!`, nb:`Lag et ${p.anb} fyrverkeri!`}[language],
      {de:`Ja! ${p.n.de}! Super!`, en:`Yes! ${fwCap(p.n.en)}! Great!`, nb:`Ja! ${fwCap(p.n.nb)}! Supert!`}[language],
      {de:`Mach ein ${p.a} Feuerwerk!`, en:`Make a ${p.n.en} one!`, nb:`Lag et ${p.anb} fyrverkeri!`}[language]);
  }
  // sticker book
  for (let n = 1; n <= CITY.total(); n++) {
    add({de:`Du hast schon ${n} Sticker!`, en:`You have ${n} stickers!`, nb:`Du har ${n} klistremerker!`}[language]);
    if (n <= 10) add({de:`Nur noch ${n} fehlen.`, en:`Only ${n} left.`, nb:`Bare ${n} igjen.`}[language]);
    if (n > 1 && n <= 5) add({de:`Nur noch ${n} Sticker fehlen!`, en:`Only ${n} stickers left!`, nb:`Bare ${n} klistremerker igjen!`}[language]);
    if ([10, 15, 20, 30, 40, 50].includes(n)) add({de:`Noch ${n} Sticker fehlen im Stickerbuch.`,
      en:`${n} stickers still missing from the sticker book.`, nb:`Det mangler fortsatt ${n} klistremerker i albumet.`}[language]);
  }
  for (let r = 2; r <= 10; r++) add({de:`Runde ${r}!`, en:`Round ${r}!`, nb:`Runde ${r}!`}[language]);
  for (const area of STK_AREAS) add({de:'Tipp: ', en:'Hint: ', nb:'Tips: '}[language] + area[2][language] + '!');
  // dinosaurs dug up in the prize game
  for (const d of DINOS) add(d[language][0], d[language][0] + '. ' + d[language][1]);
  for (let n = 2; n < DINOS.length; n++) add({de:`Noch ${n} Dinos fehlen.`, en:`${n} dinosaurs still to find.`, nb:`${n} dinosaurer igjen.`}[language]);
  add({de:`Alle ${DINOS.length} Dinos sind im Museum!`, en:`All ${DINOS.length} dinosaurs are in the museum!`, nb:`Alle ${DINOS.length} dinosaurene er på museet!`}[language]);
  // spelling: the pieces of a word already pushed together, and "M wie Maus"
  for (const groups of Object.values(RWORDS[language])) {
    for (const entry of groups) {
      const parts = rword(entry).parts.map(p => p.say);
      for (let i = 0; i < parts.length; i++) for (let j = i + 2; j <= parts.length; j++) add(parts.slice(i, j).join(''));
    }
  }
  for (const [letter, entry] of Object.entries(LETTERWORD[language] || {})) {
    const link = {de:' wie ', en:' for ', nb:' som i '}[language];
    add(letterSpoken(letter) + link + entry[1], entry[1],
      (language === 'nb' ? letterName(letter, 'nb') : letter.toUpperCase()) + link + entry[1]);
  }
  // first sounds: "F wie" + "Fuchs", for every word of the listening game
  for (const letter of FIRST_OK) {
    add({de:`${letter.toUpperCase()} wie`, en:`${letter.toUpperCase()} for`, nb:`${letterName(letter, 'nb')} som i`}[language]);
  }
  for (const item of VOCAB) if (firstLetter(item, language)) add(item[language][1]);
  NUMWORD[language].forEach(word => add(word));
  // writing: the praise says the word; the road says where it went
  for (const v of PHOTO_PACK.vehicles) add(TRACK_YAY[language] + ' ' + v.names[language].noun);
  // numbers & time (js/numbers.js): the same ranges as its rounds
  const said = text => add(text.charAt(0).toUpperCase() + text.slice(1));
  for (const k of ['count', 'more', 'less', 'right']) add(NUM_TXT[k][language]);
  for (let n = 1; n <= 10; n++) {
    add(Array.from({length: n}, (_, i) => numWord(i + 1)).join(', ') + '!');
    said(numFill(NUM_TXT.find[language], {n: numWord(n)}));
    for (let b = 1; b < n; b++) {
      said(numFill(NUM_TXT.plus[language], {a: numWord(n - b), b: numWord(b)}));
      if (n >= 3 && n <= 9 && b <= 4) said(numFill(NUM_TXT[b === 1 ? 'minus1' : 'minus'][language], {a: numWord(n), b: numWord(b)}));
      if (n <= 8 && n - b <= 3) for (const k of ['isMore', 'isLess']) said(numFill(NUM_TXT[k][language], {a: numWord(n), b: numWord(b)}));
    }
  }
  for (let h = 1; h <= 12; h++) {
    add(hourWords(h, language) + '!');
    said(numFill(CLOCK_Q[language], {h: hourWords(h, language)}));
  }
  for (let i = 0; i < 7; i++) {
    const day = dayName(new Date(2026, 0, 5 + i), language), next = dayName(new Date(2026, 0, 6 + i), language);
    add(day, numFill(TODAY_TXT[language], {d: day, m: next}));
    for (const k of ['find', 'isToday', 'after', 'before']) said(numFill(WK[k][language], {d: day}));
  }
  for (const k of ['today', 'tomorrow', 'yesterday']) add(WK[k][language]);
  for (let h = 1; h <= 12; h++) {
    add(halfWords(h, language) + '!');
    said(numFill(CLOCK_Q[language], {h: halfWords(h, language)}));
  }
  // the year: months, the year now and next
  for (let m = 0; m < 12; m++) {
    const month = monthName(m, language);
    add(month);
    for (const k of ['find', 'nowM', 'after', 'before', 'season']) said(numFill(YR[k][language], {m: month}));
  }
  for (let y = 2025; y <= 2032; y++) add(String(y), numFill(YR.nowY[language], {y}));
  for (const k of ['month', 'year', 'next']) add(YR[k][language]);
  for (const part of [...DAYPARTS, ...SEASONS]) add(part.n[language] + '!', ...part.q.map(q => q[language]));
  add(SEASON_NOW[language]);
  // free play with the dino, three to six words at once ("the happy small" + "young" + "wet dino" + "is singing"):
  // pieces, because the whole sentences are far too many. Whole phrases with up to two words are recorded above.
  const chips = [['happy','sad','angry','scared','surprised','tired','hungry','sick'], ['small','big'], ['old','young'],
    ['wet'], ['dirty','clean'], ['red','blue','yellow','green']].map(keys => keys.map(DA));
  const bare = adjs => nounPhrase(adjs, false).split(' ').slice(1).join(' ');   // without "the"
  const cut = text => text.split(' ').slice(0, -1).join(' ');                   // without "dino"
  const all = chips.flat();
  for (const a of all) {
    add(cut(bare([a])), bare([a]));
    for (const b of all) if (a.dim !== b.dim) add(cut(nounPhrase([a, b], false)));   // both orders of wet and dirty
  }
  for (const age of chips[2]) for (const x of [...chips[3], ...chips[4]]) add(cut(bare([age, x])));
  // jobs: the teacher's letters
  for (const letter of 'abcdefghijklmnopqrstuvwxyz') add(TASKS.teacher.go[language] + ' ' + letterSpoken(letter));
}

async function collectGame() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
    await page.evaluate(source => { window.extras = eval('(' + source + ')'); }, extras.toString());
    return await page.evaluate(languages => Object.fromEntries(languages.map(language => {
      lang = language;
      const result = [];
      const add = (...text) => result.push(...text);
      const where = language === 'de' ? 'Wo ist ' : language === 'nb' ? 'Hvor er ' : 'Where is ';
      add({de:'Willkommen in der Stadt! Tippe auf alles.', en:'Welcome to the town! Tap on anything.',
           nb:'Velkommen til byen! Trykk på hva du vil.'}[language]);
      add({de:'Hallo! Wollen wir das Abenteuer starten?',en:'Hi! Shall we start the adventure?',nb:'Hei! Skal vi starte eventyret?'}[language]);
      add({de:'Hallo! Dein Abenteuer heute hast du schon geschafft.',en:"Hi! You already did today's adventure.",nb:'Hei! Du har allerede gjort dagens eventyr.'}[language]);
      add(...WRITE_WORDS.map(word=>word[language]));
      for (const item of VOCAB) {
        target = item;
        targets = [item];
        add(item[language][1], promptText());
        add(item[language].join(' '), promptText().replace('?', ''));
        if (language === 'de') add(item.de[0]);
        if (language === 'de') add('Der, die oder das… ' + item.de[1] + '?');
      }
      for (const letter of [...BASE, 'ä', 'ö', 'ü', 'ß', 'æ', 'ø', 'å', ...DIGITS]) {
        add(letterSpoken(letter));
        if (!DIGITS.includes(letter)) {
          earFirst = letter;
          add(firstQ());
        }
      }
      if (RSYL[language]) {
        for (const consonant of RSYL[language].c) {
          add(consonant, ...RSYL[language].v.map(vowel => consonant + vowel));
        }
      }
      for (const groups of Object.values(RWORDS[language])) {
        for (const entry of groups) {
          const word = rword(entry);
          add(word.text, ...word.parts.map(part => part.say));
        }
      }
      for (const table of ['animals', 'people', 'vehicles', 'body', 'things', 'dinos', 'pairs']) {
        for (const item of PHOTO_PACK[table] || []) {
          const name = item.names?.[language];
          if (name) add(name.full, findQ(item));
          if (name) add(name.noun, findThat(item));
          if (item.quick?.[language]) add(name.full + '. ' + item.quick[language]);
          if (table === 'body') add(touchPrompt(item));
          if (table === 'pairs') add(item.baby.names[language].full, item.adult.names[language].full);
          add(item.sound?.[language], item.where?.[language]);
          add(...(item.facts || []).map(fact => fact[language]));
        }
      }
      for (const country of COUNTRIES) {
        const {np, pl} = cNP(country);
        const name = cName(country);
        const question = pl ? {de:'Wo sind ', en:'Where are ', nb:where}[language] : where;
        const flag = {de:pl ? 'Welche Flagge haben ' : 'Welche Flagge hat ', en:'Which flag belongs to ', nb:'Hvilket flagg har '}[language];
        add(name, name + '!', question + np + '?', flag + np + '?');
        add(isNow(language, pl) + np + '.');
      }
      for (const item of [...CONTINENTS, ...OCEANS, ...PLANETS, ...SPACE_PLANETS, ...SPACE_PICS]) {
        const [name, fact] = item[language] || [];
        if (name) add(name, language === 'nb' ? nbWhere(name) : where + name + '?', isNow(language, false) + name + '.');
        if (fact) add(name + '. ' + fact);
      }
      const cityLanguage = {de:0, en:1, nb:3}[language];
      add(...STK_AREAS.map(area => area[2][language]));
      for (const entry of Object.values(CITY.ENT)) {
        const name = entry.n[cityLanguage];
        if (!name) continue;
        add(name, where + name + '?', isNow(language, false) + name + '.', entry.l?.[cityLanguage]);
      }
      for (const job of JOBS) {
        add(job.need[language]);
        for (const female of [false, true]) {
          add(jName(job, female), jSay(job.help, job, female), jSay(job.use, job, female),
            (female ? JT.isAf : JT.isA)[language].replace('{P}', jName(job, female)));
        }
      }
      for (let number = 1; number <= DIG_COST; number++) {
        add({de:`Dir fehlen noch ${number} Punkte`, en:`You need ${number} more points`,
             nb:`Du trenger ${number} poeng til`}[language]);
        if (number <= 5) add(mailAsk(number));
      }
      function dino(target, answer = true) {
        actTarget = target;
        add(actQuestion());
        if (answer) add(stripTags(actAnswerHTML()));
      }
      for (const v of DVERBS) {
        dino({kind:'verb', v, adjs:[]});
        dino({kind:'neg', v, o:DVERBS[0]}, false);
        for (let k = 1; k <= 5; k++) dino({kind:'count', v, k});
        if (v.imp) dino({kind:'tpr', v}, false);
      }
      for (const a of DADJ) {
        dino({kind:'adj', a});
        dino({kind:'opp', from:a}, false);
        add(aW(a));
      }
      for (const [x, y] of [['big','small'],['happy','sad'],['wet','dry'],['dirty','clean'],['old','young'],['fast','slow'],['loud','quiet'],['strong','weak']]) {
        dino({kind:'opp', a:DA(x), from:DA(y)});
        dino({kind:'opp', a:DA(y), from:DA(x)});
      }
      // Dino sentences with adjectives have thousands of combinations: record "the little red dino"
      // and "is jumping!" and let recordedClips() put them side by side.
      const sets = [[]];
      for (const a of DADJ) {
        sets.push([a]);
        for (const b of DADJ) if (DADJ.indexOf(a) < DADJ.indexOf(b) && a.dim !== b.dim) sets.push([a, b]);
      }
      const finder = {de:'Finde ', en:'Find ', nb:'Finn '}[language];
      for (const adjs of sets) add(nounPhrase(adjs, false), finder + nounPhrase(adjs, true));
      for (const v of DVERBS) {
        add(vW(v));
        if (language === 'de') add(v.de[0], 'der ' + v.de[1], 'Er ' + (v.dn || v.de[0] + ' nicht'), 'er ' + v.de[0]);
        if (language === 'en') add('is ' + v.en, 'that is ' + v.en, 'It is not ' + v.en, 'it is ' + v.en);
        if (language === 'nb') add(nbAction(v), 'som ' + nbAction(v), 'Den ' + nbNegation(v), 'den ' + nbAction(v));
      }
      for (const p of Object.values(PREPS)) add(p[language]);

      for (const [obj, location] of Object.entries(POBJ)) {
        for (const p of location.preps) dino({kind:'prep', p, obj});
      }
      for (const def of ADJ) {
        for (const word of def[language]) dino({kind:'obj', word, def});
      }
      STORY = {v:[]};
      STORY_GROUPS.forEach((group, i) => {
        for (const key of group) {
          STORY.v[i] = DVERBS.find(verb => verb.k === key);
          add(storyLine(i));
        }
      });
      extras(language, add);
      return [language, result];
    })), languages);
  } finally {
    await browser.close();
  }
}

/* One clip for "the car", "The car!" and "The car.", keeping the wording that already has one. */
function share(language) {
  const key = text => text.toLowerCase().replace(/[.!…,;:–—„“”«»"]/g, ' ').replace(/\s+/g, ' ').trim();
  const read = file => {
    try { const s = fs.readFileSync(path.join(root, file), 'utf8'); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); }
    catch { return {}; }
  };
  const recorded = {...read('voice-pack/index.js')[language], ...(language === 'de' ? read('town-audio/index.js') : {})};
  const kept = new Map();
  for (const text of [...lines[language]].sort((a, b) => (b in recorded) - (a in recorded) || (a < b ? -1 : 1))) {
    if (!kept.has(key(text))) kept.set(key(text), text);
  }
  const needed = [...kept.values()].sort();
  return process.argv.includes('--missing') ? needed.filter(text => !(text in recorded)) : needed;
}

async function main() {
  for (const folder of ['js', 'town-audio']) {
    for (const name of fs.readdirSync(path.join(root, folder)).filter(file => file.endsWith('.js') && file !== 'lock.js')) {
      inTown = name.startsWith('city');
      collect(parse(fs.readFileSync(path.join(root, folder, name), 'utf8'), { ecmaVersion: 'latest' }));
    }
  }
  for (const [language, values] of Object.entries(await collectGame())) {
    values.forEach(value => add(language, value));
  }
  const result = Object.fromEntries(languages.map(language => [language, share(language)]));
  if (process.argv.includes('--missing')) {   // after changing any text: which lines still need a recording?
    for (const language of languages) {
      console.log(`${language}: ${result[language].length} lines without a recording`);
      result[language].forEach(text => console.log('   ' + text));
    }
    if (languages.some(language => result[language].length)) process.exitCode = 1;
    return;
  }
  process.stdout.write(JSON.stringify(result));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
