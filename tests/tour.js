/* First-run quick guide (js/tour.js): shows once on a new device, steps through to the parent
   gear, is not shown again, is skipped on a device that already has progress, and can be
   reopened from the parent section. */
const path = require('path');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let failures = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };
const start = async page => { await page.reload(); await page.waitForTimeout(500); await page.mouse.click(180, 320); await page.waitForTimeout(900); };

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => { window.TOUR_TEST = 1; });
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await start(page);
  check(await page.evaluate(() => !!document.getElementById('tour') && activeTab === 'home'), 'a new device gets the guide after the start screen');
  const seen = [];
  check(await page.evaluate(() => tourList.length === 12 && tourList[11].name), 'without a saved name the guide ends by asking for it');
  for (let i = 0; i < 11; i++) {
    seen.push(await page.evaluate(() => {
      const s = tourList[tourIdx], el = s.el && document.querySelector(s.el), r = el && el.getBoundingClientRect();
      return { i: tourIdx, el: s.el || null, visible: !s.el || !!(r && r.width && r.top >= 0 && r.bottom <= innerHeight) };
    }));
    await page.click('#tour .tour-next'); await page.waitForTimeout(150);
  }
  check(seen.every((s, i) => s.i === i && s.visible), 'every step points at something on screen');
  check(seen[10].el === '#gearBtn', 'the parent gear comes after the main parts');
  check(await page.evaluate(() => getComputedStyle(document.querySelector('#tour .tour-name')).display !== 'none'), 'the name step has a text box');
  await page.fill('#tour .tour-name', 'Lina');
  await page.click('#tour .tour-next'); await page.waitForTimeout(300);
  check(await page.evaluate(() => kidName === 'Lina' && localStorage.getItem('sl_name') === 'Lina' && /Lina/.test(document.getElementById('homeHello').textContent)), 'a typed name is saved and the home screen greets the child');
  check(await page.evaluate(() => !document.getElementById('tour') && localStorage.getItem('nx_tour_seen') === '1'), 'finishing closes it and remembers it on this device');
  check(await page.evaluate(() => !SyncMerge.syncIsProgress('nx_tour_seen')), 'the flag is not synced');
  await start(page);
  check(await page.evaluate(() => !document.getElementById('tour')), 'the second start has no guide');
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('sl_power', '5'); });
  await start(page);
  check(await page.evaluate(() => !document.getElementById('tour')), 'a device that already has progress gets no guide');
  await page.evaluate(() => { kidName = 'Noah'; showTab('parent'); renderParent(); });
  check(await page.evaluate(() => document.getElementById('pNameTitle').textContent === 'Name des Kindes'), 'the name field has a neutral label');
  await page.evaluate(() => document.getElementById('tourAgain').click());
  await page.waitForTimeout(500);
  check(await page.evaluate(() => !!document.getElementById('tour') && activeTab === 'home'), 'parents can open it again from the settings');
  check(await page.evaluate(() => tourList.length === 11), 'with a name saved, the name step is left out');
  for (const l of ['es', 'en', 'nb', 'de']) {
    await page.evaluate(l => { lang = l; tourShow(0); }, l);
    check(await page.evaluate(l => document.querySelector('#tour .tour-t').textContent === TOUR_STEPS[0].t[l] && TOUR_STEPS.every(s => s.t[l] && s.b[l]) && tourList.length, l), 'texts in ' + l);
  }
  await page.click('#tour .tour-skip');
  check(await page.evaluate(() => !document.getElementById('tour')), 'skip closes it');
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Quick guide passed');
})();
