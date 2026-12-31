/* The mountain emergencies (js/city-act-mountain.js): an avalanche on the ski slope, where the rescue dog and taps dig
   out three people, and a rumbling volcano whose lava runs down a stone channel and is cooled by a water bomber and
   by taps. The camera goes there, the taps work, every line exists in de/en/es/nb, and each ends by itself. */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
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
  await page.evaluate(() => { showTab('city'); cityWeather('clear'); });
  await page.waitForTimeout(1000);

  // every line in four languages
  const src = fs.readFileSync(path.resolve(__dirname, '..', 'js', 'city-act-mountain.js'), 'utf8');
  const arrs = [...src.matchAll(/^\s+(\w+):\[('(?:[^'\\]|\\.)*'(?:,'(?:[^'\\]|\\.)*')*)\]/mg)];
  const bad = arrs.filter(m => (m[2].match(/'(?:[^'\\]|\\.)*'/g) || []).length !== 4 || /'\s*'/.test(m[2])).map(m => m[1]);
  check(arrs.length >= 38 && !bad.length, `all ${arrs.length} lines exist in de/en/es/nb ${bad.join(',')}`);

  const run = (kind, tapId, view) => page.evaluate(async ({ kind, tapId, view }) => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), said = [], keep = window.say; window.say = t => said.push(t);
    const started = cityMission(kind, true) !== false && __MS.kind === kind;
    await wait(2200);
    const C = CITY.CAM;
    const cv = document.getElementById('cityCv');
    const r = cv.getBoundingClientRect(), mx = C.x + r.width / 2 / C.k, my = C.y + r.height / 2 / C.k;
    const camOK = mx > view[0] && mx < view[2] && my > view[1] && my < view[3];
    let tapped = 0, waitLine = '';
    for (let i = 0; i < 400 && __MS.kind === kind; i++) {
      const hs = CITY.HITS().filter(h => h.id === tapId);
      if (hs.length && i % 3 === 0) { const h = hs[0]; const n = said.length; CITY.trigger(tapId, h.b, h.b[0] + 2, h.b[1] + 2, h.ref); tapped++; if (said.length > n && !waitLine) waitLine = said[said.length - 1]; }
      await wait(150);
    }
    const tappedEnd = !__MS.kind;
    window.say = keep;
    return { started, camOK, mx, my, tapped, tappedEnd, said, waitLine };
  }, { kind, tapId, view });

  const av = await run('avalanche', 'avsnow', [-1060, -900, -480, -330]);
  check(av.started, 'the avalanche starts');
  check(av.camOK, `the camera flies to the ski slope (${Math.round(av.mx)}, ${Math.round(av.my)})`);
  check(av.tapped >= 3 && av.tappedEnd, `tapping the snow piles digs the people out and it ends (${av.tapped} taps)`);
  check(av.said.some(t => /Lawine/.test(t)) && av.said.some(t => /Hubschrauber/.test(t)) && av.said.some(t => /gerettet/.test(t)), 'it says avalanche, helicopter, and everyone is safe');
  check(['rutscht den Berg', 'Seil herunter', 'mit seiner Nase', 'gefunden', 'Tschüss'].every(w => av.said.some(t => t.includes(w))), 'the narrator tells each step of the avalanche ' + av.said.length + ' lines ' + ['rutscht den Berg', 'Seil herunter', 'mit seiner Nase', 'gefunden', 'Tschüss'].filter(w => !av.said.some(t => t.includes(w))).join(','));

  const vo = await run('volcano', 'lava', [1960, -720, 2980, 60]);
  check(vo.started, 'the volcano rumbles');
  check(vo.camOK, `the camera flies to the volcano (${Math.round(vo.mx)}, ${Math.round(vo.my)})`);
  check(vo.tapped >= 1 && vo.tappedEnd, `tapping the lava cools it and it ends (${vo.tapped} taps)`);
  check(vo.said.some(t => /Vulkan rumpelt/.test(t)) && vo.said.some(t => /Löschflugzeug/.test(t)) && vo.said.some(t => /abgekühlt/.test(t)), 'it says rumble, water bomber, cooled down');
  check(['Vögel', 'raucht', 'Teich', 'Wasser fallen', 'Regenbogen'].every(w => vo.said.some(t => t.includes(w))), 'the narrator tells each step of the volcano ' + vo.said.length + ' lines ' + ['Vögel', 'raucht', 'Teich', 'Wasser fallen', 'Regenbogen'].filter(w => !vo.said.some(t => t.includes(w))).join(','));
  check(av.said.at(-1) !== undefined && vo.said.some(t => /Hurra/.test(t)) && av.said.some(t => /Hurra/.test(t)), 'the success lines are always said');

  // without any taps both end by themselves within a minute
  const self = await page.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), keep = window.say; window.say = () => {};
    const out = {};
    for (const k of ['avalanche', 'volcano']) { const t0 = Date.now(); cityMission(k, true);
      while (__MS.kind === k && Date.now() - t0 < 75000) await wait(250); out[k] = { over: !__MS.kind, s: Math.round((Date.now() - t0) / 1000) }; }
    window.say = keep; return out;
  });
  check(self.avalanche.over && self.avalanche.s <= 70, `the avalanche ends by itself (${self.avalanche.s} s)`);
  check(self.volcano.over && self.volcano.s <= 70, `the volcano ends by itself (${self.volcano.s} s)`);
  check(await page.evaluate(() => CITY.HITS().every(h => h.id !== 'avsnow' && h.id !== 'lava')), 'nothing is left over afterwards');

  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  console.log(failures ? `\n${failures} failed` : '\nall passed');
  process.exit(failures ? 1 : 0);
})();
