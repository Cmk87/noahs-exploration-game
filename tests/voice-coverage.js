// Plays every section in German, English and Norwegian and lists the lines that have no recording
// (the device's own voice would read them). Also fails on any JavaScript error along the way.
// Usage: node tests/voice-coverage.js [seconds per section, default 10] [languages, default de,en,nb]
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const seconds = Number(process.argv[2]) || 10;
const languages = (process.argv[3] || 'de,en,nb').split(',');
const types = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp', '.png':'image/png'};
const server = http.createServer(async (req, res) => {
  const name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, '.' + name + (name === '/' ? 'index.html' : ''));
  try {
    if (!file.startsWith(root + path.sep)) throw new Error('outside');
    const body = await fs.readFile(file);
    res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream'}).end(body);
  } catch { res.writeHead(404).end(); }
});
const TABS = ['adv','trace','read','words','ear','nums','baby','act','jobs','space','geo','stickers','king','dinos','folk','ride','things','body'];
const PRIZES = ['dig','mem','bal','fw','bag','aq','fed','rp','sup','road'];

async function open(browser, language, errors, missing) {
  const context = await browser.newContext({viewport:{width:390, height:780}, isMobile:true, hasTouch:true, serviceWorkers:'block'});
  const page = await context.newPage();
  page.on('pageerror', error => errors.add(`[${language}] ${error.message} ${(error.stack || '').split('\n').slice(1, 5).map(s => s.trim()).join(' < ')}`));
  await page.exposeFunction('noteMissing', (L, text) => { if (missing[L]) missing[L].add(text); });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.evaluate(language => {
    // Every line "plays" in 40 ms, so a section gets through a lot of play in a few seconds.
    utter = (text, retry, rate, L, done) => {
      L = L || lang;
      if (typeof text !== 'string' || !text.trim()) { noteMissing(L, '(empty line) ' + new Error().stack.split('\n')[2]); }
      else if (!recordedClips(text, L).length) noteMissing(L, text);
      if (done) { setTimeout(() => done('start'), 5); setTimeout(() => done('local-end'), 40); }
    };
    beep = noise = () => {};
    document.getElementById('gate').click();
    gateEat = 0;
    setLang(language, document.getElementById(language));
    timeLimit = 0;
  }, language);
  return {page, context};
}
/* Tap about like a four-year-old: anything, anywhere, quickly. */
const monkey = (tab, ms, high) => new Promise(resolve => {
  const end = performance.now() + ms, home = tab;
  if (high) for (const mode in SKILL_MAX) { const r = skillRec(mode); r.s = SKILL_MAX[mode] + 0.5; r.n = 9; }
  const skip = /homeBtn|gearBtn|parrotRec|resetStats|backup|sync/i;
  const step = () => {
    if (performance.now() > end) return resolve();
    if (activeTab !== home) showTab(home);
    const view = document.querySelector('.view.on');
    const all = view ? [...view.querySelectorAll('button,[data-act],.card,.mem,canvas,.rTile,.stk')].filter(e => {
      const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && !skip.test(e.id) && !e.classList.contains('quitBtn') && e.tagName !== 'INPUT'; }) : [];
    const el = all[Math.floor(Math.random() * all.length)];
    if (el) {
      const r = el.getBoundingClientRect(), at = () => ({clientX:r.left + Math.random() * r.width, clientY:r.top + Math.random() * r.height, bubbles:true, cancelable:true, pointerId:1});
      if (el.tagName === 'CANVAS' || el.classList.contains('rTile') || el.classList.contains('fedDish')) {
        el.dispatchEvent(new PointerEvent('pointerdown', at()));
        for (let i = 0; i < 4; i++) el.dispatchEvent(new PointerEvent('pointermove', at()));
        el.dispatchEvent(new PointerEvent('pointerup', at()));
      }
      el.click?.();
    }
    setTimeout(step, 45);
  };
  step();
});

async function town(page, ms) {   // everything on the map, with each of its variations
  await page.evaluate(async ms => {
    const wait = t => new Promise(r => setTimeout(r, t));
    showTab('city'); await wait(300);
    const end = performance.now() + ms, ids = Object.keys(CITY.ENT);
    const at = {};
    for (let round = 0; round < 6 && performance.now() < end; round++) {
      for (const id of ids) {
        const e = CITY.ENT[id], b = e.at || [0, 0, 40, 40], x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2;
        if (round < 2) { Object.assign(CITY.CAM, CITY.viewOf(b[0] - 60, b[1] - 60, b[2] + 60, b[3] + 60, 1)); if (round === 0) await wait(20); }
        const refs = [undefined, ...new Set(CITY.HITS().filter(h => h.id === id).map(h => h.ref))];
        for (let n = round === 1 ? 2 : 1; n--;) for (const ref of refs) {
          // a few things exist only as numbered copies (footprints): without a number there is nothing to tap
          try { CITY.trigger(id, b, x, y, ref); } catch (error) { if (ref !== undefined) throw error; }
        }
      }
      await wait(1500);
    }
    document.getElementById('cFind').click();
    for (let i = 0; i < 60; i++) { CITY.trigger(ids[Math.floor(Math.random() * ids.length)], [0, 0, 40, 40], 20, 20); await wait(20); }
    document.getElementById('cFind').click();
  }, ms);
}

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {});
  const errors = new Set(), missing = Object.fromEntries(['de', 'en', 'nb'].map(L => [L, new Set()]));
  const jobs = [];
  for (const language of languages) {
    jobs.push([language, page => town(page, seconds * 2500)]);
    for (const tab of TABS) jobs.push([language, async page => {
      await page.evaluate(tab => { if (tab === 'adv') ADV.started = true; showTab(tab); }, tab);
      await page.evaluate(`(${monkey})('${tab}', ${seconds * 500}, false)`);
      await page.evaluate(`(${monkey})('${tab}', ${seconds * 500}, true)`);
    }]);
    for (const game of PRIZES) jobs.push([language, async page => {
      await page.evaluate(game => { power = 999; savePower(); showTab('dig'); showDigLock(); startGame(game); }, game);
      await page.evaluate(`(${monkey})('dig', ${seconds * 1000}, false)`);
    }]);
  }
  const total = jobs.length;
  await Promise.all(Array.from({length: Number(process.env.JOBS) || 6}, async () => {
    for (let job; (job = jobs.shift());) {
      const {page, context} = await open(browser, job[0], errors, missing);
      try { await job[1](page); } catch (error) { errors.add(`[${job[0]}] ${error.message.split('\n')[0]}`); }
      await context.close();
    }
  }));
  await browser.close();
  server.close();
  let gaps = 0;
  for (const language of languages) {
    gaps += missing[language].size;
    console.log(`${language}: ${missing[language].size} spoken lines without a recording`);
    for (const text of [...missing[language]].sort()) console.log('   ' + text);
  }
  console.log(`${total} play sessions, ${errors.size} JavaScript errors`);
  for (const error of errors) console.log('   ' + error);
  process.exitCode = gaps || errors.size ? 1 : 0;
})();
