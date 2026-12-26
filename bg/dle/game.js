/*
 * Battlegroundle rules: what is hidden each day, how a guess compares, name search, streaks,
 * and Delve's questions and scoring. Pure functions with no page access, so tools/test.js can run them in Node.
 * Loaded by bg/dle/index.html after data.js, before delve.js and app.js. Defines the global `Game`.
 */
var Game = (() => {
  const MINION_MODES = ['minion', 'ability', 'art'];
  const MODES = MINION_MODES.concat('hero');       // the four guess-the-card games
  const LAUNCH = Date.UTC(2026, 11, 26);           // puzzle #1

  // The player's own calendar date decides the puzzle.
  const dayNumber = d => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - LAUNCH) / 864e5) + 1;

  function rng(seed) {
    return () => {
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shuffled(list, seed) {
    const a = list.slice(), r = rng(seed);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /**
   * The day's hidden minion or hero id. schedule[mode][0] is puzzle #1; past its end it starts over.
   * The schedule is stored in data.js so that card updates never change a puzzle already in play.
   */
  function dailyId(schedule, mode, day) {
    const list = schedule[mode], n = list.length;
    return list[(((day - 1) % n) + n) % n];
  }

  /**
   * Extends a stored schedule for a new card pool. Every day up to and including `lockedDay`
   * stays as it was. Later days lose minions that left the pool, gain new ones, and are topped up.
   */
  function buildSchedule(old, ids, lockedDay, seed, modes = MINION_MODES) {
    const MIN = 120, FULL = 400, GAP = 40, inPool = new Set(ids), out = {};
    modes.forEach((mode, k) => {
      const prev = old && old[mode] || [], rand = rng(seed + k);
      const locked = prev.slice(0, lockedDay), later = prev.slice(lockedDay).filter(id => inPool.has(id));
      if (prev.length) shuffled(ids.filter(id => !prev.includes(id)), seed + k)
        .forEach(id => later.splice(Math.floor(rand() * Math.min(later.length + 1, ids.length)), 0, id));
      if (later.length < MIN) for (let round = 1; later.length < FULL; round++) {
        // One full pass of the pool, with recently used minions held back to the end.
        const recent = new Set(locked.concat(later).slice(-60)), pass = shuffled(ids, seed + k + 10 * round);
        later.push(...pass.filter(id => !recent.has(id)), ...pass.filter(id => recent.has(id)));
      }
      out[mode] = locked.concat(later);
      // No minion in two modes on one day, or twice in one mode within GAP days. A big
      // rotation can bring repeats close together, so swap those with a later day.
      const list = out[mode];
      const fits = (id, i) => !modes.slice(0, k).some(m => out[m][i] === id) && !list.slice(Math.max(0, i - GAP), i).includes(id);
      for (let i = locked.length; i < list.length; i++) {
        if (fits(list[i], i)) continue;
        let j = i + 1;
        while (j < list.length && !fits(list[j], i)) j++;
        if (j === list.length) { list.length = i; break; }   // nothing left that fits: end here
        [list[i], list[j]] = [list[j], list[i]];
      }
    });
    return out;
  }

  function compareSets(guess, answer) {
    const same = guess.filter(x => answer.includes(x)).length;
    if (same === guess.length && same === answer.length) return 'hit';
    return same ? 'near' : 'miss';
  }
  const number = (g, a) => ({ state: g === a ? 'hit' : 'miss', arrow: g === a ? '' : a > g ? 'up' : 'down' });

  function compare(g, a) {
    // "All" counts as every tribe, so it partly matches any tribe but not "None".
    let tribes = compareSets(g.tribes, a.tribes);
    if (tribes === 'miss' && g.tribes.length && a.tribes.length && (g.tribes.includes('All') || a.tribes.includes('All'))) tribes = 'near';
    return {
      tribe: { state: tribes }, tier: number(g.tier, a.tier), attack: number(g.attack, a.attack),
      health: number(g.health, a.health), keywords: { state: compareSets(g.keywords, a.keywords) },
      pool: { state: g.duos === a.duos ? 'hit' : 'miss' },
    };
  }

  const plain = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '');
  function search(minions, query, usedIds) {
    const q = plain(query).trim();
    if (!q) return [];
    const rank = m => { const n = plain(m.name); return n.startsWith(q) ? 0 : n.includes(' ' + q) ? 1 : n.includes(q) ? 2 : 9; };
    return minions.filter(m => !usedIds.includes(m.id)).map(m => [rank(m), m]).filter(x => x[0] < 9)
      .sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name)).map(x => x[1]);
  }

  // Some abilities mention their own minion by name.
  const hideName = m => m.text.split(m.name).join('█████').split(m.name.split(' ')[0].length > 7 ? m.name.split(' ')[0] : m.name).join('█████');

  // Same for heroes, whose powers use only part of their name ("Azshara's Ambition").
  const COMMON = ['queen', 'master', 'captain', 'forest', 'great', 'living', 'legend', 'artist', 'manager', 'fallen', 'pirate'];
  function hideHero(hero, text) {
    const words = hero.name.split(/[ ,]+/).filter(w => w.length > 4 && !COMMON.includes(w.toLowerCase()));
    return words.reduce((t, w) => t.split(w).join('█████'), text);
  }

  // ---- Delve: seven questions; the less an answer is played, the deeper it digs ----
  const BANDS = [
    { name: 'Common', depth: 100, from: 0, square: '⬜' }, { name: 'Rare', depth: 250, from: 0.4, square: '🟦' },
    { name: 'Epic', depth: 500, from: 0.65, square: '🟪' }, { name: 'Legendary', depth: 750, from: 0.85, square: '🟧' },
    { name: 'Golden', depth: 1000, from: 1, square: '🟨' },
  ];
  const QUESTIONS = 7, MIN_ANSWERS = 8;
  const an = w => (/^[AEIOU]/.test(w) ? 'an ' : 'a ') + w;

  /** Every question: key, kind (at most two of a kind per dig), subject, on (minions or heroes), text, test. */
  const PROMPTS = [];
  const ask = (kind, subject, key, text, test, on = 'minion') => PROMPTS.push({ kind, subject, key, text, test, on });
  for (const t of ['Beast', 'Demon', 'Dragon', 'Elemental', 'Mech', 'Murloc', 'Naga', 'Pirate', 'Quilboar', 'Undead', 'Aberration']) {
    const is = m => m.tribes.includes(t) || m.tribes.includes('All'), who = t === 'Undead' ? 'an Undead minion' : an(t);
    ask('tribe', t, t, `Name ${who}`, is);
    ask('tribe', t, t + '-low', `Name ${who} from Tier 1, 2 or 3`, m => is(m) && m.tier <= 3);
    ask('tribe', t, t + '-high', `Name ${who} from Tier 5, 6 or 7`, m => is(m) && m.tier >= 5);
  }
  for (let t = 1; t <= 7; t++) ask('tier', 'tier' + t, 'tier' + t, `Name a Tier ${t} minion`, m => m.tier === t);
  for (const k of ['Battlecry', 'Deathrattle', 'Rally', 'Start of Combat', 'Taunt', 'Divine Shield', 'Reborn', 'Discover', 'Magnetic', 'Activate', 'Mission', 'Blood Gem', 'Refresh', 'Deity'])
    ask('keyword', k, k, `Name a minion whose text mentions ${k}`, m => m.keywords.includes(k));
  ask('keyword', 'End of turn', 'End of turn', 'Name a minion with an end of turn effect', m => m.keywords.includes('End of turn'));
  ask('stats', 'compare', 'more-attack', 'Name a minion with more Attack than Health', m => m.attack > m.health);
  ask('stats', 'compare', 'even', 'Name a minion with equal Attack and Health', m => m.attack === m.health);
  ask('stats', 'health', 'health10', 'Name a minion with 10 or more Health', m => m.health >= 10);
  ask('stats', 'attack', 'attack1', 'Name a minion with exactly 1 Attack', m => m.attack === 1);
  ask('stats', 'attack', 'attack7', 'Name a minion with 7 or more Attack', m => m.attack >= 7);
  ask('other', 'no-tribe', 'no-tribe', 'Name a minion with no tribe', m => !m.tribes.length);
  ask('other', 'one-word', 'one-word', 'Name a minion with a one-word name', m => !m.name.includes(' '));
  for (const l of 'BCDFGST') ask('other', 'letter', 'letter-' + l, `Name a minion starting with ${l}`, m => m.name[0] === l);
  ask('hero', 'any', 'hero', 'Name any hero', () => true, 'hero');
  ask('hero', 'cost', 'hero-cost', 'Name a hero whose power costs Gold', h => h.cost > 0, 'hero');
  ask('hero', 'discover', 'hero-discover', 'Name a hero whose power lets you Discover', h => /Discover/.test(h.text), 'hero');
  ask('hero', 'combat', 'hero-combat', 'Name a hero whose power says Start of Combat', h => /Start of Combat/.test(h.text), 'hero');
  ask('hero', 'one-word', 'hero-one-word', 'Name a hero with a one-word name', h => !h.name.includes(' '), 'hero');
  ask('hero', 'unlock', 'hero-unlock', 'Name a hero whose power unlocks later in the game', h => /Unlocks/.test(h.text), 'hero');
  ask('hero', 'golden', 'hero-buy', 'Name a hero whose power rewards buying cards', h => /(after|when) you (buy|spend)|cards? you buy/i.test(h.text), 'hero');

  const promptByKey = key => PROMPTS.find(p => p.key === key);
  /** Right answers to a question, most played first. */
  const answersTo = (p, minions, heroes) => (p.on === 'hero' ? heroes : minions).filter(p.test).sort((a, b) => b.plays - a.plays || (a.id < b.id ? -1 : 1));

  /** Seven varied question keys for a seed: always one hero question, at most two of any kind. */
  function pickQuestions(seed, minions, heroes) {
    const usable = shuffled(PROMPTS, seed).filter(p => answersTo(p, minions, heroes).length >= MIN_ANSWERS);
    const out = [], kinds = {};
    for (const p of [usable.find(p => p.on === 'hero')].concat(usable)) {
      if (!p || out.length === QUESTIONS || out.some(o => o.on === p.on && o.subject === p.subject) || (kinds[p.kind] || 0) >= 2) continue;
      out.push(p); kinds[p.kind] = (kinds[p.kind] || 0) + 1;
    }
    return shuffled(out, seed + 1).map(p => p.key);
  }

  /** Scores one answer; null if it doesn't fit the question. */
  function dig(p, id, minions, heroes) {
    const list = answersTo(p, minions, heroes), rank = list.findIndex(c => c.id === id);
    if (rank < 0) return null;
    const share = rank / (list.length - 1);
    let band = 0;
    BANDS.forEach((b, i) => { if (share >= b.from) band = i; });
    return { id, band, depth: BANDS[band].depth, rank: rank + 1, of: list.length, best: list[list.length - 1].id };
  }

  function recordResult(stats, day, won, guesses) {
    if (stats.lastDay === day) return stats;
    const streak = won ? (stats.lastWin === day - 1 ? stats.streak : 0) + 1 : 0;
    return { played: stats.played + 1, wins: stats.wins + (won ? 1 : 0), streak, best: Math.max(stats.best, streak),
      total: stats.total + (won ? guesses : 0), dist: won ? { ...stats.dist, [guesses]: ((stats.dist || {})[guesses] || 0) + 1 } : stats.dist || {}, lastDay: day, lastWin: won ? day : stats.lastWin };
  }
  const newStats = () => ({ played: 0, wins: 0, streak: 0, best: 0, total: 0, dist: {}, lastDay: null, lastWin: null });
  const liveStreak = (s, day) => s.lastWin !== null && s.lastWin >= day - 1 ? s.streak : 0;

  return { MODES, MINION_MODES, BANDS, QUESTIONS, PROMPTS, promptByKey, answersTo, pickQuestions, dig, hideHero, dayNumber, dailyId, buildSchedule, compare, search, hideName, recordResult, newStats, liveStreak, rng };
})();
if (typeof module !== 'undefined') module.exports = Game;
