/* 🚨 THE T. REX GETS OUT (js/city-act-dino.js): the alarm, the T. rex pushes the gate open and stomps into the jungle,
   the rangers lure it home with steaks (Noah throws more with a tap), the gate slams shut, and the action ends.
   Run:  NODE_PATH=/opt/node-tools/node_modules node tests/act-dino.js */
const path = require('path');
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
  await page.evaluate(() => { showTab('city'); });
  await page.waitForTimeout(1200);

  const r = await page.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), said = [], keep = window.say; window.say = t => said.push(t);
    const out = { said };
    if (window.cityWeather) cityWeather('clear');
    out.registered = typeof cityMission === 'function';
    out.started = cityMission('dino', true) !== false && __MS.kind === 'dino';
    const d = () => __MS.d || {};
    // the valley's jeep ride can't start while the T. rex is out, and there is only one T. rex
    CITY.trigger('dinojeep', [0, 0, 1, 1], 0, 0);
    await wait(2200);
    const C = CITY.CAM, cx = C.x + innerWidth / 2 / C.k, cy = C.y + innerHeight / 2 / C.k;
    out.cam = [Math.round(cx), Math.round(cy)];
    out.camOk = cx > 2080 && cx < 2600 && cy > 280 && cy < 720;
    out.oneRex = CITY.HITS().filter(h => h.id === 'trex' && h.ref !== 'near').length === 1;
    out.noJeepHit = !CITY.HITS().some(h => h.id === 'dinojeep');
    // the gate opens, the T. rex goes out into the jungle, the camera follows it
    let maxY = 0, camFollow = true;
    for (let i = 0; i < 160 && d().ph !== 'lure' && __MS.kind === 'dino'; i++) {
      await wait(250); maxY = Math.max(maxY, d().y || 0);
      const C2 = CITY.CAM, x2 = C2.x + innerWidth / 2 / C2.k, y2 = C2.y + innerHeight / 2 / C2.k;
      if (i % 8 === 7 && Math.hypot(x2 - d().x, y2 - d().y) > 420) camFollow = false;
    }
    out.opened = !!d().opened; out.maxY = Math.round(maxY); out.lure = d().ph === 'lure'; out.camFollow = camFollow;
    out.jeepHit = CITY.HITS().some(h => h.id === 'rangerjeep');
    out.prints = (d().prints || []).length;
    // Noah throws steaks: tap the T. rex, the jeep, and next to the T. rex
    const s0 = d().s; let taps = 0;
    for (let i = 0; i < 40 && d().ph === 'lure'; i++) {
      const ids = ['trex', 'rangerjeep', 'trex'], id = ids[i % 3];
      const h = CITY.HITS().find(h => h.id === id && (i % 3 === 2 ? h.ref === 'near' : h.ref !== 'near'));
      if (h) { CITY.trigger(id, h.b, h.b[0] + 4, h.b[1] + 4, h.ref); taps++; }
      await wait(400);
    }
    out.taps = taps; out.noahSteaks = d().taps || 0; out.walkedHome = (d().s || 0) < s0;
    for (let i = 0; i < 160 && __MS.kind === 'dino'; i++) await wait(250);
    out.over = !__MS.kind;
    out.jeepBack = !CITY.HITS().some(h => h.id === 'rangerjeep');
    window.say = keep; return out;
  });
  console.log('  camera', r.cam, 'deepest y', r.maxY, 'taps', r.taps, 'steaks by Noah', r.noahSteaks, 'prints', r.prints);
  check(r.registered && r.started, 'cityMission("dino") starts the T. rex action');
  check(r.camOk, 'the camera flies to the dino park ' + r.cam);
  check(r.oneRex && r.noJeepHit, 'there is only one T. rex, and the explorer jeep ride is paused');
  check(r.opened && r.maxY > 700, 'the T. rex pushes the gate open and stomps down the jungle trail');
  check(r.camFollow, 'the follow camera stays on the T. rex');
  check(r.prints > 5, 'it leaves footprints');
  check(r.lure && r.jeepHit, 'the rangers come in their jeep and start throwing steaks');
  check(r.noahSteaks >= 2 && r.walkedHome, 'taps throw more steaks and the T. rex follows them home');
  check(r.over && r.jeepBack, 'the gate shuts, the T. rex burps, the action ends');
  check(r.said.length >= 5, 'it is spoken: ' + r.said.length + ' lines');

  // all texts in four languages, and the action ends by itself when nobody taps
  const auto = await page.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), keep = window.say, said = [];
    window.say = t => said.push([performance.now(), t]);
    const t0 = performance.now(); cityMission('dino', true);
    for (let i = 0; i < 400 && __MS.kind === 'dino'; i++) await wait(250);
    // speech never piles up: each line gets roughly the time it needs before the next one starts
    let tight = 0; for (let i = 1; i < said.length; i++) if (said[i][0] - said[i - 1][0] < 600 + said[i - 1][1].length * 50) tight++;
    window.say = keep; return { over: !__MS.kind, secs: Math.round((performance.now() - t0) / 1000), said: said.map(s => s[1]), tight };
  });
  check(auto.over && auto.secs <= 80, 'it also ends by itself, in ' + auto.secs + ' s');
  console.log('  narrated:', auto.said.length, 'lines'); auto.said.forEach(t => console.log('    · ' + t));
  check(auto.said.length >= 10, 'a narrator describes each step (' + auto.said.length + ' lines)');
  check(auto.said.some(t => /Warnlampen|warning lamps|luces de alarma|Varsellampene/.test(t)) && auto.said.some(t => /schnüffelt|sniffs|Olfatea|snuser/.test(t)), 'the narrator tells about the lamps, the gate and the sniffing');
  check(auto.said.some(t => /Geschafft|Hooray|Lo logramos|Hurra/.test(t)) && auto.said.some(t => /Rülps|Burp|Buarp|Rap/.test(t)), 'the success line and the burp are always said');
  check(auto.tight === 0, 'no line is cut off by the next one (' + auto.tight + ' too close)');
  const src = require('fs').readFileSync(path.resolve(__dirname, '..', 'js', 'city-act-dino.js'), 'utf8');
  const arrays = src.match(/\[('[^']*',){3}'[^']*'\]/g) || [];
  check(arrays.length >= 22 && arrays.every(a => a.split("','").length === 4), 'every text has de/en/es/nb (' + arrays.length + ')');
  check(errors.length === 0, 'no page errors ' + errors.join(' | '));
  await browser.close();
  console.log(failures ? `\n${failures} check(s) failed` : '\nall dino action checks passed');
  process.exit(failures ? 1 : 0);
})();
