/* Merge rules for family sync. No browser, no network. */
const assert = require('assert');
const M = require('../sync/merge.js');
const { syncMergeDoc, syncIsProgress, syncCodeOk, syncNormalizeCode, syncMakeCode } = M;

let failures = 0;
const check = (ok, what) => { console.log((ok ? '  ✓ ' : '  ✗ ') + what); if (!ok) failures++; };

check(!syncIsProgress('sl_name') && !syncIsProgress('sl_pgame') && !syncIsProgress('sl_sync') && !syncIsProgress('sl_synctime') && !syncIsProgress('sl_syncurl'), 'name, the prize marker and sync bookkeeping stay on the device');
check(syncIsProgress('sl_points') && !syncIsProgress('sl_power') && syncIsProgress('sl_write') && syncIsProgress('sl_langs'), 'points, weak words and the family’s languages are progress');
check(!syncIsProgress('sl_current_lang') && !syncIsProgress('sl_voice_de'), 'the language on screen and the chosen voice stay on each device');

{
  const r = syncMergeDoc(
    { sl_points: '{"start":[100,0],"tab":[5,40]}', sl_dinos: '["trex"]', sl_name: 'Noah' },
    { sl_points: 10, sl_dinos: 10 },
    { sl_points: { t: 20, v: '{"start":[100,0],"pho":[7,0]}' }, sl_dinos: { t: 5, v: '["stego"]' }, sl_name: { t: 99, v: 'Nope' } },
    30
  );
  const p = JSON.parse(r.adopt.sl_points), total = Object.values(p).reduce((n, [e, x]) => n + e - x, 0);
  check(total === 72, 'points spent on one device stay spent, points earned on both add up (' + total + ')');
  const dinos = JSON.parse(r.keys.sl_dinos.v).sort();
  check(dinos.join() === 'stego,trex' && !r.keys.sl_name, 'dinosaur finds are joined, and a name is never stored ' + dinos.join());
}

{
  const r = syncMergeDoc(
    { sl_treasure: JSON.stringify({ bone: 2, gem: 1 }), sl_stats: JSON.stringify({ 'de|Katze': 3 }) },
    { sl_treasure: 1, sl_stats: 1 },
    { sl_treasure: { t: 2, v: JSON.stringify({ bone: 1, star: 4 }) }, sl_stats: { t: 2, v: JSON.stringify({ 'de|Katze': 1, 'en|cat': 2 }) } },
    3
  );
  const tr = JSON.parse(r.keys.sl_treasure.v);
  const st = JSON.parse(r.keys.sl_stats.v);
  check(tr.bone === 2 && tr.gem === 1 && tr.star === 4 && st['de|Katze'] === 3 && st['en|cat'] === 2, 'treasure and miss counts keep each highest');
}

{
  const r = syncMergeDoc(
    { sl_write: JSON.stringify({ 'de|cat': { miss: 1, retry: 0, skip: 0, slow: 0, ok: 2, at: 5 } }) },
    { sl_write: 10 },
    { sl_write: { t: 8, v: JSON.stringify({ 'de|cat': { miss: 4, retry: 1, skip: 0, slow: 2, ok: 1, at: 9 }, 'en|dog': { miss: 1, ok: 0, at: 3 } }) } },
    11
  );
  const w = JSON.parse(r.keys.sl_write.v);
  check(w['de|cat'].miss === 4 && w['de|cat'].ok === 2 && w['de|cat'].retry === 1 && w['en|dog'].miss === 1, 'weak-word counts never go backwards');
}

{
  const r = syncMergeDoc(
    { sl_langs: 'de,en', sl_city: JSON.stringify({ found: ['fox'], stars: 3, round: 1, done: 0 }) },
    { sl_langs: 50, sl_city: 10 },
    { sl_langs: { t: 20, v: 'de' }, sl_city: { t: 40, v: JSON.stringify({ found: ['owl'], stars: 1, round: 2, done: 1 }) } },
    60
  );
  const city = JSON.parse(r.keys.sl_city.v);
  check(r.keys.sl_langs.v === 'de,en' && city.stars === 3 && city.round === 2 && city.done === 1 && city.found.join() === 'owl', 'newer language choice wins, city stars combine, and a new sticker round starts without the old finds');
}
{
  const book = (round, found) => JSON.stringify({ found, stars: 0, round, done: round - 1 });
  const same = syncMergeDoc({ sl_city: book(2, ['fox']) }, { sl_city: 1 }, { sl_city: { t: 2, v: book(2, ['owl']) } }, 3);
  check(JSON.parse(same.keys.sl_city.v).found.sort().join() === 'fox,owl', 'finds of the same sticker round are joined');
  const ahead = syncMergeDoc({ sl_dinos: '["trex"]', sl_dinoround: '2' }, { sl_dinos: 5, sl_dinoround: 5 }, { sl_dinos: { t: 4, v: '["stego","para"]' }, sl_dinoround: { t: 4, v: '1' } }, 9);
  const behind = syncMergeDoc({ sl_dinos: '["stego","para"]' }, { sl_dinos: 5 }, { sl_dinos: { t: 4, v: '["trex"]' }, sl_dinoround: { t: 4, v: '2' } }, 9);
  check(ahead.keys.sl_dinos.v === '["trex"]' && behind.adopt.sl_dinos === '["trex"]', 'a new dinosaur round is not filled up again by the old one');
}
{
  const r = syncMergeDoc(
    { sl_langs: 'de,en,nb' },
    { sl_langs: 30 },
    { sl_langs: { t: 10, v: 'de,en' } },
    40
  );
  check(r.keys.sl_langs.v === 'de,en,nb', 'a newer choice that includes Norwegian is kept');
}

{
  const r = syncMergeDoc(
    { sl_passport: JSON.stringify({ a: ['cow'], v: ['car'] }), sl_stkseen: '["fox"]' },
    { sl_passport: 1, sl_stkseen: 1 },
    { sl_passport: { t: 2, v: JSON.stringify({ a: ['eagle'], t: ['hammer'] }) }, sl_stkseen: { t: 2, v: '["owl"]' } },
    3
  );
  const p = JSON.parse(r.keys.sl_passport.v);
  const seen = JSON.parse(r.keys.sl_stkseen.v).sort();
  check(p.a.sort().join() === 'cow,eagle' && p.v[0] === 'car' && p.t[0] === 'hammer' && seen.join() === 'fox,owl', 'passport stamps and seen stickers are unions');
}

{
  const phone = syncMergeDoc(
    { sl_points: '{"pho":[15,0]}', sl_dinos: '["trex"]' },
    { sl_points: 100, sl_dinos: 100 },
    {},
    100
  );
  const tablet = syncMergeDoc(
    { sl_points: '{"tab":[9,4]}', sl_dinos: '["stego"]', sl_langs: 'en' },
    { sl_points: 80, sl_dinos: 80, sl_langs: 80 },
    phone.keys,
    90
  );
  const again = syncMergeDoc(
    { sl_points: '{"pho":[15,0]}', sl_dinos: '["trex"]' },
    { sl_points: 100, sl_dinos: 100 },
    tablet.keys,
    110
  );
  check(again.keys.sl_points.v === '{"pho":[15,0],"tab":[9,4]}' && JSON.parse(again.keys.sl_dinos.v).sort().join() === 'stego,trex' && again.keys.sl_langs.v === 'en', 'two devices used offline both keep their finds');
}

{
  const r = syncMergeDoc(
    { sl_skill: JSON.stringify({ 'words|de': { s: 2, n: 3, h: [1] } }) },
    { sl_skill: 10 },
    { sl_skill: { t: 20, v: JSON.stringify({ 'words|de': { s: 4.5, n: 1, h: [0, 1] } }) } },
    30
  );
  const s = JSON.parse(r.keys.sl_skill.v)['words|de'];
  check(s.s === 4.5 && s.n === 3 && s.h.join() === '0,1', 'a newer skill level is kept and the round count is the higher one');
}

{
  const code = syncMakeCode(() => 0.5);
  check(/^[A-Z]+-[A-Z2-9]{4}$/.test(code) && syncCodeOk(code) && syncCodeOk(' tiger-k7p2 ') && syncNormalizeCode(' tiger k7p2') === 'TIGER-K7P2' && syncNormalizeCode('tigerk7p2') === 'TIGER-K7P2', 'a family code is a word and four characters ' + code);
  check(syncCodeOk('  tiger-4821-k7qm9p2x ') && syncNormalizeCode(' tiger-4821-k7qm9p2x ') === 'TIGER-4821-K7QM9P2X', 'the older long codes still work');
  check(!syncCodeOk('TIGER-4821') && !syncCodeOk('TIGER-K7P') && !syncCodeOk('TIGER-OOOO') && !syncCodeOk('TIGER-4821-OOOOOOOO'), 'a code with a 0, 1, O or I, or of the wrong length, is refused');
  const codes = new Set();
  for (let i = 0; i < 20; i++) codes.add(syncMakeCode());
  check(codes.size === 20, 'codes are not stuck on one value');
}

{
  const r = syncMergeDoc(
    { sl_adv: JSON.stringify({ date: '2026-11-9', plan: [{ tab: 'words', got: 1 }], idx: 0, done: false }) },
    { sl_adv: 1 },
    { sl_adv: { t: 2, v: JSON.stringify({ date: '2026-11-22', plan: [{ tab: 'ear', got: 0 }], idx: 1, done: false }) } },
    3
  );
  check(JSON.parse(r.keys.sl_adv.v).date === '2026-11-22', 'a later adventure day replaces an earlier one');
}

{
  // the same progress on both sides is not news, even when merging writes it a little differently
  const city = JSON.stringify({ found: ['frog'], stars: 0 });
  const r = syncMergeDoc({ sl_city: city }, { sl_city: 5 }, { sl_city: { t: 5, v: city } }, 9);
  check(!('sl_city' in r.adopt), 'unchanged stickers do not count as new progress (no reload after the start screen)');
  const r2 = syncMergeDoc({ sl_city: city }, { sl_city: 5 }, { sl_city: { t: 6, v: JSON.stringify({ found: ['frog', 'owl'], stars: 0 }) } }, 9);
  check(JSON.parse(r2.adopt.sl_city || '{}').found.length === 2, 'a sticker found on the other device is still taken over');
}

console.log(failures ? `\n${failures} check(s) failed` : '\nSync merge passed');
process.exit(failures ? 1 : 0);
