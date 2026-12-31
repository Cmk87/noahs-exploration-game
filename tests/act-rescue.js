/* 🚨 The ship rescue and the runaway gold cart (js/city-act-rescue.js): the camera flies there, taps on the
   people / basket, the switch and the gold coins work, each action ends by itself and the town goes back to
   normal (the real cruise ship is shown again, the passenger train runs again), every line exists in four
   languages, and nothing throws. */
const path = require('path');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let failures = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL);
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('sl_name', 'N'); });
  await page.reload(); await page.waitForTimeout(400);
  await page.mouse.click(180, 320); await page.waitForTimeout(600);
  await page.evaluate(() => { showTab('city'); window.__said = []; window.say = t => window.__said.push(t); });
  await page.waitForTimeout(1000);

  const camIn = v => page.evaluate(v => { const c = CITY.CAM, W = innerWidth, H = innerHeight, x = c.x + W / 2 / c.k, y = c.y + H / 2 / c.k;
    return x > v[0] && x < v[2] && y > v[1] - 200 && y < v[3] + 200; }, v);
  const tap = id => page.evaluate(id => { const h = CITY.HITS().find(h => h.id === id); if (!h) return false; CITY.trigger(id, h.b, h.b[0] + 3, h.b[1] + 3, h.ref); return true; }, id);
  const waitFor = async (fn, s) => { for (let i = 0; i < s * 5; i++) { if (await page.evaluate(fn)) return true; await page.waitForTimeout(200); } return false; };

  // ---- the ship ----
  check(await page.evaluate(() => cityMission('ship', true) && __MS.kind === 'ship'), 'the ship rescue starts by hand');
  const sv = await page.evaluate(() => { const x = __MS.d.x; return [x - 300, 1830, x + 300, 2120]; });
  await page.waitForTimeout(2200);
  check(await camIn(sv), 'the camera flies out to the ship');
  check(await page.evaluate(() => !CITY.HITS().some(h => h.id === 'cruise')), 'the real cruise ship is hidden while the rescue runs (only one ship)');
  check(await waitFor(() => CITY.HITS().some(h => h.id === 'rescue'), 6), 'the people on the deck can be tapped');
  check(await waitFor(() => __MS.d && __MS.d.H.ph === 'raise', 20), 'the helicopter lowers the basket and winches someone up');
  const len0 = await page.evaluate(() => __MS.d.H.len);
  await tap('rescue'); await page.waitForTimeout(500);
  const len1 = await page.evaluate(() => __MS.d.H.len);
  check(len1 < len0 - 30, 'tapping pulls the basket up faster (' + Math.round(len0) + ' → ' + Math.round(len1) + ')');
  for (let i = 0; i < 120 && await page.evaluate(() => __MS.kind === 'ship' && __MS.d.ph !== 'cheer'); i++) { await tap('rescue'); await page.waitForTimeout(300); }
  check(await page.evaluate(() => __MS.kind === 'ship' && __MS.d.P.every(p => p.st === 'beach')), 'everyone ends up safe on the beach');
  check(await waitFor(() => !__MS.kind, 25), 'the ship rescue ends by itself');
  // the cruise ship is drawn again (fly to it)
  const back = await page.evaluate(async () => { CITY.stopCam(); CITY.flyTo(CITY.viewOf(2400, 1850, 4000, 2200, 1), 10); await new Promise(r => setTimeout(r, 600)); return CITY.HITS().some(h => h.id === 'cruise'); });
  check(back, 'the real cruise ship sails again afterwards');

  // ---- the runaway gold cart ----
  const shipSaid = await page.evaluate(() => window.__said);
  const narr = ['schief', 'steigt in den Korb', 'nach oben, in den Hubschrauber', 'springen ins Rettungsboot', 'wieder gerade', 'fliegt zum Strand'];
  const heard = narr.filter(w => shipSaid.some(t => t.includes(w)));
  check(heard.length >= 5, 'the narrator tells each step of the ship rescue (' + heard.length + '/' + narr.length + ')');
  check(shipSaid.length === new Set(shipSaid).size, 'no line is said twice');
  await page.evaluate(() => { window.__said = []; });
  check(await page.evaluate(() => cityMission('train', true) && __MS.kind === 'train'), 'the runaway cart starts by hand');
  check(await page.evaluate(() => CITY.TRAIN.leg === 1), 'the passenger train heads back to the town station');
  await page.waitForTimeout(2200);
  check(await camIn([3230, 1100, 3830, 1420]), 'the camera flies to the Wild West railway');
  check(await waitFor(() => __MS.d && __MS.d.ph === 'roll', 5), 'the cart rolls away');
  check(await tap('railswitch'), 'the switch can be tapped');
  check(await page.evaluate(() => !!__MS.d.sw && !__MS.d.auto), 'tapping the switch sets it');
  check(await waitFor(() => __MS.d && __MS.d.ph === 'coins', 25), 'the cart runs into the haystack and the coins fall out');
  const tr = await page.evaluate(() => { const s = CITY.TRAIN; return { far: s.c < 2000 }; });
  check(tr.far, 'the passenger train is far away from the cart');
  for (let i = 0; i < 12; i++) { await tap('goldcoin'); await page.waitForTimeout(150); }
  check(await page.evaluate(() => __MS.kind !== 'train' || __MS.d.got === 7), 'tapping the coins puts them back in the cart');
  check(await waitFor(() => !__MS.kind, 25), 'the runaway cart ends by itself');
  const held = await page.evaluate(() => CITY.TRAIN.leg);
  await page.waitForTimeout(9500);
  check(await page.evaluate(h => CITY.TRAIN.leg !== h || !CITY.TRAIN.dwell, held), 'the passenger train runs again afterwards');

  // ---- it finishes even when nobody taps ----
  await page.evaluate(() => cityMission('train', true));
  check(await waitFor(() => __MS.d && __MS.d.sw && __MS.d.auto, 25), 'without a tap the railway worker pulls the switch');
  check(await waitFor(() => !__MS.kind, 45), 'and it still ends by itself');

  // ---- texts ----
  const said = await page.evaluate(() => window.__said);
  check(said.some(t => /Goldwagen/.test(t)) && said.some(t => /Gold ist wieder/.test(t)), 'the lines are spoken');
  const trHeard = ['Personenzug', 'Abstellgleis', 'Heuhaufen', 'Münze fliegt zurück', 'freuen sich', 'Bahnarbeiter'].filter(w => said.some(t => t.includes(w)));
  check(trHeard.length >= 5, 'the narrator tells each step of the runaway cart (' + trHeard.join(', ') + ')');
  const src = require('fs').readFileSync(path.resolve(__dirname, '..', 'js', 'city-act-rescue.js'), 'utf8');
  const MT = new Function('return ' + src.slice(src.indexOf('const MT=') + 9, src.indexOf('};', src.indexOf('const MT=')) + 1))();
  check(Object.values(MT).every(a => a.length === 4 && a.every(s => typeof s === 'string' && s.length > 1)), 'every line exists in de, en, es and nb (' + Object.keys(MT).length + ' lines)');

  check(errors.length === 0, 'no page errors ' + errors.join(' | '));
  await browser.close();
  console.log(failures ? `\n${failures} check(s) failed` : '\nall act-rescue checks passed');
  process.exit(failures ? 1 : 0);
})();
