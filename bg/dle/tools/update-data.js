// Rebuilds bg/dle/data.js: minions and heroes (HearthstoneJSON), how often each is played (Firestone)
// and the daily schedule.
// Puzzles up to tomorrow never change; later days adapt to the new pool.
//   node bg/dle/tools/update-data.js              fetch the latest patch
//   node bg/dle/tools/update-data.js cards.json   use a local copy
const fs = require('fs'), path = require('path'), https = require('https'), zlib = require('zlib');
const Game = require('../game.js');
const URL_ = 'https://api.hearthstonejson.com/v1/latest/enUS/cards.json';
const PLAYS = 'https://static.zerotoheroes.com/api/bgs/card-stats/last-patch/overview-from-hourly.gz.json';
const PICKS = 'https://static.zerotoheroes.com/api/bgs/hero-stats/mmr-100/last-patch/overview-from-hourly.gz.json';
// Marked as in the pool by HearthstoneJSON, but absent from hsbg.cards and never seen in play (checked 2026-12-26).
const NOT_IN_POOL = ['BG25_013' /* Rot Hide Gnoll */, 'BG22_HERO_007' /* Queen Azshara */, 'BG23_HERO_304' /* Lady Vashj */];
const PLAYS_MAX_AGE = 7;      // days before play counts are refreshed, so Delve's scores hold still
const PLAYS_MIN_GAMES = 100000; // just after a patch there are too few games to go by

const TRIBES = { MECHANICAL: 'Mech', ALL: 'All' };
const tribe = r => TRIBES[r] || r[0] + r.slice(1).toLowerCase();

// Keywords are read from the card text, so a player can check every clue.
const KEYWORDS = [
  ['Battlecry', /Battlecr(y|ies)/], ['Deathrattle', /Deathrattle/], ['Rally', /Rally/],
  ['Start of Combat', /Start of Combat/], ['End of turn', /end of ((your|every|each) )?(\w+ )?turn/i],
  ['Avenge', /Avenge/], ['Activate', /Activate/], ['Mission', /Mission:/], ['Choose One', /Choose One/],
  ['Spellcraft', /Spellcraft/], ['Taunt', /Taunt/], ['Divine Shield', /Divine Shield/], ['Reborn', /Reborn/],
  ['Windfury', /Windfury/], ['Venomous', /Venomous/], ['Stealth', /Stealth/], ['Resilient', /Resilient/],
  ['Magnetic', /Magneti[cz]/], ['Blood Gem', /Blood Gem/], ['Discover', /Discover/], ['Refresh', /Refresh/],
  ['Pass', /<b>Pass/], ['Bounty', /Bount(y|ies)/], ['Deity', /Deit(y|ies)/], ['Bonus Keyword', /Bonus Keyword/],
];

function get(url) {
  return new Promise((ok, no) => https.get(url, { headers: { 'User-Agent': 'bg-prep-updater' } }, r => {
    if (r.statusCode > 300 && r.statusCode < 400) return get(new URL(r.headers.location, url).href).then(ok, no);
    if (r.statusCode !== 200) return no(new Error('HTTP ' + r.statusCode));
    const parts = []; r.on('data', d => parts.push(d)); r.on('end', () => {
      const b = Buffer.concat(parts);
      try { ok((b[0] === 0x1f && b[1] === 0x8b ? zlib.gunzipSync(b) : b).toString()); } catch (e) { no(e); }
    });
  }).on('error', no));
}

const clean = t => (t || '').replace(/^\[x\]/, '').replace(/-\n(?!and |or )/g, '-').replace(/<\/?[bi]>/g, '').replace(/[\s_\u00a0]+/g, ' ').trim();

/** Fills in `plays` on every card. Cards without data (Duos only, brand new) count as average for their tier. */
async function addPlays(minions, heroes, old) {
  const today = new Date().toISOString().slice(0, 10), known = new Map();
  let date = old.PLAYS_DATE || '';
  const all = minions.concat(heroes);
  for (const c of (old.MINIONS || []).concat(old.HEROES || [])) if (c.plays !== undefined && !c.guess) known.set(c.id, c.plays);
  const stale = !date || (Date.parse(today) - Date.parse(date)) / 864e5 >= PLAYS_MAX_AGE || all.some(c => !known.has(c.id) && !(old.MINIONS || []).concat(old.HEROES || []).some(o => o.id === c.id));
  if (stale) try {
    const [cards, picks] = (await Promise.all([get(PLAYS), get(PICKS)])).map(s => JSON.parse(s));
    if (cards.dataPoints < PLAYS_MIN_GAMES || picks.dataPoints < PLAYS_MIN_GAMES) throw new Error('too few games since the patch');
    known.clear();
    cards.cardStats.forEach(c => known.set(c.cardId, c.totalPlayed));
    picks.heroStats.forEach(h => known.set(h.heroCardId, h.dataPoints));
    date = today;
  } catch (e) {
    if (!known.size) throw e;
    console.warn('Keeping the old play counts: ' + e.message);
  }
  const median = l => l.sort((a, b) => a - b)[Math.floor(l.length / 2)];
  const has = c => known.has(c.id) && !c.duos;      // the counts cover solo games only
  for (const list of [minions, heroes]) for (const c of list) {
    if (has(c)) c.plays = known.get(c.id);
    else { c.plays = median(list.filter(o => has(o) && o.tier === c.tier).map(o => known.get(o.id))) || median(list.filter(has).map(o => known.get(o.id))); c.guess = true; }
  }
  return date;
}

(async () => {
  const cards = JSON.parse(process.argv[2] ? fs.readFileSync(process.argv[2], 'utf8') : await get(URL_));
  const minions = cards.filter(c => c.isBattlegroundsPoolMinion && !NOT_IN_POOL.includes(c.id)).map(c => {
    const raw = c.text.replace(/[\s_\u00a0]+/g, ' ');
    return {
      id: c.id, name: c.name, tier: c.techLevel, attack: c.attack, health: c.health,
      tribes: (c.races || []).map(tribe).sort(),
      keywords: KEYWORDS.filter(k => k[1].test(raw)).map(k => k[0]),
      duos: !!c.isBattlegroundsDuosExclusive,
      text: clean(c.text),
    };
  }).sort((a, b) => a.id < b.id ? -1 : 1);
  if (minions.length < 100) throw new Error(`Only ${minions.length} minions found; the source format may have changed.`);
  const byDbf = new Map(cards.map(c => [c.dbfId, c]));
  const heroes = cards.filter(c => c.battlegroundsHero && byDbf.has(c.heroPowerDbfId) && !NOT_IN_POOL.includes(c.id)).map(c => {
    const p = byDbf.get(c.heroPowerDbfId), b = byDbf.get(c.battlegroundsBuddyDbfId);
    return {
      id: c.id, name: c.name, power: p.name, cost: p.hideCost ? 0 : p.cost || 0,
      text: clean(p.text).replace(/ *\([^()]*\bleft[!.]\)/g, ''),      // drop live counters such as "(3 left!)"
      buddy: b ? b.name : '', duos: !!c.isBattlegroundsDuosExclusive,
    };
  }).sort((a, b) => a.id < b.id ? -1 : 1);
  if (heroes.length < 60) throw new Error(`Only ${heroes.length} heroes found; the source format may have changed.`);
  const out = path.join(__dirname, '..', 'data.js');
  const old = fs.existsSync(out) ? require(out) : {};
  const playsDate = await addPlays(minions, heroes, old);
  // Lock through tomorrow: some time zones are already a day ahead.
  const today = Game.dayNumber(new Date()), locked = Math.max(0, today + 1);
  const seed = 20261226 + today;
  const schedule = {
    ...Game.buildSchedule(old.SCHEDULE, minions.map(m => m.id), locked, seed),
    ...Game.buildSchedule(old.SCHEDULE, heroes.map(h => h.id), locked, seed + 500, ['hero']),
  };
  fs.writeFileSync(out, '// Generated by bg/dle/tools/update-data.js. Do not edit by hand.\nvar MINIONS = [\n' +
    minions.map(m => JSON.stringify(m)).join(',\n') + '\n];\nvar HEROES = [\n' + heroes.map(h => JSON.stringify(h)).join(',\n') +
    '\n];\nvar PLAYS_DATE = ' + JSON.stringify(playsDate) + ';\nvar SCHEDULE = ' + JSON.stringify(schedule) + ';\nif (typeof module !== "undefined") module.exports = { MINIONS, HEROES, PLAYS_DATE, SCHEDULE };\n');
  console.log(`Wrote ${minions.length} minions and ${heroes.length} heroes. Play counts from ${playsDate}.`);
})().catch(e => { console.error(e.message); process.exit(1); });
