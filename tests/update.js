/* A new version reaches an open app, the next question is loaded ahead, and only real stickers count. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process'), assert = require('assert');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const asked = [];

/* The change of version is tested in a browser without any tool attached: a debugger keeps the background worker busy
   and with it the old version. The page drives itself (this script is added to index.html) and reports by POST. */
function drive(MODE, V) {
  const report = t => fetch('/report', { method: 'POST', body: t }), wait = ms => new Promise(r => setTimeout(r, ms));
  addEventListener('error', e => report('ERROR ' + e.message));
  // watch for the update screen from the very start: on a fast machine the update can be over before 'load'
  const watch = setInterval(() => { if (typeof BOOT === 'undefined') return; if (BOOT.mode === 'check') sessionStorage.sawCheck = 1; if (BOOT.mode === 'update' && !BOOT.off) { sessionStorage.sawUpdate = 1; clearInterval(watch); } }, 10);
  addEventListener('load', async () => {
    const n = +(sessionStorage.n || 0); sessionStorage.n = n + 1;
    await report('load ' + n + ' version ' + V);
    if (V === 2) { await wait(200); if (MODE === 'open') await report(sessionStorage.sawUpdate ? 'boot update' : sessionStorage.sawCheck && gate.style.display !== 'none' ? 'boot check, switched on the start screen' : 'no boot check'); if (MODE === 'home') await report('after ' + (gate.style.display === 'none' && activeTab === 'home' ? 'home' : 'gate')); return report('DONE'); }
    if (n === 0) { while (!navigator.serviceWorker.controller) await wait(50); await wait(300); if (newVersion) report('ERROR the first visit counts as an update');
      if (MODE === 'open') await fetch('/publish', { method: 'POST' });   // published while the app was closed
      location.reload(); return; }
    if (n > 1) return report('ERROR restarted without the new version');
    if (MODE === 'start') return fetch('/publish', { method: 'POST' }).then(() => versionReg.update());
    if (MODE === 'open') { for (let i = 0; i < 200; i++) { if (sessionStorage.sawUpdate || BOOT.mode === 'update' && !BOOT.off) return; await wait(25); } return report('ERROR no update on the loading screen'); }
    if (MODE === 'home') { gate.click(); await wait(100); gateEat = 0; showTab('home'); await fetch('/publish', { method: 'POST' }); versionReg.update(); return; }
    gate.click(); await wait(100); gateEat = 0; showTab('ride'); await wait(100); showTab('words'); newRound();   // the old version is busy
    await fetch('/publish', { method: 'POST' }); showTab('parent');
    while (!newVersion) await wait(20);
    await wait(600);
    if (!$('pNew').offsetHeight) report('ERROR no notice in the parent section');
    await report('button'); $('pNewGo').click();
  });
}
function changeVersion(mode) {
  return new Promise((done, fail) => {
    let version = 1, child; const log = [], profile = fs.mkdtempSync(path.join(os.tmpdir(), 'update-'));
    const end = error => { clearTimeout(timer); child.kill(); srv.close(); srv.closeAllConnections(); if (error) fail(new Error(mode + ': ' + error + '\n' + log.join('\n'))); else done(log); };
    const srv = http.createServer((q, r) => {
      if (q.method !== 'POST') return serve(q, r, version, `<script>(${drive})('${mode}',${version})</script>`);
      let b = ''; q.on('data', d => { b += d; }).on('end', () => {
        r.end('ok'); if (q.url === '/publish') { version = 2; return; }
        log.push(b); if (b.startsWith('ERROR')) end(b); else if (b === 'DONE') end();
      });
    });
    const timer = setTimeout(() => end('the new version never took over'), 40000);
    srv.listen(0, () => { child = spawn(chromium.executablePath(), ['--headless', '--no-sandbox', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--window-size=390,844', `http://localhost:${srv.address().port}/`], { stdio: 'ignore' }); });
  });
}
function serve(q, r, version, extra) {
  let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html';
  if (f.endsWith('.mp3')) asked.push(f.slice(1));
  fs.readFile(path.join(root, f), (e, b) => {
    if (!e && f === '/sw.js') b = Buffer.from(b.toString().replace(/const CACHE='explorer-v\d+'/, "const CACHE='explorer-v9999" + version + "'"));
    if (!e && f === '/index.html' && extra) b = Buffer.from(b.toString().replace('</head>', () => extra + '</head>'));
    r.writeHead(e ? 404 : 200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); r.end(e ? '' : b);
  });
}
const server = http.createServer((q, r) => serve(q, r, 1));
(async () => {
  await new Promise(done => server.listen(0, done));
  const url = 'http://localhost:' + server.address().port + '/', browser = await chromium.launch();
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } }), errors = [];
    context.on('weberror', e => errors.push(e.error().message));
    const page = await context.newPage(); await page.goto(url);
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    assert.equal(await page.evaluate(() => newVersion), false, 'the very first visit is not an update');

    // the next question is loaded before its round starts, and it is the one that is asked
    await page.reload(); await page.click('#gate'); await page.evaluate(() => { setLang('de', $('de')); showTab('ride'); });
    await page.waitForFunction(() => !!AHEAD['find:v']);
    const next = await page.evaluate(() => ({ id: AHEAD['find:v'].it.id, clips: recordedClips(findQ(AHEAD['find:v'].it), 'de') }));
    for (let i = 0; i < 50 && !next.clips.every(c => asked.includes(c)); i++) await page.waitForTimeout(100);
    assert(next.clips.length && next.clips.every(c => asked.includes(c)), 'the next question is not loaded ahead ' + JSON.stringify([next, asked]));
    assert.equal(await page.evaluate(() => { CB['find:v'] = []; findRound(); return PUZ.item.id; }), next.id, 'the question prepared is not the one asked');
    for (const tab of ['words', 'ear', 'jobs']) {
      const ok = await page.evaluate(t => { showTab(t); for (let i = 0; i < 6; i++) { ({ words: newRound, ear: newEarRound, jobs: jobRound })[t](); if (Object.keys(AHEAD).some(k => k.startsWith(t))) return true; } return false; }, tab);
      assert(ok, 'nothing prepared in ' + tab);
    }

    // an old name in the save is no sticker
    assert.deepEqual(await page.evaluate(() => { CITY.FOUND.clear(); CITY.FOUND.add('cat'); CITY.FOUND.add('no-such-animal'); showTab('stickers'); return [CITY.foundN(), $('stkHead').textContent.includes(': 1 von')]; }), [1, true]);

    // the four parts of the parent section show every box exactly once
    await page.evaluate(() => showTab('parent'));
    const seen = await page.evaluate(() => (gateEat = 0, ['progress', 'time', 'voice', 'data'].flatMap(k => {
      document.querySelector('.pPart[data-part=' + k + ']').click();
      return [...document.querySelectorAll('#parent .panel:not(#pNew)')].flatMap((p, i) => p.classList.contains('pHide') ? [] : [i]);
    })));
    assert.equal(seen.length, new Set(seen).size);
    assert.equal(seen.length, await page.evaluate(() => document.querySelectorAll('#parent .panel:not(#pNew)').length), 'a box is in no part');

    assert.deepEqual(errors, []);
    const logs = await Promise.all([changeVersion('play'), changeVersion('start'), changeVersion('open'), changeVersion('home')]);
    assert(logs[0].includes('button') && !logs[1].includes('button'));
    // a slow machine may run out of the 3.5 s check, then it switches on the start screen instead; either way it is the new version, untouched
  assert(logs[2].includes('boot update') || logs[2].includes('boot check, switched on the start screen'), 'opening the app brings the new version by itself: ' + logs[2].join(' | '));
  if (!logs[2].includes('boot update')) console.log('  (the update check ran out of time here, the app switched on the start screen)');
    assert(logs[3].includes('after home'), 'a new version on the home screen switches by itself and comes back home: ' + logs[3].join(' | '));

    // the loading screen counts every script of the page, and is gone once the app is ready
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.equal(+/BOOT_SCRIPTS=(\d+)/.exec(html)[1], (html.match(/<script src=/g) || []).length, 'BOOT_SCRIPTS in index.html must match the number of script files');
    await page.reload(); await page.waitForTimeout(1500);
    assert.equal(await page.evaluate(() => getComputedStyle($('boot')).display), 'none', 'the loading screen goes away');
    console.log('Update, questions ahead and sticker count passed');
  } finally { await browser.close(); }
})().then(() => server.close(), e => { console.error(e); process.exit(1); });
