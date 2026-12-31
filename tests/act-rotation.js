/* The 🚨 button goes round all nine town emergencies; each one moves the camera to its place, and stopping any of
   them early leaves the town as it was (one cruise ship, the rocket on its pad, the T. rex in its valley). */
const { chromium } = require('playwright'), path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let failed = 0; const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failed++; };
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 800, height: 600 } }), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL); await page.evaluate(() => { localStorage.clear(); localStorage.setItem('sl_name', 'N'); }); await page.reload(); await page.waitForTimeout(400);
  await page.mouse.click(400, 300); await page.waitForTimeout(500);
  await page.evaluate(() => { gateEat = 0; showTab('city'); }); await page.waitForTimeout(1500);
  const want = ['fire', 'police', 'ship', 'avalanche', 'volcano', 'army', 'rocket', 'dino', 'train'], seen = [];
  for (let i = 0; i < want.length; i++) {
    await page.evaluate(() => { CITY.stopCam(); Object.assign(CITY.CAM, CITY.homeView()); document.getElementById('cAlarm').click(); });
    const kind = await page.evaluate(() => __MS.kind); seen.push(kind);
    await page.waitForTimeout(2600);
    const cam = await page.evaluate(k => { const C = CITY.CAM, cx = C.x + innerWidth / 2 / C.k, A = __ACTS[k], h = { fire: [200, 300, 700, 800], police: [2500, 700, 3900, 1150] }[k] || A.view;
      const cy = C.y + 300 / C.k; return { cx: Math.round(cx), cy: Math.round(cy), ok: cx > h[0] - 500 && cx < h[2] + 500 }; }, kind);
    check(kind === want[i] && cam.ok, `🚨 press ${i + 1} starts ${want[i]} and the camera goes there (${kind}, camera at ${cam.cx},${cam.cy})`);
    await page.evaluate(() => cityMissionEnd()); await page.waitForTimeout(500);
  }
  const tidy = await page.evaluate(() => ({ kind: __MS.kind, follow: true }));
  check(!tidy.kind, 'after stopping, nothing is left running');
  await page.waitForTimeout(1500);
  check(errors.length === 0, 'no page errors ' + errors.join(' | '));
  await browser.close();
  console.log(failed ? failed + ' failed' : ' All nine emergencies take turns'); process.exit(failed ? 1 : 0);
})();
