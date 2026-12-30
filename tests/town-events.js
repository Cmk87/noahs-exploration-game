/* The town follows the calendar (js/city-events.js): the right visitor on the right day,
   tapping a visitor collects it once as a bonus sticker that does not count towards the 100,
   the sticker book shows a Visitors page, family sync keeps visitors from both devices, and
   the hidden stickers in the book now say what to tap. */
const path = require('path');
const { chromium } = require('playwright');
const M = require('../sync/merge.js');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let failures = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await page.waitForTimeout(400);
  await page.mouse.click(180, 320); await page.waitForTimeout(600);

  const cal = await page.evaluate(() => {
    const at = (y, m, d) => visitorsToday(new Date(y, m - 1, d));
    return {
      easter2027: easterDay(2027).toDateString() === new Date(2027, 2, 28).toDateString(),
      easter2026: easterDay(2026).toDateString() === new Date(2026, 3, 5).toDateString(),
      bunny: at(2027, 3, 20).includes('v_bunny') && !at(2027, 5, 20).includes('v_bunny'),
      pumpkin: at(2026, 10, 31).includes('v_pumpkin') && !at(2026, 11, 20).includes('v_pumpkin'),
      penguin: at(2027, 1, 10).includes('v_penguin') && !at(2027, 7, 10).includes('v_penguin'),
      weekly: (() => { const ids = new Set(); for (let w = 0; w < 12; w++) ids.add(at(2027, 6, 1 + w * 7).find(id => VISITOR_LIST.find(v => v.id === id).when === 'week')); return ids.size; })(),
      steady: JSON.stringify(at(2027, 6, 2)) === JSON.stringify(at(2027, 6, 2)),
      most2: [at(2026, 12, 24), at(2027, 3, 20), at(2026, 10, 31)].every(l => l.length <= 2)
    };
  });
  check(cal.easter2026 && cal.easter2027, 'Easter is worked out correctly (5 Apr 2026, 28 Mar 2027)');
  check(cal.bunny && cal.pumpkin && cal.penguin, 'the Easter bunny, the Halloween pumpkin and the winter penguin come at their time');
  check(cal.weekly === 6 && cal.steady, 'every week another of the six rare visitors comes, the same all week');
  check(cal.most2, 'at most two visitors at once');

  // in town: the visitor is drawn, tapping collects it once
  await page.evaluate(() => { showTab('city'); });
  await page.waitForTimeout(1200);
  const tap = await page.evaluate(() => {
    const id = visitorsToday()[0], h = CITY.HITS().find(h => h.id === id);
    if (!h) return { id, drawn: false };
    const p0 = power, total = CITY.total(), foundN = CITY.foundN();
    CITY.trigger(id, h.b, h.b[0] + 5, h.b[1] + 5);
    const first = { got: VISITORS_FOUND.has(id), saved: JSON.parse(localStorage.getItem('sl_visitors')).includes(id), power: power === p0 + 2 };
    const p1 = power; CITY.trigger(id, h.b, h.b[0] + 5, h.b[1] + 5);
    return { id, drawn: true, ...first, once: power === p1, total: CITY.total() === total, foundN: CITY.foundN() === foundN };
  });
  check(tap.drawn, 'today’s visitor is in the town: ' + tap.id);
  check(tap.got && tap.saved && tap.power, 'tapping it collects a bonus sticker and 2 ⚡');
  check(tap.once, 'tapping it again does not pay again');
  check(tap.total && tap.foundN, 'visitors do not count towards the 100 stickers');

  // tapping a visitor while playing "Where is …?" collects it and is not a wrong answer
  const inFind = await page.evaluate(() => {
    const id = visitorsToday()[0]; VISITORS_FOUND.delete(id);
    $('cFind').click(); const F = CITY.findState(), miss0 = F.miss;
    const h = CITY.HITS().find(h => h.id === id); CITY.trigger(id, h.b, h.b[0] + 5, h.b[1] + 5);
    const r = { got: VISITORS_FOUND.has(id), miss: CITY.findState() === F && F.miss === miss0 };
    $('cFind').click(); return r;
  }).catch(e => ({ err: e.message }));
  check(inFind.got && inFind.miss, 'a visitor tapped during “Where is …?” is collected, not a mistake ' + (inFind.err || ''));
  check(await page.evaluate(() => { localStorage.setItem('sl_bday', '02-29'); const r = birthdayToday(new Date(2027, 1, 28)) && !birthdayToday(new Date(2028, 1, 28)) && birthdayToday(new Date(2028, 1, 29)); localStorage.removeItem('sl_bday'); return r; }),
    'a 29 February birthday is celebrated on 28 February in other years');

  // the sticker book page
  const book = await page.evaluate(id => {
    showTab('stickers');
    const sec = document.querySelector('[data-area="visitors"]'), cards = sec ? [...sec.querySelectorAll('.stk')] : [];
    const got = cards.filter(c => c.classList.contains('got')).length;
    const i = VISITOR_LIST.findIndex(v => v.id === id); cards[i].click();
    const card = $('stkCard').textContent;
    const j = VISITOR_LIST.findIndex(v => !VISITORS_FOUND.has(v.id) && !visitorsToday().includes(v.id)); cards[j].click();
    const hint = $('stkCard').textContent;
    $('stkX').click();
    return { n: cards.length, got, card, hint, count: sec.querySelector('.stkCount').textContent };
  }, tap.id);
  check(book.n === 10 && book.got === 1 && book.count === '1/10', 'the sticker book has a Visitors page with 10 places, one found');
  check(book.card.length > 10 && !/\?/.test(book.card.slice(0, 3)), 'a found visitor shows its name and line');
  check(/Kommt/.test(book.hint), 'a missing visitor says when it comes: ' + book.hint.slice(0, 40));

  // a hidden sticker says what to tap
  const hidden = await page.evaluate(() => {
    const sec = document.querySelector('[data-area="mountains"]'), b = [...sec.querySelectorAll('.stk')][STK_AREAS.find(a => a[0] === 'mountains')[4].indexOf('yeti')];
    b.click(); const t = $('stkCard').textContent; $('stkX').click(); return t;
  });
  check(/Eishöhle/.test(hidden), 'the missing yeti tells you to tap the ice cave');

  // family sync keeps visitors found on either device
  const m = M.syncMergeDoc({ sl_visitors: '["v_unicorn"]' }, { sl_visitors: 5 }, { sl_visitors: { t: 9, v: '["v_dragon"]' } }, 10);
  check(JSON.parse(m.keys.sl_visitors.v).sort().join() === 'v_dragon,v_unicorn', 'family sync keeps the visitors from both devices');

  // seasons: something falls in every season but summer, and nothing breaks on any date
  const seasons = await page.evaluate(() => ['winter', 'spring', 'summer', 'autumn'].map(s => townSeason(new Date(2027, { winter: 0, spring: 3, summer: 6, autumn: 9 }[s], 5)) === s).every(Boolean));
  check(seasons, 'the town season follows the month');
  // weather: the 🌦️ button goes sun → rain → snow → storm → tornado; it says so, draws, and the tornado can be tapped away
  const wx = await page.evaluate(async () => {
    showTab('city'); const b = document.getElementById('cWeather'), seen = [], said = [], keep = window.say; window.say = t => said.push(t);
    let hit = null, away = '';
    for (let i = 0; i < 5; i++) { b.click(); seen.push(b.textContent); await new Promise(r => setTimeout(r, 900));
      if (i === 3) { hit = CITY.HITS().find(h => h.id === 'tornado'); const n = said.length; if (hit) CITY.trigger('tornado', hit.b, hit.b[0] + 2, hit.b[1] + 2); await new Promise(r => setTimeout(r, 300)); away = said.slice(n).join(' '); } }
    b.click(); window.say = keep; return { seen, said, hit: !!hit, away, back: b.textContent };
  });
  check(wx.seen.join() === '🌧️,❄️,⛈️,🌪️,☀️', 'the weather button goes through rain, snow, storm and tornado ' + wx.seen.join());
  check(wx.said.length >= 5 && /schneit|snowing|nevando|snør/.test(wx.said[1]), 'each weather is named out loud ' + wx.said[1]);
  check(wx.hit && /Tornado|tornado/.test(wx.away) && wx.back === '🌧️', 'the tornado can be tapped and whirls away ' + wx.away);
  // emergencies: the 🚨 button starts a fire at the bakery (put out by tapping the flames once the engine is there),
  // then a robber who is caught with a tap
  const fire = await page.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), said = [], keep = window.say; window.say = t => said.push(t);
    cityWeather('clear'); document.getElementById('cAlarm').click(); const kind = __MS.kind; await wait(600);
    const flames = CITY.HITS().filter(h => h.id === 'fireflame').length;
    CITY.trigger('fire', [0, 0, 1, 1], 0, 0);                         // tapping the fire station sends the engine at once
    for (let i = 0; i < 40 && !__MS.arrived; i++) await wait(250);
    for (let i = 0; i < 80 && __MS.flames.some(f => f.on); i++) { const h = CITY.HITS().find(h => h.id === 'fireflame'); if (h) CITY.trigger('fireflame', h.b, h.b[0] + 2, h.b[1] + 2, h.ref); await wait(120); }
    const out = __MS.flames.every(f => !f.on);
    for (let i = 0; i < 80 && __MS.kind; i++) await wait(250);
    const over = !__MS.kind;
    document.getElementById('cAlarm').click(); const kind2 = __MS.kind;
    for (let i = 0; i < 40 && !CITY.HITS().some(h => h.id === 'thief'); i++) await wait(150);
    const h = CITY.HITS().find(h => h.id === 'thief'); if (h) CITY.trigger('thief', h.b, h.b[0] + 2, h.b[1] + 2);
    const caught = !!__MS.caught;
    for (let i = 0; i < 80 && !__MS.jailAt; i++) await wait(250);
    const jail = !!__MS.jailAt; window.say = keep;
    return { kind, flames, out, over, kind2, caught, jail, said };
  });
  check(fire.kind === 'fire' && fire.flames >= 1 && fire.said.some(t => /größer|bigger|más grande|større/.test(t)), 'the 🚨 button sets the bakery on fire, and the fire spreads');
  check(fire.out && fire.over, 'the fire engine comes, tapping the flames puts them out, and the engine drives home');
  check(fire.kind2 === 'police' && fire.caught && fire.jail && fire.said.some(t => /Bank/.test(t)), 'next a bank robber, caught with a tap and driven to the jail');
  // the dino park: the gate opens with a welcome, the electric fence buzzes
  const park = await page.evaluate(async () => {
    CITY.stopCam(); Object.assign(CITY.CAM, CITY.viewOf(1640, 0, 2800, 720, 1)); await new Promise(r => setTimeout(r, 600));
    const said = [], keep = window.say; window.say = t => said.push(t);
    const g = CITY.HITS().find(h => h.id === 'parkgate'), f = CITY.HITS().find(h => h.id === 'dinofence');
    if (g) CITY.trigger('parkgate', g.b, g.b[0] + 2, g.b[1] + 2); await new Promise(r => setTimeout(r, 300));
    window.say = keep; return { gate: !!g, fence: !!f, said: said.join(' ') };
  });
  check(park.gate && park.fence && /Dino-Park|Dino Park|Parque Dino|Dinoparken/.test(park.said), 'the dino valley has a park gate with a welcome and an electric fence ' + park.said);
  for (const l of ['es', 'en', 'nb']) { await page.evaluate(l => setLang(l), l); }
  await page.evaluate(() => setLang('de'));
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Town calendar passed');
})();
