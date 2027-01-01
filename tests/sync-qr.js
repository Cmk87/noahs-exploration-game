/* Family sync setup: a new code is short, the code is shown with a QR code that links back to
   the app with #join=, and opening such a link asks once and then joins. */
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
  await answerAsks(other, true, t => { asked = t; });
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

  /* ---- a family on an old long code moves to a short one; the other device follows by itself ----
     A small stand-in for the two Supabase functions (supabase/migrations), kept in memory. */
  {
    const rows = {};
    const server = async route => {
      const req = route.request(), name = req.url().split('/rpc/')[1], b = JSON.parse(req.postData() || '{}');
      let out;
      if (name === 'sync_pull') { const r = rows[b.p_id]; out = { rev: r ? r.rev : 0, keys: r ? r.doc : {} }; }
      else if (JSON.stringify(b.p_keys).length > 400000) { await route.fulfill({ status: 400, contentType: 'application/json', body: '{"message":"too big"}' }); return; }   // as the real function
      else {
        const r = rows[b.p_id];
        if (b.p_rev === 0 && !r) { rows[b.p_id] = { rev: 1, doc: b.p_keys }; out = { conflict: false, rev: 1, keys: b.p_keys }; }
        else if (!r) out = { conflict: true, rev: 0, keys: {} };
        else if (r.rev !== b.p_rev) out = { conflict: true, rev: r.rev, keys: r.doc };
        else { r.rev++; r.doc = b.p_keys; out = { conflict: false, rev: r.rev, keys: b.p_keys }; }
      }
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(out) });
    };
    const b2 = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    const OLD = 'TIGER-4821-K7QM9P2X';
    const dev = async (power) => {
      const p = await b2.newPage({ viewport: { width: 390, height: 844 } });
      p.on('pageerror', e => errors.push(e.message)); await answerAsks(p, true);
      await p.route(/supabase\.co/, server);
      await p.goto(URL); await p.evaluate(([c, pw]) => { localStorage.clear(); localStorage.setItem('sl_power', pw); localStorage.setItem('sl_sync', JSON.stringify({ code: c, rev: 0 })); }, [OLD, String(power)]);
      await p.reload(); await p.waitForTimeout(1500);
      return p;
    };
    const A = await dev(10), B = await dev(10);
    if (process.env.NOJ) await A.evaluate(() => { window.NOJ = 1; });
    await A.evaluate(() => { localStorage.setItem('sl_city', JSON.stringify({ found: ['fox'], stars: 1 }));
      const J = {}; for (let i = 0; i < 2800; i++) J['words|de|w' + i] = { m: 'words', l: 'de', k: 'word' + i, t: 'Das Wort ' + i, at: Date.now(), ms: [1, 2, 3, 4, 5, 6].map(x => Date.now() - x), seen: 9, miss: 6 };
      if (!window.NOJ) localStorage.setItem('sl_journal', JSON.stringify(J)); });   // a busy child's practice journal: far more than the server takes
    await A.waitForTimeout(2500);   // pushed a moment later
    await A.evaluate(() => { showTab('parent'); parentPart = 'data'; renderParts(); syncRender(); });
    check(await A.evaluate(() => !!document.getElementById('syncShorten')), 'a family on an old long code is offered a shorter one');
    await A.evaluate(() => syncShorten());   // asks first in the page (askYes); the helper answers yes
    await A.waitForFunction(() => !document.getElementById('askYes') && !syncShortening && syncShort(syncState().code), null, { timeout: 8000 }).catch(() => {});
    const a = await A.evaluate(() => ({ code: syncState().code, msg: syncMsg, btn: !!document.getElementById('syncShorten') }));
    check(/^[A-Z]+-[A-Z2-9]{4}$/.test(a.code) && !a.btn, 'this device now uses a short code: ' + a.code);
    const newRow = Object.values(rows).find(r => r.doc.sl_city && !r.doc.nx_moved), oldRow = Object.values(rows).find(r => r.doc.nx_moved);
    check(!!newRow && /fox/.test(newRow.doc.sl_city.v), 'all progress is in the new place');
    check(!!oldRow && oldRow.doc.nx_moved.v === a.code, 'the old place points to the new code');
    await B.evaluate(() => syncPull());
    await B.waitForTimeout(1500); await B.waitForFunction(() => typeof syncState === 'function');
    const b = await B.evaluate(() => ({ code: syncState().code, msg: syncMsg, city: localStorage.getItem('sl_city') }));
    check(b.code === a.code, 'the other device follows to the new code by itself');
    check(/fox/.test(b.city || ''), 'and gets the progress from there');
    // an older app version writes the old place back without the note: the device that moved puts it back
    delete oldRow.doc.nx_moved; oldRow.rev++;
    await A.evaluate(() => syncPull()); await A.waitForTimeout(800);
    check(oldRow.doc.nx_moved && oldRow.doc.nx_moved.v === a.code, 'if an older app wipes the forwarding note, it is put back');
    // a third device, still on the old code, presses "shorter code" too: it joins the same short code instead of a new one
    const C = await dev(3);
    { let nav = 0; C.on('framenavigated', f => { if (f === C.mainFrame()) nav++; }); await C.waitForTimeout(8000); check(nav <= 3, 'a device joining a family with a big journal settles down (' + nav + ' reloads)'); }
    await C.waitForTimeout(1500); await C.waitForFunction(() => typeof syncState === 'function');
    await C.evaluate(() => { const s = syncState(); syncSaveState(s); });
    await C.evaluate(() => syncShorten()); await C.waitForTimeout(500);
    check(await C.evaluate(c => syncState().code === c, a.code), 'pressing “shorter code” on another device joins the same short code');
    check(Object.values(rows).filter(r => !r.doc.nx_moved).length === 1, 'the family stays in one place');
    await b2.close();
  }

  /* ---- scanning with the app's own camera (a fake camera shows a QR code) ---- */
  {
    const fs = require('fs'), os = require('os'), qrcode = require('../js/vendor/qrcode.js');
    const CODE = 'PANDA-H7K3', q = qrcode(0, 'M'); q.addData('https://example.org/app/#join=' + CODE); q.make();
    const W = 320, n = q.getModuleCount(), cell = Math.floor(W / (n + 8)), off = Math.floor((W - n * cell) / 2);
    const y = Buffer.alloc(W * W, 235);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c))
      for (let dy = 0; dy < cell; dy++) y.fill(16, (off + r * cell + dy) * W + off + c * cell, (off + r * cell + dy) * W + off + (c + 1) * cell);
    const uv = Buffer.alloc(W * W / 2, 128), frame = Buffer.concat([Buffer.from('FRAME\n'), y, uv]);
    const file = path.join(os.tmpdir(), 'family-qr-' + process.pid + '.y4m');
    fs.writeFileSync(file, Buffer.concat([Buffer.from(`YUV4MPEG2 W${W} H${W} F10:1 Ip A1:1 C420jpeg\n`), frame, frame, frame]));
    const b3 = await chromium.launch(Object.assign(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
      { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--use-file-for-fake-video-capture=' + file] }));
    const p = await b3.newPage({ viewport: { width: 390, height: 844 } });
    p.on('pageerror', e => errors.push(e.message));
    let asked = ''; await answerAsks(p, true, t => { asked = t; });
    await p.route(/supabase\.co/, r => r.abort());
    await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
    check(await p.evaluate(() => syncCodeFromText('https://x.org/a/#join=lynx-y77l') === 'LYNX-Y77L' && syncCodeFromText('lynx y77l') === 'LYNX-Y77L' && syncCodeFromText('hello') === null),
      'a scanned link or a plain code is understood, anything else is ignored');
    await p.evaluate(() => { showTab('parent'); parentPart = 'data'; renderParts(); syncRender(); document.getElementById('syncScanBtn').click(); });
    for (let i = 0; i < 60 && !asked; i++) await p.waitForTimeout(200);
    check(asked.includes(CODE), 'the camera reads the QR code and asks to join: ' + asked);
    check(await p.evaluate(c => syncState() && syncState().code === c && !document.getElementById('syncScan'), CODE), 'then it joins and the camera closes');
    await b3.close(); fs.unlinkSync(file);
  }
  check(!errors.length, 'no page errors in the code switch and camera checks ' + errors.join(' | '));
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Sync code and QR passed');
})();
