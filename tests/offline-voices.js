// "Download everything": the big files arrive, and every clip in them plays with the network off.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
let hits = 0;
const server = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (/\.(bin|mp3)$/.test(f)) hits++;
  fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Content-Length': e ? 0 : b.length }); r.end(e ? '' : b); });
});
(async () => {
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const browser = await chromium.launch(process.env.BACKGROUND ? { channel: 'chromium' } : {});
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }), page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const url = `http://localhost:${server.address().port}/`;
    await page.goto(url); await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.evaluate(() => gate.click());
    const first = await page.evaluate(async background => {
      if (!background && 'BackgroundFetchManager' in window) Object.defineProperty(ServiceWorkerRegistration.prototype, 'backgroundFetch', { value: undefined });   // the way it works on an iPhone
      LANGS_ON = ['de', 'nb']; BRIDGE = ['de']; showTab('parent'); await renderOffline();
      const old = await caches.open('explorer-voice-pack-1'), name = Object.values(voicePack.de)[5];
      await old.put('voice-pack/' + name, await fetch('voice-pack/' + name));
      const before = $('offInfo').textContent, t = performance.now(); offStart();
      let mode = ''; while (offRun || performance.now() - t < 500) { if (offRun && offRun.f) mode = 'background'; await new Promise(r => setTimeout(r, 100)); }
      for (let i = 0; i < 50 && !/^✅/.test($('offInfo').textContent); i++) await new Promise(r => setTimeout(r, 100));
      return { before, mode, after: $('offInfo').textContent, ms: Math.round(performance.now() - t), files: (await (await caches.open('explorer-voice-bundles-1')).keys()).length, missing: (await offMissing()).length };
    }, !!process.env.BACKGROUND);
    console.log(JSON.stringify(first));
    // A stuck background download (paused by the phone, or left from an earlier try) must not stay at 0: the app takes over.
    const stuck = await page.evaluate(async () => {
      for (const c of ['explorer-voice-bundles-1', 'explorer-voice-pack-1']) await caches.delete(c);
      let aborted = false; const fake = { downloaded: 0, downloadTotal: 1e8, result: '', addEventListener() {}, abort: async () => { aborted = true; fake.result = 'failure'; fake.failureReason = 'aborted'; return true; } };
      OFF_STALL = 2; const reg = await navigator.serviceWorker.ready;
      Object.defineProperty(reg, 'backgroundFetch', { configurable: true, value: { fetch: async () => fake, getIds: async () => [], get: async () => null } });
      $('offInfo').textContent = ''; offStart(); const t = performance.now();
      for (let i = 0; i < 300 && (offRun || !/^✅/.test($('offInfo').textContent)); i++) await new Promise(r => setTimeout(r, 100));
      return { aborted, after: $('offInfo').textContent, missing: (await offMissing()).length, s: Math.round((performance.now() - t) / 1000) };
    });
    console.log(JSON.stringify(stuck));
    assert.ok(stuck.aborted, 'the stuck background download is cancelled'); assert.equal(stuck.missing, 0); assert.match(stuck.after, /^✅/);
    // By default everything is fetched by itself at start; a parent can switch to loading only while playing.
    const auto = await page.evaluate(async () => {
      for (const c of ['explorer-voice-bundles-1', 'explorer-voice-pack-1']) await caches.delete(c);
      const reg = await navigator.serviceWorker.ready; Object.defineProperty(reg, 'backgroundFetch', { configurable: true, value: undefined });   // the iPhone way
      const before = (await offMissing()).length; await offAuto(true);
      for (let i = 0; i < 300 && offRun; i++) await new Promise(r => setTimeout(r, 100));
      const after = (await offMissing()).length;
      showTab('parent'); parentPart = 'voice'; renderParts(); await renderOffline(true);
      const mode = $('offMode').textContent; $('offStream').click(); await new Promise(r => setTimeout(r, 300));
      const ask = document.querySelector('#askYes [data-a="1"]'); if (ask) ask.click(); await new Promise(r => setTimeout(r, 800));
      const stream = localStorage.getItem('nx_stream'), left = (await (await caches.open('explorer-voice-bundles-1')).keys()).length;
      await offAuto(true); const started = !!offRun;
      const modeNow = $('offMode').textContent; $('offStream').click();   // and back: store everything again
      await new Promise(r => setTimeout(r, 300)); for (let i = 0; i < 300 && offRun; i++) await new Promise(r => setTimeout(r, 100));
      return { before, after, mode, stream, left, started, modeNow, back: localStorage.getItem('nx_stream'), missingAgain: (await offMissing()).length };
    });
    console.log(JSON.stringify(auto));
    assert.ok(auto.before > 0 && auto.after === 0, 'everything is fetched by itself');
    assert.equal(auto.stream, '1'); assert.equal(auto.left, 0, 'switching to streaming frees the space'); assert.equal(auto.started, false, 'and nothing is fetched by itself any more');
    assert.equal(auto.back, null); assert.equal(auto.missingAgain, 0, 'switching back stores everything again');
    assert.equal(first.missing, 0); assert.equal(first.files, 68); assert.match(first.after, /^✅/);
    const names = JSON.parse(await page.evaluate(() => JSON.stringify([...Object.values(voicePack.de).filter((_, i) => i % 400 === 0).map(n => 'voice-pack/' + n), ...Object.values(voicePack.nb).filter((_, i) => i % 400 === 0).map(n => 'voice-pack/' + n), ...Object.values(CITY_DE_CLIPS).filter((_, i) => i % 100 === 0).map(n => 'town-audio/' + n + '.mp3')])));
    hits = 0; await context.setOffline(true); await page.reload(); await page.waitForTimeout(500);
    const got = await page.evaluate(names => Promise.all(names.map(async n => {
      const b = await (await fetch(n)).arrayBuffer(), part = await fetch(n, { headers: { Range: 'bytes=0-1' } });
      return [n, [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join(''), part.status];
    })), names);
    for (const [n, sum, status] of got) { assert.equal(sum, crypto.createHash('sha256').update(fs.readFileSync(path.join(root, n))).digest('hex'), n); assert.equal(status, 206); }
    assert.equal(hits, 0); assert.deepEqual(errors, []);
    console.log(`Offline voices passed: ${got.length} clips came out of the big files unchanged, without network`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => server.close());
