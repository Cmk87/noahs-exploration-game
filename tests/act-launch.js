/* The 🚨 actions in js/city-act-launch.js: the army air show and the rocket launch with a spoken countdown.
   Each starts by hand, the camera flies there, Noah's taps work, and it ends by itself. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let failures = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };

// every text in four languages
{
  const src = fs.readFileSync(path.resolve(__dirname, '..', 'js', 'city-act-launch.js'), 'utf8');
  const MT = eval('(' + src.match(/const MT=(\{[\s\S]*?\});\n/)[1] + ')');
  const NUMS = eval(src.match(/const NUMS=(\[[\s\S]*?\]\]);/)[1]);
  const bad = Object.entries(MT).filter(([, a]) => a.length !== 4 || a.some(t => typeof t !== 'string' || !t.trim())).map(([k]) => k);
  check(!bad.length && Object.keys(MT).length >= 15, 'all texts exist in de, en, es and nb ' + bad.join(','));
  check(NUMS.length === 4 && NUMS.every(l => l.length === 11) && NUMS[0][10] === 'zehn' && NUMS[1][0] === 'zero' && NUMS[2][10] === 'diez' && NUMS[3][10] === 'ti', 'the countdown numbers from ten to zero in four languages');
}

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await page.waitForTimeout(400);
  await page.mouse.click(180, 320); await page.waitForTimeout(600);
  await page.evaluate(() => { showTab('city'); cityWeather && cityWeather('clear'); });
  await page.waitForTimeout(1200);
  const centre = () => page.evaluate(() => { const r = document.getElementById('cityCv').getBoundingClientRect(), C = CITY.CAM; return { x: C.x + r.width / 2 / C.k, y: C.y + r.height / 2 / C.k }; });
  const inside = (c, v) => c.x > v[0] && c.x < v[2] && c.y > v[1] && c.y < v[3];

  // ---- the army air show ----
  await page.evaluate(() => { window.__said = []; window.__at = []; window.__keep = window.say; window.say = t => { __said.push(t); __at.push(performance.now()); }; });
  check(await page.evaluate(() => cityMission('army', true) && __MS.kind === 'army'), 'the army air show starts by hand');
  await page.waitForTimeout(2500);
  check(inside(await centre(), [4700, 850, 5400, 1450]), 'the camera flies to the army base');
  let sawCarrier = false, sawHeart = false, looped = false, tank = false;
  for (let i = 0; i < 300 && await page.evaluate(() => __MS.kind === 'army'); i++) {
    const c = await centre();
    if (c.y > 1850) sawCarrier = true;
    if (c.y < 800 && c.x < 4500) sawHeart = true;
    if (!looped) looped = await page.evaluate(() => { const h = CITY.HITS().find(h => h.id === 'jet' && typeof h.ref === 'string' && h.ref.startsWith('show'));
      if (!h) return false; const k = +h.ref.slice(4); const j = __MS.d.jets[k]; if (j.s < 500) return false;
      CITY.trigger('jet', h.b, (h.b[0] + h.b[2]) / 2, (h.b[1] + h.b[3]) / 2, h.ref); return j.loop >= 0; });
    if (!tank && await page.evaluate(() => __MS.d && __MS.d.ph === 'tank')) tank = await page.evaluate(() => { const h = CITY.HITS().find(h => h.id === 'tank'); if (!h) return false;
      const t0 = __MS.d.lastShot || 0; CITY.trigger('tank', h.b, h.b[0] + 4, h.b[1] + 4); return (__MS.d.lastShot || 0) !== t0 || !!__MS.d.shot1; });
    await page.waitForTimeout(200);
  }
  const army = await page.evaluate(() => ({ over: !__MS.kind, said: __said.slice(), at: __at.slice() }));
  check(sawCarrier, 'the camera goes to the aircraft carrier for the take-off');
  check(sawHeart, 'the camera follows the jets over the town to the heart');
  check(looped, 'tapping a jet makes it fly a loop');
  check(tank, 'the tank can be tapped for confetti');
  check(army.over, 'the air show ends by itself');
  check(['Großes Manöver', 'Flugzeugträger', 'Herz', 'Konfetti', 'Hurra'].every(w => army.said.some(t => t.includes(w))), 'the air show is told out loud ' + army.said.join(' / '));
  const steps = ['laufen aus der Kaserne', 'Flugzeugträger', 'Herz in den Himmel', 'Hurra'].map(w => army.said.findIndex(t => t.includes(w)));
  check(steps.every((v, i) => v >= 0 && (!i || v > steps[i - 1])) && army.said.length >= 8, 'a narrator describes the steps in order (' + army.said.length + ' lines)');
  const gaps = army.at.slice(1).map((t, i) => t - army.at[i]);
  check(gaps.every(g => g > 600), 'narration lines never cut each other off (smallest gap ' + Math.round(Math.min(...gaps)) + ' ms)');
  check(new Set(army.said).size === army.said.length, 'no line is said twice');

  // ---- the rocket launch ----
  await page.evaluate(() => { __said.length = 0; __at.length = 0; });
  check(await page.evaluate(() => cityMission('rocket', true) && __MS.kind === 'rocket'), 'the rocket launch starts by hand');
  await page.waitForTimeout(2500);
  check(inside(await centre(), [3500, 0, 4050, 420]), 'the camera flies to the launch pad');
  const btn = await page.evaluate(() => { const h = CITY.HITS().find(h => h.id === 'control' && h.ref === 'start'); if (!h) return false;
    CITY.trigger('control', h.b, h.b[0] + 4, h.b[1] + 4, h.ref); return __MS.d.ph === 'count'; });
  check(btn, 'the big red START button starts the countdown');
  let top = 0, boosted = false, camTop = 1e9, grand = false;
  for (let i = 0; i < 350 && await page.evaluate(() => __MS.kind === 'rocket'); i++) {
    const c = await centre(); camTop = Math.min(camTop, c.y);
    if (c.x < 3300 && c.y > 250 && c.y < 550) grand = true;
    const r = await page.evaluate(() => { const d = __MS.d; if (!d) return {}; let b = false;
      if (d.ph === 'climb' && d.dy > 300 && !(d.boost > 0)) { const h = CITY.HITS().find(h => h.id === 'rocket' && h.moving); if (h) { CITY.trigger('rocket', h.b, (h.b[0] + h.b[2]) / 2, (h.b[1] + h.b[3]) / 2); b = d.boost > 0; } }
      return { dy: d.dy, b }; });
    top = Math.max(top, r.dy || 0); boosted = boosted || r.b;
    await page.waitForTimeout(200);
  }
  const rk = await page.evaluate(() => ({ over: !__MS.kind, said: __said.slice(), pad: CITY.HITS().some(h => h.id === 'rocket') }));
  const nums = ['zehn', 'neun', 'acht', 'sieben', 'sechs', 'fünf', 'vier', 'drei', 'zwei', 'eins', 'null'];
  const idx = nums.map(n => rk.said.indexOf(n));
  check(idx.every((v, i) => v >= 0 && (i === 0 || v > idx[i - 1])), 'the countdown is spoken from zehn to null, one after the other');
  check(rk.said.includes('Start!') && rk.said.indexOf('Start!') > idx[10], '“Start!” comes after null');
  check(boosted, 'tapping the rocket during the climb gives it a boost');
  check(top > 3100 && camTop < -2500, 'the rocket climbs into space and the camera follows it ' + Math.round(top) + ' ' + Math.round(camTop));
  check(grand, 'the camera comes back down to the cheering visitors');
  check(rk.over, 'the launch ends by itself');
  check(rk.said.some(t => /Weltall/.test(t)) && rk.said.some(t => /Booster/.test(t)), 'boosters and space are told out loud');
  {
    const a = rk.said.indexOf('Achtung, Countdown!'), b = rk.said.indexOf('Start!');
    check(a >= 0 && b - a === 12 && rk.said.slice(a + 1, b).join() === nums.join(), 'nothing is said over the countdown numbers');
    const seq = ['Startrampe', 'Triebwerke', 'Weltall', 'Solarflügel', 'Alle jubeln'].map(w => rk.said.findIndex(t => t.includes(w)));
    check(seq.every((v, i) => v >= 0 && (!i || v > seq[i - 1])), 'the narrator tells the launch step by step: ' + rk.said.join(' / '));
  }
  await page.evaluate(() => { CITY.stopCam(); Object.assign(CITY.CAM, CITY.viewOf(3600, 0, 4000, 400, 1)); });
  await page.waitForTimeout(500);
  check(await page.evaluate(() => CITY.HITS().some(h => h.id === 'rocket')), 'the rocket is back on its pad afterwards');

  // the countdown goes by itself in another language, too
  await page.evaluate(() => { setLang('en'); __said.length = 0; cityMission('rocket', true); });
  for (let i = 0; i < 120 && await page.evaluate(() => !__said.includes('zero')); i++) await page.waitForTimeout(250);
  const en = await page.evaluate(() => __said.slice());
  check(en.includes('ten') && en.includes('zero') && en.indexOf('ten') < en.indexOf('zero'), 'without a tap the English countdown starts by itself: ten … zero');
  await page.evaluate(() => { __MS.kind && (__MS.kind = null); window.say = __keep; setLang('de'); });
  await page.waitForTimeout(500);
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Army air show and rocket launch passed');
})();
