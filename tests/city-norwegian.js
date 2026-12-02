/* The town and the sticker book in Norwegian: every tappable thing has a
   Norwegian name and line, a tap speaks Norwegian (not German, not
   "undefined"), and nothing throws. Before this, the town only knew
   de/en/es, so in Norwegian a tap crashed silently.
   Run:  node tests/city-norwegian.js   (needs `npx playwright install chromium` once) */
const path = require('path');
const { chromium } = require('playwright');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let failures = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };
const BAD = /undefined|null|\[object/;

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/speech|voice/i.test(m.text())) errors.push(m.text()); });

  await page.goto(URL);
  await page.evaluate(() => { localStorage.clear(); });
  await page.reload();
  await page.evaluate(() => {
    window.SAID = [];
    const o = sayAt; sayAt = (t, r, f) => { window.SAID.push(String(t)); return o(t, r, f); };
    setLang('nb', $('nb'));
    showTab('city');
  });
  await page.waitForTimeout(400);
  check(await page.evaluate(() => lang === 'nb'), 'app is in Norwegian');

  // every thing in the whole world, drawn or not
  const missing = await page.evaluate(() => Object.values(CITY.ENT).filter(e =>
    !e.n || e.n.length !== 4 || !String(e.n[3] || '').trim() || (e.l && (e.l.length !== 4 || !String(e.l[3] || '').trim()))).map(e => e.id));
  check(missing.length === 0, 'every town thing has a Norwegian name and line' + (missing.length ? ': ' + missing.slice(0, 12).join(', ') : ''));
  const sameAsGerman = await page.evaluate(() => Object.values(CITY.ENT).filter(e => e.l && e.l[3] === e.l[0]).map(e => e.id));
  check(sameAsGerman.length === 0, 'no Norwegian line is just the German one copied' + (sameAsGerman.length ? ': ' + sameAsGerman.join(', ') : ''));

  // visit every part of the world and tap everything there
  const views = [[-1400, -900, 0, 700], [-1400, 700, 0, 2400], [0, -900, 1400, 700], [0, 700, 1400, 2400],
    [1400, -900, 2800, 700], [1400, 700, 2800, 2400], [2800, -900, 4000, 700], [2800, 700, 4000, 2400],
    [4000, -900, 5400, 700], [4000, 700, 5400, 2400]];
  let tapped = 0;
  for (const v of views) {
    for (let k = 0; k < 2; k++) { await page.evaluate(v => { CITY.TRAIN.ride = false; Object.assign(CITY.CAM, CITY.viewOf(...v, 1)); }, v); await page.waitForTimeout(300); }
    tapped += await page.evaluate(() => { const seen = new Set(); CITY.HITS().forEach(h => { if (seen.has(h.id)) return; seen.add(h.id);
      CITY.trigger(h.id, h.b, (h.b[0] + h.b[2]) / 2, (h.b[1] + h.b[3]) / 2, h.ref); }); return seen.size; });
    await page.waitForTimeout(600);
  }
  const said = await page.evaluate(() => window.SAID);
  check(tapped > 150, `tapped ${tapped} things around the world`);
  check(said.length > 50, `taps speak (${said.length} lines)`);
  const broken = said.filter(s => BAD.test(s) || !s.trim());
  check(broken.length === 0, 'nothing spoken is empty or "undefined"' + (broken.length ? ': ' + broken.slice(0, 5).join(' | ') : ''));
  check(said.some(s => /politistasjonen|sykehuset|brannstasjonen|skolen|bakeriet/i.test(s)), 'taps speak Norwegian');

  // "where is …?" asks in Norwegian (close the all-animals prize first)
  await page.evaluate(() => { if (rewardOpen) closeReward(false); });
  await page.evaluate(() => $('cFind').click());
  await page.waitForTimeout(200);
  const ask = await page.evaluate(() => window.SAID[window.SAID.length - 1]);
  check(/^Hvor er /.test(ask) && !BAD.test(ask), `"where is" asks in Norwegian ("${ask}")`);
  const bub = await page.evaluate(() => $('cityBub').textContent);
  check(!BAD.test(bub), 'the name bubble has no "undefined"');

  // sticker book: headings, cards and what it says
  await page.evaluate(() => { showTab('stickers'); });
  await page.waitForTimeout(300);
  const book = await page.evaluate(() => $('v-stickers') ? $('v-stickers').innerText : document.querySelector('.view.on').innerText);
  check(!BAD.test(book), 'sticker book shows no "undefined"');
  const card = await page.evaluate(() => { const b = document.querySelector('#stkBook .stk.got') || document.querySelector('#stkBook .stk'); b.click();
    return { text: $('stkCard').innerText, said: window.SAID[window.SAID.length - 1] }; });
  check(!BAD.test(card.text) && !BAD.test(card.said), `a sticker card reads and speaks in Norwegian ("${card.said}")`);

  check(errors.length === 0, 'no JavaScript errors' + (errors.length ? ': ' + [...new Set(errors)].slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log(failures ? `\n${failures} check(s) failed` : '\nTown in Norwegian passed');
  process.exit(failures ? 1 : 0);
})();
