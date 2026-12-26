/*
 * Battlegroundle page: mode buttons, the four guess-the-card games, clues, results, stats and the
 * countdown. Loaded last by bg/dle/index.html. Uses MINIONS, HEROES and SCHEDULE (data.js),
 * Game (game.js) and createDelve (delve.js), which draws the fifth game.
 *
 * localStorage keys (all prefixed "bgDle."): day.<mode> (today's guesses) and stats.<mode> (played,
 * wins, streaks, guess counts), where <mode> is minion, ability, art, hero or delve.
 */
{
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const art = (c, size = 256) => `https://art.hearthstonejson.com/v1/${size}x/${c.id}.jpg`;
  const card = m => `https://art.hearthstonejson.com/v1/bgs/latest/enUS/256x/${m.id}.png`;
  const byId = Object.fromEntries(MINIONS.concat(HEROES).map(c => [c.id, c]));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : w === 'guess' ? 'es' : 's'}`;

  const INFO = {
    minion: { name: 'Minion', sub: 'Tribe, stats', title: 'Which minion is on the board?' },
    ability: { name: 'Ability', sub: 'Card text', title: 'Whose ability is this?' },
    art: { name: 'Art', sub: 'Zoomed in', title: 'Whose art is this?' },
    hero: { name: 'Hero', sub: 'Hero power', title: 'Whose hero power is this?' },
    delve: { name: 'Delve', sub: 'Seven questions, 25 seconds each. Rarely played answers dig deeper.' },
  };
  const ALL = Game.MODES.concat('delve');
  const GIVE_UP_AFTER = 8;
  const REVEAL_MS = 2900;                  // six tiles in turn; matches the delays in style.css
  const ZOOM = [6, 4.8, 3.9, 3.2, 2.6, 2.1, 1.75, 1.45, 1.2];
  const tribes = m => m.tribes.join(' / ') || 'None';
  // Clues that open after a number of wrong guesses: [guesses, label, HTML].
  const CLUES = {
    minion: [[5, 'Ability', m => esc(Game.hideName(m))], [8, 'First letter', m => esc(m.name[0])]],
    ability: [[2, 'Tier', m => m.tier], [4, 'Tribe', m => esc(tribes(m))], [6, 'Stats', m => `${m.attack}/${m.health}`]],
    art: [[3, 'Tribe', m => esc(tribes(m))], [6, 'Tier', m => m.tier]],
    hero: [[2, 'Power name', h => esc(Game.hideHero(h, h.power))], [4, 'Buddy', h => esc(h.buddy ? Game.hideHero(h, h.buddy) : 'None')],
      [6, 'Portrait', h => `<span class="face"><img src="${art(h)}" alt="Blurred hero portrait"></span>`]],
  };

  // ---- Saved progress (the game still runs if storage is blocked) ----
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('bgDle.' + k)) || d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem('bgDle.' + k, JSON.stringify(v)); } catch {} };
  const stats = md => load('stats.' + md, Game.newStats());

  let day = Game.dayNumber(new Date());
  let mode = 'minion', practice = false, matches = [], active = -1, fresh = false;
  let revealing = 0;                       // timer id while a winning row is still turning over
  const rounds = {};
  const pool = () => mode === 'delve' ? delve.pool() : mode === 'hero' ? HEROES : MINIONS;
  const blank = c => ({ answer: c.id, guesses: [], clues: [], done: null });

  function dailyRound(md) {
    const list = md === 'hero' ? HEROES : MINIONS;
    const answer = byId[Game.dailyId(SCHEDULE, md, day)] || list[day % list.length], s = load('day.' + md, null);
    // Start clean if the saved round is from another day or its cards have left the pool.
    return s && s.day === day && s.answer === answer.id && s.guesses.every(id => byId[id]) ? s : { day, ...blank(answer) };
  }
  const daily = md => rounds[md + false] = rounds[md + false] || dailyRound(md);
  function round() {
    if (!practice) return daily(mode);
    const list = pool();
    return rounds[mode + true] = rounds[mode + true] || blank(list[Math.floor(Math.random() * list.length)]);
  }
  /** 'won', 'lost' or null for a mode's daily puzzle. */
  const outcome = md => md === 'delve' ? delve.dailyDone() && 'won' : daily(md).done;
  const nextMode = () => ALL.find(m => m !== mode && !outcome(m));

  function finish(r, won) {
    r.done = won ? 'won' : 'lost';
    if (!practice) save('stats.' + mode, Game.recordResult(stats(mode), r.day, won, r.guesses.length));
  }

  function submit(c) {
    if (mode === 'delve') { $('#guess').value = ''; closeOptions(); return delve.answer(c); }
    const r = round();
    if (r.done || r.guesses.includes(c.id)) return;
    r.guesses.push(c.id);
    if (c.id === r.answer) finish(r, true);
    if (!practice) save('day.' + mode, r);
    $('#guess').value = '';
    closeOptions();
    // On a win, hold the result back until the last tile has shown.
    if (r.done && mode === 'minion')
      revealing = setTimeout(() => { revealing = 0; render(); reveal(100); }, REVEAL_MS);
    fresh = true;
    render();
    fresh = false;
    if (!r.done) $('#guess').focus(); else if (!revealing) reveal(300);
  }
  const glide = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const reveal = ms => setTimeout(() => $('#result').scrollIntoView({ block: 'nearest', behavior: glide() }), ms);

  // ---- Drawing ----
  const arrow = d => d ? `<svg viewBox="0 0 20 13" aria-hidden="true"><path fill="currentColor" d="${d === 'up' ? 'M10 0l10 13H0z' : 'M10 13L0 0h20z'}"/></svg>` : '';
  const WORDS = { hit: 'correct', near: 'partly correct', miss: 'wrong' };

  function boardRow(g, a, isNew) {
    const c = Game.compare(g, a);
    const cell = (label, v, text, i, num) => `<div class="cell ${v.state} ${num ? 'num' : ''}" style="--i:${i}" data-l="${label}" role="img" aria-label="${label} ${esc(text)}, ${WORDS[v.state]}${v.arrow ? ', answer is ' + (v.arrow === 'up' ? 'higher' : 'lower') : ''}">${v.arrow === 'up' ? arrow('up') : ''}${esc(text)}${v.arrow === 'down' ? arrow('down') : ''}</div>`;
    return `<div class="row ${isNew ? 'fresh' : ''}"><div class="cell who"><img src="${art(g)}" alt="">${esc(g.name)}</div>` +
      cell('Tribe', c.tribe, tribes(g), 1) + cell('Tier', c.tier, g.tier, 2, 1) + cell('Attack', c.attack, g.attack, 3, 1) +
      cell('Health', c.health, g.health, 4, 1) + cell('Keywords', c.keywords, g.keywords.join(', ') || 'None', 5) +
      cell('Duos only?', c.pool, g.duos ? 'Yes' : 'No', 6) + '</div>';
  }

  function drawTop() {
    $('.modes').innerHTML = ALL.map(m => {
      const d = !practice && !(revealing && m === mode) && outcome(m);
      return `<button type="button" id="mode-${m}" data-mode="${m}" aria-pressed="${m === mode}">${INFO[m].name}<small>${d === 'won' ? (m === 'delve' ? 'Done today' : 'Solved today') : d ? 'Missed today' : INFO[m].sub}</small></button>`;
    }).join('');
    $('#daily').setAttribute('aria-pressed', !practice);
    $('#practice').setAttribute('aria-pressed', practice);
    const streak = revealing ? 0 : Game.liveStreak(stats(mode), day);
    $('#label').textContent = practice ? 'Endless random puzzles. Doesn’t affect your streak.' : `Puzzle #${day}` + (streak ? ` · ${streak}-day streak` : '');
    $('#play').classList.toggle('delve', mode === 'delve');
    $('#shaft').hidden = mode !== 'delve';
  }

  function render() {
    drawTop();
    if (mode === 'delve') return delve.render();
    const real = round(), r = revealing ? { ...real, done: null } : real, a = byId[r.answer];
    const misses = r.guesses.filter(id => id !== a.id).length;

    // Puzzle
    let body = '';
    if (mode === 'ability') body = `<p class="quote">${esc(Game.hideName(a))}</p>`;
    if (mode === 'hero') body = `<p class="quote">${esc(Game.hideHero(a, a.text))}${a.cost ? `<small>Costs ${a.cost} Gold</small>` : ''}</p>`;
    if (mode === 'art') {
      const n = Game.rng([...a.id].reduce((h, c) => h * 31 + c.charCodeAt(0) | 0, 7));
      const x = 25 + n() * 50, y = 20 + n() * 45, z = r.done ? 1.2 : ZOOM[Math.min(misses, ZOOM.length - 1)];
      const old = $('.crop img');
      // Keep the same image element between guesses so the zoom-out animates.
      if (old && old.dataset.id === a.id && $('#puzzle').dataset.mode === 'art') old.style.scale = z;
      else body = `<div class="crop"><img data-id="${a.id}" src="${art(a, 512)}" alt="Zoomed-in card art" style="transform-origin:${x}% ${y}%;scale:${z}"></div>`;
    }
    const clues = r.done ? '' : CLUES[mode].map(([at, label, get], i) =>
      misses < at ? `<span class="clue">${label} clue in ${plural(at - misses, 'guess')}</span>`
      : r.clues.includes(i) ? `<span class="clue open"><b>${label}:</b> ${get(a)}</span>`
      : `<button type="button" class="clue" data-clue="${i}">Show ${label.toLowerCase()} clue</button>`).join('');
    const p = $('#puzzle');
    if (mode === 'art' && !body) p.querySelector('.clues').innerHTML = clues;
    else p.innerHTML = `<h2>${INFO[mode].title}</h2>${body}<div class="clues">${clues}</div>`;
    p.dataset.mode = mode;

    showForm(!r.done, mode === 'hero' ? 'Type a hero’s name' : 'Type a minion’s name');
    $('#guess').disabled = $('#form > button').disabled = !!revealing;
    $('#note').textContent = '';
    $('#giveup').hidden = r.done || revealing || !(practice || misses >= GIVE_UP_AFTER);

    // Result
    const box = $('#result');
    box.hidden = !r.done;
    if (r.done) {
      const pic = mode === 'hero' ? `<span class="face big"><img src="${art(a, 512)}" alt=""></span>` : `<img src="${card(a)}" alt="${esc(a.name)} card">`;
      box.className = '';
      box.innerHTML = `${pic}<div><h2>${esc(a.name)}</h2>` +
        `<p>${r.done === 'won' ? `You got it in ${plural(r.guesses.length, 'guess')}.` : 'Not this time. That was the answer.'}</p>` +
        (mode === 'hero' ? `<p><b>${esc(a.power)}:</b> ${esc(a.text)}</p>` : '') + actions('New puzzle') + '</div>';
      if (mode !== 'hero') box.querySelector('img').onerror = e => { e.target.onerror = null; e.target.src = art(a); };
      tick();
    }

    // Guesses, newest first
    const list = r.guesses.map(id => byId[id]).reverse();
    $('#guesses').innerHTML = !list.length ? '' : mode === 'minion'
      ? '<div class="row head" aria-hidden="true"><span>Minion</span><span>Tribe</span><span>Tier</span><span>Attack</span><span>Health</span><span>Keywords</span><span>Duos only?</span></div>' +
        list.map((g, i) => boardRow(g, a, fresh && !i)).join('') +
        '<p class="key"><span><i class="hit"></i>Correct</span><span><i class="near"></i>Partly correct</span><span><i class="miss"></i>Wrong</span><span>Arrows point to the answer: up is higher, down is lower</span></p>'
      : `<div class="list">${list.map(g => `<div class="pick ${g === a ? 'hit' : 'miss'}"><img src="${art(g)}" alt="">${esc(g.name)}<span>${g === a ? 'Correct' : 'Wrong'}</span></div>`).join('')}</div>`;
  }

  function showForm(on, placeholder) {
    $('#form').hidden = !on;
    $('#guess').placeholder = placeholder;
    $('#guess').disabled = $('#form > button').disabled = false;
  }

  /** Countdown and buttons under a finished puzzle. Shared with Delve. */
  function actions(again) {
    if (practice) return `<div class="actions"><button type="button" class="main" data-act="again">${again}</button></div>`;
    const left = nextMode(), allDone = ALL.every(outcome);
    return '<p>Next puzzles in <span id="next"></span></p><div class="actions">' +
      (left ? `<button type="button" class="main" data-act="mode" data-mode="${left}">Play ${INFO[left].name}</button>`
        : '<button type="button" class="main" data-act="shareAll">Copy today’s results</button>') +
      '<button type="button" data-act="share">Copy this result</button>' +
      (allDone ? '<button type="button" data-act="practice">Practice</button>' : '') + '</div>';
  }

  // ---- Name search ----
  function closeOptions() { matches = []; active = -1; drawOptions(); }
  function drawOptions() {
    const ul = $('#options'), input = $('#guess');
    ul.hidden = !matches.length;
    input.setAttribute('aria-expanded', !!matches.length);
    // Thumbnails would give the Art puzzle away, and Delve is about remembering.
    const plain = mode === 'art' || mode === 'delve';
    ul.innerHTML = matches.map((m, i) => `<li role="option" id="opt-${i}" data-id="${m.id}" aria-selected="${i === active}">${plain ? '' : `<img src="${art(m)}" alt="" loading="lazy">`}${esc(m.name)}</li>`).join('');
    if (active >= 0) { input.setAttribute('aria-activedescendant', 'opt-' + active); ul.children[active].scrollIntoView({ block: 'nearest' }); }
    else input.removeAttribute('aria-activedescendant');
  }
  const used = () => mode === 'delve' ? [] : round().guesses;
  $('#guess').addEventListener('input', e => {
    const q = e.target.value.trim(), min = mode === 'delve' ? 3 : 1;
    $('#note').textContent = '';
    matches = q.length < min ? [] : Game.search(pool(), q, used());
    if (mode === 'delve') matches = matches.slice(0, 6);
    active = matches.length ? 0 : -1;
    drawOptions();
    if (q.length >= min && !matches.length) $('#note').textContent = `No ${pool() === HEROES ? 'hero' : 'minion'} left in the current pool matches that.`;
  });
  $('#guess').addEventListener('keydown', e => {
    if (e.key === 'Escape') closeOptions();
    if (!matches.length || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    active = (active + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
    drawOptions();
  });
  $('#options').addEventListener('pointerdown', e => e.preventDefault());
  $('#options').addEventListener('click', e => { const li = e.target.closest('li'); if (li) submit(byId[li.dataset.id]); });
  $('#guess').addEventListener('blur', closeOptions);
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#guess').value.trim().toLowerCase();
    const m = matches[active] || pool().find(c => c.name.toLowerCase() === q);
    if (m) submit(m); else $('#note').textContent = 'Type a name, then pick it from the list.';
  });

  // ---- Buttons ----
  function go(m, p) {
    clearTimeout(revealing); revealing = 0;
    mode = m; practice = p;
    $('#guess').value = '';
    closeOptions();
    render();
  }
  $('.modes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { go(b.dataset.mode, practice); $('#mode-' + mode).focus(); } });
  $('#daily').onclick = () => go(mode, false);
  $('#practice').onclick = () => go(mode, true);
  $('#puzzle').addEventListener('click', e => {
    const b = e.target.closest('[data-clue]'); if (!b) return;
    const r = round(); r.clues.push(+b.dataset.clue);
    if (!practice) save('day.' + mode, r);
    render();
  });
  $('#giveup').onclick = () => { const r = round(); finish(r, false); if (!practice) save('day.' + mode, r); render(); reveal(100); };
  $('#result').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const act = b.dataset.act;
    if (act === 'next') delve.next();
    if (act === 'again') { if (mode === 'delve') delve.restart(); else { delete rounds[mode + true]; render(); $('#guess').focus(); } }
    if (act === 'practice') go(mode, true);
    if (act === 'mode') { go(b.dataset.mode, false); scrollTo({ top: 0, behavior: glide() }); }
    if (act === 'share' || act === 'shareAll') {
      const text = act === 'share' ? shareText() : shareAll();
      try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
      catch { openDialog(`<h2>Your result</h2><pre>${esc(text)}</pre>`); }
    }
  });
  const link = () => location.protocol.startsWith('http') && !/^(localhost|127\.)/.test(location.hostname) ? '\n' + location.origin + location.pathname : '';
  function shareText() {
    if (mode === 'delve') return delve.shareText() + link();
    const r = round(), a = byId[r.answer], sq = { hit: '🟩', near: '🟨', miss: '🟥' };
    const lines = mode === 'minion'
      ? r.guesses.slice(-8).map(id => Object.values(Game.compare(byId[id], a)).map(v => sq[v.state]).join(''))
      : [r.guesses.map(id => id === a.id ? '🟩' : '🟥').join('')];
    return [`Battlegroundle #${day} ${INFO[mode].name}: ${r.done === 'won' ? r.guesses.length : 'X'}`, ...lines].join('\n') + link();
  }
  const shareAll = () => `Battlegroundle #${day}\n` + Game.MODES.map(m => `${INFO[m].name} ${daily(m).done === 'won' ? daily(m).guesses.length : 'X'}`).join(' · ') +
    '\nDelve ' + delve.shareText().split('\n').slice(1).join(' ') + link();

  function openDialog(html) { $('#dialog-body').innerHTML = html; $('#dialog').showModal(); }
  $('#help').onclick = () => openDialog(`<h2>How to play</h2>
    <p>Five games about the current Battlegrounds pool. New puzzles arrive at midnight your time. In the first four, guess as often as you like.</p>
    <h3>Minion</h3><p>Each guess is compared with the answer. Green is right, striped gold is partly right (one shared tribe or keyword), dark red is wrong. An up arrow means the answer’s number is higher. “Duos only?” says whether the minion appears just in Duos games.</p>
    <p>Keywords are any mentioned in the card’s text, including ones it gives to other minions.</p>
    <h3>Ability and Hero</h3><p>Name the minion from its card text, or the hero from their hero power. Names are blacked out.</p>
    <h3>Art</h3><p>Name the minion from a close-up. Every wrong guess zooms out.</p>
    <h3>Delve</h3><p>Seven questions such as “Name a Beast”. You have ${delve.SECONDS} seconds for each, and your first right answer counts. The less often people play your card, the deeper you dig: ${Game.BANDS.map(b => `${b.name} ${b.depth} ft`).join(', ')}.</p>
    <p>Play counts come from recorded solo games. Duos-only cards count as average for their tier.</p>
    <p>Extra clues open as you miss. After ${GIVE_UP_AFTER} misses you can give up, which ends that game’s streak.</p>`);

  const figure = (n, l) => `<div><b>${n}</b>${l}</div>`;
  $('#stats').onclick = () => openDialog('<h2>Your daily stats</h2>' + Game.MODES.map(m => {
    const s = stats(m), b = Array(8).fill(0);
    Object.entries(s.dist || {}).forEach(([n, c]) => { b[Math.min(n, 8) - 1] += c; });
    const top = Math.max(...b);
    return `<h3>${INFO[m].name}</h3><div class="figures">${figure(s.played, 'played')}${figure(s.played ? Math.round(100 * s.wins / s.played) + '%' : '–', 'solved')}${figure(Game.liveStreak(s, day), 'streak')}${figure(s.best, 'best streak')}${figure(s.wins ? (s.total / s.wins).toFixed(1) : '–', 'average guesses')}</div>` +
      (top ? `<div class="bars" role="img" aria-label="Wins by number of guesses: ${b.map((c, i) => `${i + 1}${i === 7 ? ' or more' : ''}: ${c}`).join(', ')}">${b.map((c, i) => `<span><em style="height:${Math.round(c / top * 58)}px"></em>${i + 1}${i === 7 ? '+' : ''}</span>`).join('')}</div>` : '');
  }).join('') + (() => {
    const s = stats('delve');
    return `<h3>Delve</h3><div class="figures">${figure(s.played, 'played')}${figure(s.played ? Math.round(s.total / s.played).toLocaleString() : '–', 'average feet')}${figure((s.deepest || 0).toLocaleString(), 'deepest feet')}${figure(Game.liveStreak(s, day), 'streak')}${figure(s.best, 'best streak')}</div>`;
  })());

  // ---- Countdown and midnight rollover ----
  function tick() {
    const now = new Date(), today = Game.dayNumber(now);
    if (today !== day && !delve.busy()) {
      day = today;
      Game.MODES.forEach(m => delete rounds[m + false]);
      if (!practice) $('#guess').value = '', closeOptions();
      return render();
    }
    const el = $('#next'); if (!el) return;
    const s = Math.max(0, Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now) / 1000));
    el.textContent = [s / 3600, s / 60 % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
  }

  const delve = createDelve({
    $, esc, art, byId, load, save, stats, plural, actions, showForm, render, tick, closeOptions,
    day: () => day, practice: () => practice, visible: () => mode === 'delve',
  });
  render();
  setInterval(tick, 1000);
}
