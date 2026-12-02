// Print the game's recorded speech corpus as JSON for build-voice-pack.py.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { parse } = require('acorn');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const languages = ['de', 'en', 'nb'];
const localeKeys = new Set([...languages, 'es']);
const lines = Object.fromEntries(languages.map(language => [language, new Set()]));
const speechCalls = new Set(['say', 'sayAt', 'sayBridge', 'photoSay', 'speakFresh', 'speakChained', 'utter']);
const lessonText = new Set(['TABS', 'TRACE_ASK', 'RT', 'JT', 'STORY_Q', 'VC_SAMPLE', 'TRACK_SAY', 'TRACK_YAY', 'WL_YAY']);

function add(language, value) {
  if (!lines[language] || typeof value !== 'string') return;
  const text = value.trim().replace(/\s+/g, ' ');
  if (text.length <= 800 && /[\p{L}\p{N}]/u.test(text) &&
      !/[<>{}=]/.test(text) && !/\.(webp|png|mp3|js)$|^https?:/i.test(text)) {
    lines[language].add(text);
  }
}

function addLiteral(language, node) {
  if (node?.type === 'Literal') add(language, node.value);
  if (node?.type === 'TemplateLiteral' && !node.expressions.length) add(language, node.quasis[0].value.cooked);
  if (node?.type === 'ArrayExpression') node.elements.forEach(entry => addLiteral(language, entry));
}

function collect(node, spoken = false) {
  if (!node || typeof node !== 'object') return;
  spoken ||= node.type === 'CallExpression' && speechCalls.has(node.callee.name) ||
    node.type === 'VariableDeclarator' && lessonText.has(node.id.name);
  if (node.type === 'ObjectExpression') {
    const localized = node.properties.map(property => [property.key?.name ?? property.key?.value, property.value])
      .filter(([key]) => localeKeys.has(key));
    if (localized.length >= 2) localized.forEach(([key, value]) => {
      if (key === 'de' || spoken) addLiteral(key, value);
    });
  }
  if (node.type === 'CallExpression' && node.callee.name === 'L3') {
    const values = node.arguments[0]?.elements;
    if (values?.length >= 3) {
      addLiteral('de', values[0]);
      if (spoken) {
        addLiteral('en', values[1]);
        addLiteral('nb', values[3]);
      }
    }
  }
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(entry => collect(entry, spoken));
    else if (value?.type) collect(value, spoken);
  }
}

async function collectGame() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
    return await page.evaluate(languages => Object.fromEntries(languages.map(language => {
      lang = language;
      const full = language === 'de';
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
        if (full) add(item[language].join(' '), item[language][0]);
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
          if (name && full) add(name.noun, findThat(item));
          if (item.quick?.[language]) add(name.full + '. ' + item.quick[language]);
          if (table === 'body') add(touchPrompt(item));
          if (table === 'pairs') add(item.baby.names[language].full, item.adult.names[language].full);
          add(item.sound?.[language], item.where?.[language]);
          add(...(full ? item.facts || [] : (item.facts || []).slice(0, 1)).map(fact => fact[language]));
        }
      }
      for (const country of full ? COUNTRIES : countryPool(2).map(code=>C_BY[code])) {
        const {np, pl} = cNP(country);
        const name = cName(country);
        const question = pl ? {de:'Wo sind ', en:'Where are ', nb:where}[language] : where;
        const flag = {de:pl ? 'Welche Flagge haben ' : 'Welche Flagge hat ', en:'Which flag belongs to ', nb:'Hvilket flagg har '}[language];
        add(name, name + '!', question + np + '?', flag + np + '?');
        if (full) add(isNow(language, pl) + np + '.');
      }
      for (const item of [...CONTINENTS, ...OCEANS, ...PLANETS, ...SPACE_PLANETS, ...SPACE_PICS]) {
        const [name, fact] = item[language] || [];
        if (name) add(name, capFirst(name) + '!', where + name + '?');
        if (fact) add(name + '. ' + fact);
      }
      const cityLanguage = {de:0, en:1, nb:3}[language];
      add(...STK_AREAS.map(area => area[2][language]));
      for (const entry of Object.values(CITY.ENT)) {
        const name = entry.n[cityLanguage];
        if (!name) continue;
        if (full) add(name, where + name + '?', 'Das ist ' + name + '.');
        if (full || entry.animal) add(capFirst(name) + '!', entry.l?.[cityLanguage]);
      }
      for (const job of JOBS) {
        add(job.need[language]);
        for (const female of [false, true]) {
          add(jName(job, female), jSay(job.help, job, female), jSay(job.use, job, female));
        }
      }
      for (let number = 1; number <= DIG_COST; number++) {
        add({de:`Dir fehlen noch ${number} Punkte`, en:`You need ${number} more points`,
             nb:`Du trenger ${number} poeng til`}[language]);
        if (number <= 5 && language !== 'nb') add(mailAsk(number));
      }
      function dino(target, answer = true) {
        actTarget = target;
        add(actQuestion());
        if (answer) add(stripTags(actAnswerHTML()));
      }
      for (const v of DVERBS) {
        dino({kind:'verb', v, adjs:[]});
        if (full) {
          dino({kind:'neg', v, o:DVERBS[0]}, false);
          dino({kind:'count', v, k:1}, false);
        }
        if (v.imp) dino({kind:'tpr', v}, false);
      }
      for (const a of DADJ) {
        dino({kind:'adj', a});
        dino({kind:'opp', from:a}, false);
      }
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
      return [language, result];
    })), languages);
  } finally {
    await browser.close();
  }
}

async function main() {
  for (const folder of ['js', 'town-audio']) {
    for (const name of fs.readdirSync(path.join(root, folder)).filter(file => file.endsWith('.js'))) {
      collect(parse(fs.readFileSync(path.join(root, folder, name), 'utf8'), { ecmaVersion: 'latest' }));
    }
  }
  for (const [language, values] of Object.entries(await collectGame())) {
    values.forEach(value => add(language, value));
  }
  process.stdout.write(JSON.stringify(Object.fromEntries(languages.map(language => [language, [...lines[language]].sort()]))));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
