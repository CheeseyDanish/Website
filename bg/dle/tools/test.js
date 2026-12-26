// Checks the Battlegroundle rules and data: node bg/dle/tools/test.js
const assert = require('assert'), G = require('../game.js'), { MINIONS: M, HEROES: H, SCHEDULE: S } = require('../data.js');
const by = n => { const m = M.find(x => x.name === n); assert(m, n); return m; };
const mk = o => ({ tribes: [], keywords: [], tier: 1, attack: 1, health: 1, duos: false, ...o });

assert.strictEqual(G.dayNumber(new Date(2026, 11, 26, 0, 1)), 1);
assert.strictEqual(G.dayNumber(new Date(2026, 11, 26, 23, 59)), 1);
for (let i = 0; i < 800; i++) assert.strictEqual(G.dayNumber(new Date(2026, 11, 26 + i)), i + 1, 'DST-safe');

const checkSchedule = (s, pool, from, modes = G.MINION_MODES) => {
  for (const m of modes) {
    const later = s[m].slice(from);
    assert(later.length >= 120, 'months of puzzles ahead');
    assert(later.every(id => pool.includes(id)), 'only current minions');
    const last = {};
    s[m].forEach((id, i) => { if (i >= from && id in last) assert(i - last[id] >= 40, `${id} comes back after ${i - last[id]} days`); last[id] = i; });
  }
  for (let i = from; i < Math.min(...modes.map(m => s[m].length)); i++) assert.strictEqual(new Set(modes.map(m => s[m][i])).size, modes.length, 'a different card in each mode');
};
const ids = M.map(m => m.id), today = Math.max(0, G.dayNumber(new Date()) + 1);
checkSchedule(S, ids, today);
checkSchedule(S, H.map(h => h.id), today, ['hero']);
for (const m of G.MODES) assert.strictEqual(G.dailyId(S, m, S[m].length + 1), S[m][0], 'starts over at the end');
for (const m of G.MINION_MODES) assert.strictEqual(new Set(G.buildSchedule(null, ids, 0, 5)[m]).size, ids.length, 'every minion comes up');
// Simulated patch: 40 minions leave and 40 arrive on day 90.
let sim = G.buildSchedule(null, ids, 0, 5);
const pool2 = ids.slice(40).concat(Array.from({ length: 40 }, (_, i) => 'NEW' + i)), next = G.buildSchedule(sim, pool2, 90, 6);
for (const m of G.MINION_MODES) assert.deepStrictEqual(next[m].slice(0, 90), sim[m].slice(0, 90), 'days in play never change');
checkSchedule(next, pool2, 90);
assert.deepStrictEqual(G.buildSchedule(next, pool2, 91, 7), next, 'no change when the pool is the same');
// A season rotation: most of the pool leaves at once, and most of it is new.
for (const keep of [60, 120, 200]) for (let seed = 1; seed <= 15; seed++) {
  const base = G.buildSchedule(null, ids, 0, seed), pool3 = ids.slice(-keep).concat(Array.from({ length: 200 }, (_, i) => 'S' + i));
  const s3 = G.buildSchedule(base, pool3, 30 + seed * 10, seed + 1);
  checkSchedule(s3, pool3, 30 + seed * 10);
  assert.deepStrictEqual(G.buildSchedule(s3, pool3, 31 + seed * 10, 9), s3, 'stable after a rotation');
}
// Years of monthly updates keep it topped up.
for (let d = 120; d < 1500; d += 30) { sim = G.buildSchedule(sim, ids, d, d); checkSchedule(sim, ids, d); }

for (const m of M) for (const v of Object.values(G.compare(m, m))) assert.strictEqual(v.state, 'hit');
for (const a of M) for (const b of M) if (a !== b && a.text !== b.text) continue; else assert.strictEqual(a, b, 'ability texts are unique');
let c = G.compare(mk({ tier: 2, attack: 9, tribes: ['Beast'] }), mk({ tier: 4, attack: 3, tribes: ['Beast', 'Naga'] }));
assert.deepStrictEqual([c.tier.arrow, c.attack.arrow, c.tribe.state, c.keywords.state], ['up', 'down', 'near', 'hit']);
assert.strictEqual(G.compare(mk({ tribes: ['All'] }), mk({ tribes: ['Demon'] })).tribe.state, 'near');
assert.strictEqual(G.compare(mk({ tribes: ['All'] }), mk({})).tribe.state, 'miss');

assert.strictEqual(G.search(M, 'brann', [])[0].name, 'Brann Bronzebeard');
assert.strictEqual(G.search(M, 'sindorei', []).length, 1);
assert.strictEqual(G.search(M, 'brann', [by('Brann Bronzebeard').id]).length, 0);
for (const m of M) assert(!G.hideName(m).includes(m.name), m.name);
assert(!/Orc-estra/.test(G.hideName(by('Orc-estra Conductor'))));

// Heroes
assert.strictEqual(new Set(H.map(h => h.text)).size, H.length, 'every hero power text is different');
for (const h of H) {
  assert(h.text && h.power, h.name + ' has a power');
  assert(!/\bleft[!.]\)/.test(h.text), h.name + ' has no live counter');
  for (const t of [h.text, h.power, h.buddy]) assert(!G.hideHero(h, t).includes(h.name), h.name + ' stays hidden');
}

// Delve
for (const c of M.concat(H)) assert(c.plays > 0, c.name + ' has a play count');
assert.strictEqual(new Set(G.PROMPTS.map(p => p.key)).size, G.PROMPTS.length, 'question keys are unique');
for (let seed = 1; seed <= 3000; seed++) {
  const q = G.pickQuestions(seed * 7919, M, H).map(G.promptByKey), kinds = {};
  assert.strictEqual(q.length, G.QUESTIONS);
  assert(q.some(p => p.on === 'hero'), 'always a hero question');
  q.forEach(p => { kinds[p.kind] = (kinds[p.kind] || 0) + 1; });
  assert(Object.values(kinds).every(n => n <= 2), 'varied');
  assert.strictEqual(new Set(q.map(p => p.on + p.subject)).size, q.length, 'no subject twice');
}
assert.deepStrictEqual(G.pickQuestions(5, M, H), G.pickQuestions(5, M, H), 'same questions for everyone');
for (const p of G.PROMPTS) {
  const list = G.answersTo(p, M, H);
  if (list.length < 2) continue;
  const digs = list.map(c => G.dig(p, c.id, M, H).depth);
  assert(digs[0] === 100 && digs[digs.length - 1] === 1000, p.key + ': most played is shallowest, least played deepest');
  assert(digs.every((d, i) => !i || d >= digs[i - 1]), p.key + ' gets deeper');
}
assert.strictEqual(G.dig(G.promptByKey('Beast'), by('Wrath Weaver').id, M, H), null, 'wrong answers score nothing');

let s = G.newStats();
s = G.recordResult(s, 1, true, 4); s = G.recordResult(s, 1, true, 4); s = G.recordResult(s, 2, true, 6);
assert.deepStrictEqual([s.played, s.streak, s.total], [2, 2, 10]);
assert.deepStrictEqual(s.dist, { 4: 1, 6: 1 });
assert.strictEqual(G.liveStreak(s, 3), 2); assert.strictEqual(G.liveStreak(s, 4), 0);
assert.strictEqual(G.recordResult(s, 4, true, 1).streak, 1);
assert.strictEqual(G.recordResult(s, 3, false, 9).streak, 0);
console.log('All tests passed.');
