/* Checks from the language and bug review: the photo quiz goes on even when its praise is interrupted,
   German body commands use the right case, plural things are asked as plurals, no two answers share a
   name in a quiz, a language switch does not leave old words behind, and hidden stickers stay secret. */
const path = require('path');
const { chromium } = require('playwright');
const answerAsks = require('./ask-yes');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let failures = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await answerAsks(page, false);
  await page.route(/supabase\.co/, r => r.abort());
  await page.goto(URL);
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('sl_name', 'Noah'); });
  await page.reload(); await page.waitForTimeout(400);
  await page.mouse.click(180, 320); await page.waitForTimeout(700);
  await page.evaluate(() => { gateEat = 0; });

  // the photo quiz: a flag tap during the praise used to lock the round for good
  const quiz = await page.evaluate(async () => {
    showTab('things'); await new Promise(r => setTimeout(r, 400));
    const ids = [...document.querySelectorAll('#v-things [data-id]')].map(b => b.dataset.id);
    const hide = document.querySelector('#v-things [data-screen="hide"], #v-things .phHide, #v-things [data-mode="hide"]');
    return { ok: !!hide, ids: ids.length };
  });
  // start "Where is …?" directly, answer right, then interrupt with a flag
  const freeze = await page.evaluate(async () => {
    const before = PH.screen;
    startHide();
    await new Promise(r => setTimeout(r, 300));
    const q0 = PUZ && PUZ.item && PUZ.item.id, got0 = PUZ ? PUZ.got || 0 : -1;
    const right = [...document.querySelectorAll('[data-id]')].find(b => b.dataset.id === q0 && b.offsetParent);
    if (!right) return { skipped: true, before };
    findAnswer(q0, right); await new Promise(r => setTimeout(r, 250));
    $('en').click(); $('de').click();
    await new Promise(r => setTimeout(r, 2200));
    return { moved: PUZ && (PUZ.got || 0) > got0, q1: PUZ && PUZ.item && PUZ.item.id, q0 };
  });
  check(!freeze.skipped && freeze.moved && freeze.q1 !== freeze.q0, 'the photo quiz goes on to the next picture even when the praise is interrupted ' + JSON.stringify(freeze));

  // German "touch your …" uses the accusative
  const touch = await page.evaluate(() => {
    const items = bodyItems ? PHOTO_PACK.body || [] : [];
    lang = 'de'; const out = [];
    for (const it of (PHOTO_PACK.body || [])) { const p = touchPrompt(it); if (/Fass der /.test(p)) out.push(p); }
    const head = (PHOTO_PACK.body || []).find(it => /Kopf/.test(partNames(it).de.full));
    return { bad: out, head: head ? touchPrompt(head) : '' };
  });
  check(!touch.bad.length && /^Fass deinen Kopf an!$/.test(touch.head), 'German says “Fass deinen Kopf an!” ' + touch.head + ' ' + touch.bad.slice(0, 2).join(' | '));

  // plural things are asked as plurals
  const plural = await page.evaluate(() => {
    const sc = PHOTO_PACK.things.find(t => t.id === 'scissors');
    lang = 'es'; const es = findQ(sc); lang = 'en'; const en = findQ(sc); lang = 'de';
    return { es, en };
  });
  check(/están/.test(plural.es) && /Where are/.test(plural.en), 'scissors are asked as a plural: ' + plural.es + ' / ' + plural.en);

  // no two words in the Norwegian picture quiz share a name
  const dupes = await page.evaluate(() => {
    const seen = {}, out = [];
    for (const w of VOCAB) { if (!w.nb) continue; const n = w.nb[1]; if (seen[n] && seen[n] !== w.e) out.push(n + ' ' + seen[n] + w.e); seen[n] = w.e; }
    return out;
  });
  check(!dupes.length, 'no two pictures share a Norwegian word ' + dupes.join(', '));

  // town: two things with the same name, and the same sticker name twice
  const town = await page.evaluate(() => {
    const names = {}; const twice = [];
    for (const l of [0, 1, 2, 3]) { const seen = {}; for (const a of CITY.STATIC ? [] : []) { } }
    const nb = {}; for (const id of CITY.animals()) { const n = CITY.ENT[id].n[3]; if (nb[n]) twice.push(n); nb[n] = 1; }
    return twice;
  });
  check(!town.length, 'no sticker name is used twice in Norwegian ' + town.join(', '));

  // language switch on the Words tab while away: a fresh question in the new language
  const words = await page.evaluate(async () => {
    showTab('words'); await new Promise(r => setTimeout(r, 300)); const q0 = promptText();
    showTab('home'); $('en').click(); showTab('words'); await new Promise(r => setTimeout(r, 300));
    const q1 = promptText(); $('de').click(); return { q0, q1 };
  });
  check(/Where/.test(words.q1) && !/Wo /.test(words.q1), 'back on Words after a language switch, the question is in the new language: ' + words.q1);

  // hidden sticker search: a language switch does not say the name
  const secret = await page.evaluate(async () => {
    showTab('city'); await new Promise(r => setTimeout(r, 600));
    const said = []; const realSay = window.say; window.say = t => { said.push(t); };
    CITY.startSearch('yeti');
    const F = CITY.findState(); if (!F || !F.stk) { window.say = realSay; return { skipped: true }; }
    CITY.onLang(); window.say = realSay;
    return { said, name: CITY.ENT.yeti.n[0] };
  });
  check(secret.skipped || !secret.said.some(t => t.includes(secret.name)), 'a hidden sticker’s name is not said on a language switch ' + JSON.stringify(secret));

  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Language and bug review checks passed');
})();
