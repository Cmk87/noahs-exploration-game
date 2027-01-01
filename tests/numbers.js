/* Numbers & time (js/numbers.js): every kind of question shows a right answer among its
   choices, a right answer gives a point and moves the level, wrong answers lead to a hint,
   the week strip marks today, the clock and season questions are correct, the daily
   adventure can stop here, and all texts exist in the four languages. */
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
  await page.mouse.click(180, 320); await page.waitForTimeout(700);
  check(await page.evaluate(() => !!document.querySelector('#homeGrid [data-id="nums"]')), 'Numbers has a card on the home screen');
  await page.evaluate(() => { gateEat = 0; document.querySelector('#homeGrid [data-id="nums"]').click(); });
  await page.waitForTimeout(500);
  check(await page.evaluate(() => activeTab === 'nums' && document.querySelectorAll('#numModes .seg').length === 5), 'it opens with Numbers, Clock, Week, Year and Write');

  // every kind of counting question: the right number is among the choices, exactly once
  const kinds = await page.evaluate(() => {
    const out = {};
    const one = (name, f) => { numClear(); f(); const ok = [...document.querySelectorAll('#numGrid [data-ok="1"]')];
      out[name] = { right: ok.length, q: $('numQ').textContent, objs: document.querySelectorAll('#numStage .numObj').length, n: NR.n }; };
    for (let i = 0; i < 25; i++) {
      one('count', () => numCountRound(3)); if (out.count.objs !== out.count.n || out.count.right !== 1) return { bad: 'count', out };
      one('plus', () => numPlusRound(5)); if (out.plus.right !== 1 || out.plus.objs !== out.plus.n) return { bad: 'plus', out };
      one('minus', () => numMinusRound(5)); if (out.minus.right !== 1) return { bad: 'minus', out };
      one('find', () => numFindRound(3)); if (out.find.right !== 1) return { bad: 'find', out };
      one('compare', () => numCompareRound(4)); if (out.compare.right !== 1) return { bad: 'compare', out };
    }
    return out;
  });
  check(!kinds.bad, 'count, plus, minus, find and more/fewer always offer the right answer once ' + (kinds.bad ? JSON.stringify(kinds) : ''));
  check(!kinds.bad && /^[A-ZÄÖÜ]/.test(kinds.plus.q) && /^[A-ZÄÖÜ]/.test(kinds.minus.q), 'questions start with a capital letter: ' + (kinds.plus && kinds.plus.q));

  // the minus question: the ones that go away fly off, the rest can be counted
  await page.evaluate(() => { numClear(); numMinusRound(5); });
  await page.waitForTimeout(3800);
  check(await page.evaluate(() => document.querySelectorAll('#numStage .numObj:not(.gone)').length === NR.n), 'in a take-away question the right number stays');

  // a right answer: a point, the level moves, a new question follows
  const right = await page.evaluate(async () => {
    numClear(); numCountRound(1); const p0 = power, s0 = skillRec('count').s, q0 = NR;
    document.querySelector('#numGrid [data-ok="1"]').click();
    await new Promise(r => setTimeout(r, 900));
    return { point: power === p0 + 1, level: skillRec('count').s > s0, done: q0.done, lit: document.querySelectorAll('#numStage .numObj.lit').length > 0 };
  });
  check(right.point && right.level && right.done, 'a right answer gives ⚡ and raises the level');
  check(right.lit, 'after a right answer the objects are counted out loud one by one');

  // three wrong answers: the right one is highlighted
  const wrong = await page.evaluate(() => {
    numClear(); numCountRound(3); const bad = document.querySelector('#numGrid button:not([data-ok="1"])');
    for (let i = 0; i < 3; i++) bad.click();
    return { miss: NR.miss, hint: document.querySelector('#numGrid [data-ok="1"]').classList.contains('hint'), done: NR.done };
  });
  check(wrong.miss === 3 && wrong.hint && !wrong.done, 'after three misses the right number glows');

  // the ladders: small steps, newest kind mixed with the older ones
  const ladder = await page.evaluate(() => {
    const kinds = L => { skillRec('count').s = L; const k = {}; for (let i = 0; i < 120; i++) { numClear(); numRound(); k[NR.kind] = Math.max(k[NR.kind] || 0, NR.kind === 'plus' ? NR.n : NR.kind === 'minus' ? +NR.key.split('-')[0] : 1); } return k; };
    const r = { l3: kinds(3), l4: kinds(4), l6: kinds(6), l8: kinds(8) };
    // a fresh ladder climbs slowly: two right answers are not yet a new step, three are
    delete SKILL['week|' + lang]; adapt('week', 4, true); adapt('week', 4, true); r.after2 = level('week', 4); adapt('week', 4, true); r.after3 = level('week', 4);
    return r;
  });
  check(!ladder.l3.plus && !ladder.l3.minus, 'up to step 3 there is no adding or taking away ' + JSON.stringify(ladder.l3));
  check(ladder.l4.plus && ladder.l4.plus <= 3 && !ladder.l4.minus && ladder.l4.count, 'step 4 adds up to 3 only, with counting still mixed in ' + JSON.stringify(ladder.l4));
  check(ladder.l6.minus && ladder.l6.minus <= 5 && ladder.l6.plus <= 5, 'step 6 takes away from 5 or less ' + JSON.stringify(ladder.l6));
  check(ladder.l8.minus >= 6 && ladder.l8.plus >= 6, 'step 8 goes up to ten ' + JSON.stringify(ladder.l8));
  check(ladder.after2 === 1 && ladder.after3 === 2, 'a new ladder climbs one step only after three right answers');

  // the week: "today is …" first, then questions whose right day is right
  const week = await page.evaluate(() => {
    numMode = 'week'; numWeekSaid = ''; buildNumModes(); numClear(); numRound();
    const strip = [...document.querySelectorAll('.numWeek .numDay')], today = document.querySelector('.numWeek .today');
    const t = (new Date().getDay() + 6) % 7, r = { days: strip.length, today: strip.indexOf(today) === t, intro: $('numQ').textContent, ok: true };
    skillRec('week').s = 4;
    for (let i = 0; i < 80; i++) { numClear(); numRound(); const ok = [...document.querySelectorAll('.numDay[data-ok="1"]')];
      if (ok.length !== 1) { r.ok = false; break; } const i2 = +ok[0].dataset.i, q = NR.q;
      if (NR.kind === 'wk-tomorrow' && i2 !== (t + 1) % 7 || NR.kind === 'wk-yesterday' && i2 !== (t + 6) % 7 || NR.kind === 'wk-today' && i2 !== t) { r.ok = false; r.bad = q; break; }
      if (NR.kind === 'wk-after') { const d = [...Array(7).keys()].find(k => q.includes(dayName(weekDate(k), lang))); if ((d + 1) % 7 !== i2) { r.ok = false; r.bad = q; break; } } }
    return r;
  });
  check(week.days === 7 && week.today, 'the week strip has seven days and marks today');
  check(/Heute ist .+\. Morgen ist .+\./.test(week.intro), 'the first time it says which day it is: ' + week.intro);
  check(week.ok, 'every week question has exactly one right day, and it is the right one ' + (week.bad || ''));

  // the year: month and year first, then months, seasons and years
  const year = await page.evaluate(() => {
    numMode = 'year'; numYearSaid = ''; buildNumModes(); numClear(); numRound();
    const r = { intro: $('numQ').textContent, months: document.querySelectorAll('.numMonth').length, now: document.querySelector('.numMonth.now')?.dataset.m == new Date().getMonth(), ok: true, kinds: {} };
    skillRec('year').s = 4;
    for (let i = 0; i < 80; i++) { numClear(); numRound(); r.kinds[NR.kind] = 1; const ok = document.querySelectorAll('#numStage [data-ok="1"], #numGrid [data-ok="1"]');
      if (ok.length !== 1) { r.ok = false; r.bad = NR.kind; break; }
      if (NR.kind === 'yr-year' && +ok[0].textContent !== new Date().getFullYear()) { r.ok = false; r.bad = 'year'; break; } }
    return r;
  });
  check(new RegExp('Jetzt ist .+\\. Wir haben das Jahr ' + new Date().getFullYear() + '\\.').test(year.intro) && year.months === 12 && year.now, 'the year starts with the month and the year: ' + year.intro);
  check(year.ok && year.kinds['yr-year'] && year.kinds['yr-before'], 'every year question has exactly one right answer ' + JSON.stringify(year));

  // the clock: one right clock, and half past at the top step
  const clock = await page.evaluate(() => {
    const r = { ok: true, half: false };
    for (let i = 0; i < 40; i++) { numClear(); numClockRound(4); const ok = document.querySelectorAll('.numClock[data-ok="1"]');
      if (document.querySelectorAll('.numClock').length !== 3 || ok.length !== 1 || !NR.q.includes(ok[0].getAttribute('aria-label'))) { r.ok = false; break; }
      if (NR.key.endsWith('.5')) r.half = true; }
    numClear(); numClockRound(2); r.easy = [12, 3, 6, 9].includes(+NR.key.slice(5));
    numClear(); numSeasonNowRound(); r.season = document.querySelector('.numPic[data-ok="1"] .numPicN').textContent === SEASONS.find(s => s.k === seasonNow()).n[lang];
    numClear(); numPickRound(DAYPARTS, 'daypart'); r.daypart = document.querySelectorAll('.numPic').length === 4 && document.querySelectorAll('.numPic[data-ok="1"]').length === 1;
    return r;
  });
  check(clock.ok && clock.half && clock.easy && clock.season && clock.daypart, 'clock, season and time-of-day questions have exactly one right answer ' + JSON.stringify(clock));
  check(await page.evaluate(() => hourWords(1, 'de') === 'ein Uhr' && hourWords(1, 'es') === 'la una' && hourWords(3, 'es') === 'las tres' && hourWords(12, 'nb') === 'klokka tolv' && hourWords(1, 'nb') === 'klokka ett'), 'the hours are said the right way (ein Uhr, la una, klokka ett)');
  check(await page.evaluate(() => halfWords(2, 'de') === 'halb drei' && halfWords(12, 'de') === 'halb eins' && halfWords(2, 'en') === 'half past two' && halfWords(1, 'es') === 'la una y media' && halfWords(2, 'nb') === 'klokka halv tre'), 'half past is said the right way (halb drei, half past two, klokka halv tre)');
  check(await page.evaluate(() => seasonNow(new Date(2027, 0, 5)) === 'winter' && seasonNow(new Date(2027, 3, 5)) === 'spring' && seasonNow(new Date(2027, 6, 5)) === 'summer' && seasonNow(new Date(2027, 9, 5)) === 'autumn'), 'the season follows the month');

  // write: opens number tracing
  await page.evaluate(() => [...document.querySelectorAll('#numModes .seg')][4].click());
  await page.waitForTimeout(300);
  check(await page.evaluate(() => activeTab === 'trace' && mode === '123'), 'Write opens number tracing');
  await page.evaluate(() => document.getElementById('traceBack').click()); await page.waitForTimeout(300);
  check(await page.evaluate(() => activeTab === 'nums'), 'Back from number writing goes back to Numbers & Time');
  await page.evaluate(() => showTab('trace')); await page.waitForTimeout(200);
  await page.evaluate(() => document.getElementById('traceBack').click()); await page.waitForTimeout(200);
  check(await page.evaluate(() => activeTab === 'trace'), 'opened from the home screen, back stays in Writing');

  // the daily adventure can stop at Numbers, and a stop there counts
  const adv = await page.evaluate(() => {
    let seen = false; for (let i = 0; i < 60 && !seen; i++) seen = advPlan().some(s => s.tab === 'nums');
    advEnsure(true); ADV.plan[0] = { tab: 'nums', got: 0 }; ADV.started = true; advSave(); showTab('nums');
    const counting = numMode === 'count'; numClear(); numCountRound(1); document.querySelector('#numGrid [data-ok="1"]').click();
    return { seen, counting, got: ADV.plan[0].got };
  });
  check(adv.seen && adv.counting && adv.got === 1, 'the daily adventure can include Numbers, always as counting, and a right answer counts');

  // all four languages
  for (const l of ['es', 'en', 'nb', 'de']) {
    const r = await page.evaluate(l => {
      lang = l; numMode = 'count'; numClear(); numPlusRound(5); const q1 = $('numQ').textContent;
      numMode = 'clock'; numClear(); numClockRound(); const q2 = $('numQ').textContent;
      const all = [NUM_TXT.count, NUM_TXT.more, NUM_TXT.less, NUM_TXT.find, NUM_TXT.plus, NUM_TXT.minus, NUM_TXT.minus1, CLOCK_Q, SEASON_NOW, TODAY_TXT, ...Object.values(WK), ...Object.values(YR), ...Object.values(NUM_TXT.modes),
        ...DAYPARTS.flatMap(d => [d.n, ...d.q]), ...SEASONS.flatMap(d => [d.n, ...d.q])].every(t => t[l] && t[l].length > 1);
      return { all, q1, q2, words: NUM_W[l].length === 13 };
    }, l);
    check(r.all && r.words && !/\{|undefined/.test(r.q1 + r.q2), `texts in ${l}: ${r.q1} / ${r.q2}`);
  }
  await page.evaluate(() => { lang = 'de'; });
  // switching language on this screen asks again in the new language
  const relang = await page.evaluate(() => { showTab('nums'); numMode = 'count'; buildNumModes(); numClear(); numCountRound(1);
    $('en').click(); const q = $('numQ').textContent, seg = document.querySelector('#numModes .seg').textContent; $('de').click(); return { q, seg }; });
  check(/How many/.test(relang.q) && /Numbers/.test(relang.seg), 'a language switch here asks again in the new language');
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Numbers and time passed');
})();
