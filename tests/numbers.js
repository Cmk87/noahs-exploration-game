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
  check(await page.evaluate(() => activeTab === 'nums' && document.querySelectorAll('#numModes .seg').length === 3), 'it opens with Count, Time and Write');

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
    numClear(); numCountRound(1); const p0 = power, s0 = skillRec('nums').s, q0 = NR;
    document.querySelector('#numGrid [data-ok="1"]').click();
    await new Promise(r => setTimeout(r, 900));
    return { point: power === p0 + 1, level: skillRec('nums').s > s0, done: q0.done, lit: document.querySelectorAll('#numStage .numObj.lit').length > 0 };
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

  // time: today is marked, and the questions have the right answer
  const time = await page.evaluate(() => {
    numMode = 'time'; buildNumModes(); numClear(); numRound();
    const strip = [...document.querySelectorAll('.numWeek .numDay')], today = document.querySelector('.numWeek .today');
    const todayIdx = (new Date().getDay() + 6) % 7;
    const r = { days: strip.length, today: strip.indexOf(today) === todayIdx, intro: $('numQ').textContent };
    numClear(); for (let k = 0; k < 8; k++) { numClear(); numRound(); if (NR.kind !== 'tomorrow') break; } r.stripLater = !document.querySelector('.numWeek');
    numClear(); numClockRound(); const h = +NR.key.slice(5), clocks = document.querySelectorAll('.numClock');
    r.clock = clocks.length === 3 && document.querySelectorAll('.numClock[data-ok="1"]').length === 1;
    r.clock = r.clock && document.querySelector('.numClock[data-ok="1"]').getAttribute('aria-label') === hourWords(h, lang);
    numClear(); numSeasonNowRound(); r.season = document.querySelector('.numPic[data-ok="1"] .numPicN').textContent === SEASONS.find(s => s.k === seasonNow()).n[lang];
    numClear(); numPickRound(DAYPARTS, 'daypart'); r.daypart = document.querySelectorAll('.numPic').length === 4 && document.querySelectorAll('.numPic[data-ok="1"]').length === 1;
    return r;
  });
  check(time.days === 7 && time.today, 'the week strip has seven days and marks today');
  check(time.stripLater, 'the week only shows with “today is …”, not with the next questions');
  check(/Heute ist .+\. Morgen ist .+\./.test(time.intro), 'the first time it says which day it is: ' + time.intro);
  check(time.clock && time.season && time.daypart, 'clock, season and time-of-day questions have exactly one right answer');
  check(await page.evaluate(() => hourWords(1, 'de') === 'ein Uhr' && hourWords(1, 'es') === 'la una' && hourWords(3, 'es') === 'las tres' && hourWords(12, 'nb') === 'klokka tolv' && hourWords(1, 'nb') === 'klokka ett'), 'the hours are said the right way (ein Uhr, la una, klokka ett)');
  check(await page.evaluate(() => seasonNow(new Date(2027, 0, 5)) === 'winter' && seasonNow(new Date(2027, 3, 5)) === 'spring' && seasonNow(new Date(2027, 6, 5)) === 'summer' && seasonNow(new Date(2027, 9, 5)) === 'autumn'), 'the season follows the month');

  // write: opens number tracing
  await page.evaluate(() => [...document.querySelectorAll('#numModes .seg')][2].click());
  await page.waitForTimeout(300);
  check(await page.evaluate(() => activeTab === 'trace' && mode === '123'), 'Write opens number tracing');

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
      numMode = 'time'; numClear(); numClockRound(); const q2 = $('numQ').textContent;
      const all = [NUM_TXT.count, NUM_TXT.more, NUM_TXT.less, NUM_TXT.find, NUM_TXT.plus, NUM_TXT.minus, NUM_TXT.minus1, CLOCK_Q, SEASON_NOW, TODAY_TXT,
        ...DAYPARTS.flatMap(d => [d.n, ...d.q]), ...SEASONS.flatMap(d => [d.n, ...d.q])].every(t => t[l] && t[l].length > 1);
      return { all, q1, q2, words: NUM_W[l].length === 13 };
    }, l);
    check(r.all && r.words && !/\{|undefined/.test(r.q1 + r.q2), `texts in ${l}: ${r.q1} / ${r.q2}`);
  }
  await page.evaluate(() => { lang = 'de'; });
  // switching language on this screen asks again in the new language
  const relang = await page.evaluate(() => { showTab('nums'); numMode = 'count'; buildNumModes(); numClear(); numCountRound(1);
    $('en').click(); const q = $('numQ').textContent, seg = document.querySelector('#numModes .seg').textContent; $('de').click(); return { q, seg }; });
  check(/How many/.test(relang.q) && /Count/.test(relang.seg), 'a language switch here asks again in the new language');
  check(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  if (failures) { console.log(failures + ' failed'); process.exit(1); }
  console.log(' Numbers and time passed');
})();
