/* Several children on one device (js/profiles.js): a new child starts empty with the same
   settings, the first child's progress comes back unchanged after switching, device settings
   stay, switching is not sent to family sync as new progress, the home screen offers the
   children only when there are two or more, and a child can be removed. Also the birthday. */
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
  await answerAsks(page, true);
  await page.route(/supabase\.co/, r => r.abort());
  await page.goto(URL);
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('sl_name', 'Noah'); localStorage.setItem('sl_power', '37'); localStorage.setItem('sl_langs', 'de,en');
    localStorage.setItem('sl_city', JSON.stringify({ found: ['fox', 'owl'], stars: 2 })); localStorage.setItem('sl_lock', '01258');
    localStorage.setItem('sl_sync', JSON.stringify({ code: 'TIGER-K7P2', rev: 3 })); localStorage.setItem('sl_synctime', JSON.stringify({ sl_power: 5 }));
  });
  await page.reload(); await page.waitForTimeout(400);
  await page.mouse.click(180, 320); await page.waitForTimeout(600);
  await page.evaluate(() => { gateEat = 0; });
  check(await page.evaluate(() => getComputedStyle($('homeKids')).display === 'none'), 'with one child the home screen shows no child picker');

  await page.evaluate(() => { showTab('parent'); renderParent(); });
  check(await page.evaluate(() => document.querySelectorAll('#profBody .profRow').length === 1 && /Noah/.test($('profBody').textContent)), 'the parent section lists the child by name');
  await page.evaluate(() => { $('profName').value = 'Lina'; $('profIcon').value = '🐼'; $('profAddBtn').click(); });
  await page.waitForLoadState('load'); await page.waitForTimeout(700); await page.evaluate(() => { gateEat = 0; });
  const lina = await page.evaluate(() => ({ tab: activeTab, name: kidName, power, found: CITY.FOUND.size, langs: localStorage.getItem('sl_langs'),
    lock: localStorage.getItem('sl_lock'), sync: localStorage.getItem('sl_sync'), times: localStorage.getItem('sl_synctime'),
    chips: [...document.querySelectorAll('#homeKids .kidChip')].map(b => b.textContent), on: document.querySelector('#homeKids .kidChip.on').textContent }));
  check(lina.tab === 'home' && lina.name === 'Lina', 'a new child starts at home with their name, without the start screen');
  check(lina.power === 0 && lina.found === 0, 'the new child starts with no points and an empty sticker book');
  check(lina.langs === 'de,en', 'the new child gets the same language settings');
  check(lina.lock === '01258', 'the unlock pattern stays on the device');
  check(!lina.sync && !lina.times, 'the new child is not in the first child’s family sync');
  check(lina.chips.length === 2 && /Noah/.test(lina.chips.join()) && /Lina/.test(lina.on), 'with two children the home screen shows both, Lina active');

  // Lina plays a bit, then back to Noah
  await page.evaluate(() => { localStorage.setItem('sl_power', '5'); CITY.FOUND.add('cat'); localStorage.setItem('sl_city', JSON.stringify({ found: ['cat'], stars: 0 })); });
  const chip = () => [...document.querySelectorAll('#homeKids .kidChip')].find(b => /Noah/.test(b.textContent)).click();
  const guarded = await page.evaluate(c => { eval(c)(); const on = $('lock').classList.contains('on'); document.querySelector('#lock .lkNo').click(); return { on, still: kidName === 'Lina' }; }, '(' + chip + ')');
  check(guarded.on && guarded.still, 'switching child from the home screen first asks a grown-up (unlock pattern)');
  // the grown-up draws the right pattern
  await page.evaluate(c => { const real = lockPad; lockPad = (t, s, setup, done) => { real(t, s, setup, done); setTimeout(() => done('01258'), 50); }; eval(c)(); }, '(' + chip + ')');
  await page.waitForLoadState('load'); await page.waitForTimeout(700); await page.evaluate(() => { gateEat = 0; });
  const noah = await page.evaluate(() => ({ name: kidName, power, found: [...CITY.FOUND].sort().join(), sync: JSON.parse(localStorage.getItem('sl_sync') || 'null'),
    times: JSON.parse(localStorage.getItem('sl_synctime') || '{}'), parked: Object.keys(localStorage).filter(k => k.startsWith('nx_prof_')) }));
  check(noah.name === 'Noah' && noah.power === 37 && noah.found === 'fox,owl', 'switching back brings the first child’s progress back unchanged');
  check(noah.sync && noah.sync.code === 'TIGER-K7P2' && noah.sync.rev === 3 && noah.times.sl_power === 5, 'the family code and its sync state come back untouched');
  check(noah.parked.length === 1, 'only the child who is not playing is parked');

  // remove Lina
  await page.evaluate(() => { showTab('parent'); renderParent(); document.querySelector('#profBody .profDel').click(); });
  check(await page.evaluate(() => profState().list.length === 1 && !Object.keys(localStorage).some(k => k.startsWith('nx_prof_'))), 'a child can be removed, with their saved progress');
  check(await page.evaluate(() => { showTab('home'); return getComputedStyle($('homeKids')).display === 'none'; }), 'back to one child: no picker on the home screen');

  // birthday: greeting, once-a-day party, and the town knows
  const bday = await page.evaluate(() => {
    const d = new Date(), md = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    showTab('parent'); renderParent(); $('bdayInput').value = d.getFullYear() + '-' + md; $('bdayInput').onchange();
    const saved = localStorage.getItem('sl_bday') === md; showTab('home');
    const hello = $('homeHello').textContent, p1 = birthdayParty(), p2 = birthdayParty();
    return { saved, hello, p1, p2, cake: visitorsToday().includes('v_cake') };
  });
  check(bday.saved && /Geburtstag, Noah/.test(bday.hello), 'with the birthday set, the home screen wishes a happy birthday: ' + bday.hello);
  check(bday.p1 && !bday.p2, 'the birthday party plays once a day');
  check(bday.cake, 'on the birthday the cake visits the town');
  check(await page.evaluate(() => { $('bdayClear').click(); return !localStorage.getItem('sl_bday') && !birthdayToday(); }), 'the birthday can be cleared');
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Children and birthday passed');
})();
