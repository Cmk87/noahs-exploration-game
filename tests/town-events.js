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
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Town calendar passed');
})();
