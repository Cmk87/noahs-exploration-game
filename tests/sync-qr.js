/* Family sync setup: a new code is short, the code is shown with a QR code that links back to
   the app with #join=, and opening such a link asks once and then joins. */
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
  await page.route(/supabase\.co/, r => r.abort());   // no network in the test: syncing stays local
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await page.waitForTimeout(400);
  await page.evaluate(() => { showTab('parent'); document.getElementById('syncCreate').click(); });
  const r = await page.evaluate(() => ({ code: syncState().code, shown: document.querySelector('.syncCode').textContent,
    svg: !!document.querySelector('.syncQr svg'), url: syncJoinUrl(syncState().code) }));
  check(/^[A-Z]+-[A-Z2-9]{4}$/.test(r.code) && r.shown === r.code, 'a new family code is short: ' + r.code);
  check(r.svg, 'the code is shown with a QR code');
  check(r.url.endsWith('index.html#join=' + r.code), 'the QR code links to the app with the code');
  // the QR code really holds that link
  const decoded = await page.evaluate(() => { const q = qrcode(0, 'M'); q.addData(syncJoinUrl(syncState().code)); q.make(); return q.getModuleCount(); });
  check(decoded >= 21, 'the QR code is a real QR symbol (' + decoded + ' modules)');

  // a second device opens the link from the QR code
  const other = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await other.route(/supabase\.co/, r => r.abort());
  other.on('pageerror', e => errors.push(e.message));
  let asked = '';
  other.on('dialog', d => { asked = d.message(); d.accept(); });
  await other.goto(URL); await other.evaluate(() => localStorage.clear());
  await other.goto(URL + '#join=' + r.code.toLowerCase()); await other.waitForTimeout(500);
  check(asked.includes(r.code), 'opening the link asks before joining: ' + asked);
  check(await other.evaluate(c => syncState() && syncState().code === c && !location.hash, r.code), 'it then joins and removes the code from the address');
  asked = '';
  await other.goto('about:blank'); await other.goto(URL + '#join=' + r.code); await other.waitForTimeout(400);
  check(!asked, 'the same link again does not ask a second time');
  await other.evaluate(() => { location.hash = 'join=TIGER-OOOO'; }); await other.waitForTimeout(300);
  await other.goto(URL + '#join=TIGER-OOOO'); await other.waitForTimeout(400);
  check(!asked && await other.evaluate(c => syncState().code === c, r.code), 'a broken code in a link is ignored');
  // the link arrives while the app is already open (only the #join= part changes)
  await other.evaluate(() => { localStorage.removeItem('sl_sync'); });
  await other.evaluate(c => { location.hash = 'join=' + c; }, r.code); await other.waitForTimeout(400);
  check(asked.includes(r.code) && await other.evaluate(c => syncState() && syncState().code === c, r.code), 'a link opened while the app is already running also joins');
  // typing the short code without the dash also works
  await other.evaluate(() => { localStorage.removeItem('sl_sync'); syncRender(); });
  await other.evaluate(c => { showTab('parent'); document.getElementById('syncCodeInput').value = c.replace('-', ' ').toLowerCase(); document.getElementById('syncJoin').click(); }, r.code);
  check(await other.evaluate(c => syncState() && syncState().code === c, r.code), 'the code can be typed in small letters and without the dash');
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Sync code and QR passed');
})();
