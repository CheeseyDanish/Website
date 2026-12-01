/*
 * Battlegrounds Duos Prep: lobby tribe picker, hero ranking, comps and card lists.
 * Data comes from data.js (window.BG_DATA). No build step.
 *
 * Lobby logic: each tribe is '' (unknown), 'in' or 'out'. With 5 tribes marked in, the
 * rest count as out. A hero's "lobby avg" is its Duos average placement in games where
 * those tribes were present, averaged over the tribes marked in (or, if none are marked
 * in yet, over every tribe not marked out). Lower is better.
 */
(function () {
    'use strict';
    const D = window.BG_DATA;
    const TRIBES = D.tribes;                 // order matches each hero's `tr` array
    const LOBBY_SIZE = 5;
    const ART_CARD = 'https://art.hearthstonejson.com/v1/bgs/latest/enUS/';
    const ART_HERO = 'https://art.hearthstonejson.com/v1/';
    const POWER = { S: 0, A: 1, B: 2, C: 3, D: 4 };
    const GROUP_TRIBE = { Mechs: 'Mech' };   // card list name -> tribe name

    const Store = {
        get(k) { try { return JSON.parse(localStorage.getItem('bgPrep.' + k)); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem('bgPrep.' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
    };
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    // Duos places teams 1st-4th, so "top 2" (1st + 2nd) is the useful win-rate column.
    D.heroes.forEach((h) => { if (h.p) h.top2 = h.p[0] + h.p[1]; });

    let lobby = Object.assign(Object.fromEntries(TRIBES.map((t) => [t, ''])), Store.get('lobby') || {});
    let heroSort = { key: 'lobby', dir: 'asc' };
    let group = Store.get('group') || D.groups[0].name;
    let tier = 'all';

    /* ---------- lobby ---------- */
    function lobbySets() {
        const ins = TRIBES.filter((t) => lobby[t] === 'in');
        const full = ins.length >= LOBBY_SIZE;
        const outs = TRIBES.filter((t) => lobby[t] === 'out' || (full && lobby[t] !== 'in'));
        return { ins, outs, full };
    }
    function allowed(tribe) {
        if (tribe === 'Neutral') return 'yes';
        const { ins, outs } = lobbySets();
        if (ins.includes(tribe)) return 'yes';
        if (outs.includes(tribe)) return 'no';
        return 'maybe';
    }
    function renderTribes() {
        const { ins, outs, full } = lobbySets();
        $('tribes').innerHTML = TRIBES.map((t) => {
            const s = lobby[t] || (full ? 'implied' : '');
            const label = s === 'in' ? 'in lobby' : (s === 'out' || s === 'implied') ? 'not in lobby' : 'unknown';
            return `<button class="tribe" type="button" data-t="${t}" data-s="${s}" aria-label="${t}: ${label}">${t}</button>`;
        }).join('');
        let msg;
        if (!ins.length && !outs.length) msg = 'No tribes picked: showing overall Duos stats.';
        else msg = `In: ${ins.join(', ') || 'none yet'}` + (outs.length ? ` · Out: ${outs.join(', ')}` : '') +
            (full ? '' : ` · ${LOBBY_SIZE - ins.length} more to find`);
        $('lobby-summary').textContent = msg;
    }
    $('tribes').addEventListener('click', (e) => {
        const b = e.target.closest('.tribe');
        if (!b) return;
        const t = b.dataset.t;
        const next = { '': 'in', in: 'out', out: '' }[lobby[t]];
        if (next === 'in' && lobbySets().ins.length >= LOBBY_SIZE) lobby[t] = 'out';
        else lobby[t] = next;
        Store.set('lobby', lobby);
        renderAll();
        const again = document.querySelector(`.tribe[data-t="${t}"]`);
        if (again) again.focus();
    });
    $('reset').addEventListener('click', () => {
        TRIBES.forEach((t) => { lobby[t] = ''; });
        Store.set('lobby', lobby);
        renderAll();
    });

    /* ---------- heroes ---------- */
    function lobbyAvg(h) {
        if (!h.tr) return null;
        const { ins, outs } = lobbySets();
        const use = ins.length ? ins : TRIBES.filter((t) => !outs.includes(t));
        if (!ins.length && !outs.length) return h.avg;
        const vals = use.map((t) => h.tr[TRIBES.indexOf(t)]).filter((v) => typeof v === 'number');
        return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : h.avg;
    }
    function renderHeroes() {
        const q = $('hero-q').value.trim().toLowerCase();
        const poolOnly = $('hero-pool').checked;
        const picked = lobbySets().ins.length || lobbySets().outs.length;
        let rows = D.heroes.map((h) => Object.assign({}, h, { lobby: lobbyAvg(h), p1: h.p ? h.p[0] : null }))
            .filter((h) => (!q || h.n.toLowerCase().includes(q)) && (!poolOnly || h.status !== 'Not in current pool'));
        const k = heroSort.key, dir = heroSort.dir === 'asc' ? 1 : -1;
        rows.sort((a, b) => {
            const x = a[k], y = b[k];
            if (x == null && y == null) return a.n.localeCompare(b.n);
            if (x == null) return 1;
            if (y == null) return -1;
            return (typeof x === 'string' ? x.localeCompare(y) : x - y) * dir;
        });
        $('hero-note').textContent = picked
            ? 'Lobby avg = this hero\'s average Duos placement in lobbies with your tribes. Green means better than its overall average.'
            : 'Pick lobby tribes above to rank heroes for that lobby. Lower placement is better.';
        $('hero-body').innerHTML = rows.map((h, i) => {
            const img = h.id ? `<img class="thumb" loading="lazy" src="${ART_HERO}256x/${h.id}.jpg" alt="" data-peek="${ART_HERO}512x/${h.id}.jpg" data-kind="hero">` : '';
            if (h.avg == null) {
                return `<tr><td>${img}</td><td>${esc(h.n)}</td><td colspan="5" class="dim">${esc(h.status)}</td>` +
                    `<td class="${h.carry === 'Yes' ? 'yes' : ''}">${esc(h.carry)}</td><td class="${h.insta === 'Yes' ? 'yes' : ''}">${esc(h.insta)}</td><td></td></tr>`;
            }
            const d = h.lobby - h.avg;
            const delta = picked && Math.abs(d) >= 0.01 ? ` <span class="${d < 0 ? 'up' : 'down'}">${d < 0 ? '−' : '+'}${Math.abs(d).toFixed(2)}</span>` : '';
            return `<tr><td>${img}</td><td><span class="rank">${i + 1}</span>${esc(h.n)}</td>` +
                `<td class="num"><strong>${h.lobby.toFixed(2)}</strong>${delta}</td>` +
                `<td class="num">${h.avg.toFixed(2)}</td><td class="num">${h.top2.toFixed(1)}%</td><td class="num">${h.p[0].toFixed(1)}%</td>` +
                `<td>${esc(h.best)}</td><td class="${h.carry === 'Yes' ? 'yes' : ''}">${esc(h.carry)}</td>` +
                `<td class="${h.insta === 'Yes' ? 'yes' : ''}">${esc(h.insta)}</td><td class="num dim">${h.games.toLocaleString()}</td></tr>`;
        }).join('') || '<tr><td colspan="10" class="empty">No heroes match.</td></tr>';
        document.querySelectorAll('.heroes th button').forEach((b) => {
            if (b.dataset.sort === heroSort.key) b.dataset.dir = heroSort.dir; else delete b.dataset.dir;
        });
    }
    document.querySelector('.heroes thead').addEventListener('click', (e) => {
        const b = e.target.closest('button[data-sort]');
        if (!b) return;
        const key = b.dataset.sort;
        const lowFirst = ['lobby', 'avg', 'n'].includes(key);
        heroSort = heroSort.key === key ? { key, dir: heroSort.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: lowFirst ? 'asc' : 'desc' };
        renderHeroes();
    });
    $('hero-q').addEventListener('input', renderHeroes);
    $('hero-pool').addEventListener('change', renderHeroes);

    /* ---------- comps ---------- */
    const cardIdByName = {};
    D.groups.forEach((g) => g.cards.forEach((c) => {
        const n = String(c.c[0]).replace(/ \(Duos only\)$/, '');
        if (!cardIdByName[n]) cardIdByName[n] = c.id;
    }));
    function cardLinks(list) {
        if (!list) return '<span class="dim">none</span>';
        return list.split(', ').map((n) => cardIdByName[n]
            ? `<button type="button" class="cardname" data-peek="${ART_CARD}512x/${cardIdByName[n]}.png">${esc(n)}</button>`
            : esc(n)).join(', ');
    }
    function renderComps() {
        const order = { yes: 0, maybe: 1 };
        const rows = D.comps.map((c) => Object.assign({ ok: allowed(c.tribe) }, c))
            .filter((c) => c.ok !== 'no')
            .sort((a, b) => (order[a.ok] - order[b.ok]) || ((POWER[a.power] ?? 9) - (POWER[b.power] ?? 9)) || a.name.localeCompare(b.name));
        $('comp-list').innerHTML = rows.map((c) => `
            <article class="comp">
                <h3><span class="power" title="Power level">${esc(c.power)}</span>${esc(c.name)}</h3>
                <div class="dim">${esc(c.tribe)} · ${esc(c.difficulty)} difficulty${c.ok === 'maybe' ? ' · tribe not confirmed in lobby' : ''}</div>
                <dl><dt>Core</dt><dd>${cardLinks(c.core)}${c.missing ? ` <span class="dim">(+${c.missing} rotated out)</span>` : ''}</dd>
                <dt>Add-ons</dt><dd>${cardLinks(c.addons)}</dd></dl>
                ${c.tip ? `<p class="tip">${esc(c.tip)}</p>` : ''}
            </article>`).join('') || '<p class="empty">No comps for these tribes.</p>';
    }

    /* ---------- cards ---------- */
    function renderGroups() {
        $('groups').innerHTML = D.groups.map((g) => {
            const t = GROUP_TRIBE[g.name] || g.name;
            const out = TRIBES.includes(t) && allowed(t) === 'no';
            return `<button type="button" class="chip${out ? ' muted' : ''}" aria-pressed="${g.name === group}" data-g="${esc(g.name)}"` +
                `${out ? ' title="Not in this lobby"' : ''}>${esc(g.name)} <span class="dim">${g.cards.length}</span></button>`;
        }).join('');
    }
    function renderCards() {
        const g = D.groups.find((x) => x.name === group) || D.groups[0];
        const tierCol = g.header.findIndex((h) => h === 'Tier' || h === 'Timewarp');
        const tiers = [...new Set(g.cards.map((c) => c.c[tierCol]))];
        if (tier !== 'all' && !tiers.includes(tier)) tier = 'all';
        $('tiers').innerHTML = ['all', ...tiers].map((t) =>
            `<button type="button" class="chip" aria-pressed="${t === tier}" data-tier="${esc(t)}">${t === 'all' ? 'All tiers' : (typeof t === 'number' ? 'Tier ' + t : esc(t))}</button>`).join('');
        const q = $('card-q').value.trim().toLowerCase();
        const rows = g.cards.filter((c) => (tier === 'all' || c.c[tierCol] === tier) &&
            (!q || c.c.some((v) => String(v).toLowerCase().includes(q))));
        $('card-head').innerHTML = '<tr><th scope="col"><span class="sr">Card</span></th>' + g.header.map((h) => `<th scope="col">${esc(h)}</th>`).join('') + '</tr>';
        $('card-body').innerHTML = rows.map((c) =>
            `<tr><td><img class="thumb" loading="lazy" src="${ART_CARD}256x/${c.id}.png" alt="${esc(c.c[0])}" data-peek="${ART_CARD}512x/${c.id}.png"></td>` +
            c.c.map((v, i) => `<td${typeof v === 'number' ? ' class="num"' : ''}>${i === g.header.length - 2 && /DUOS ONLY/.test(v) ? esc(v).replace('DUOS ONLY', '<span class="tag in">Duos only</span>') : esc(v)}</td>`).join('') + '</tr>'
        ).join('') || `<tr><td colspan="${g.header.length + 1}" class="empty">No cards match.</td></tr>`;
    }
    $('groups').addEventListener('click', (e) => {
        const b = e.target.closest('[data-g]');
        if (!b) return;
        group = b.dataset.g; tier = 'all';
        Store.set('group', group);
        renderGroups(); renderCards();
    });
    $('tiers').addEventListener('click', (e) => {
        const b = e.target.closest('[data-tier]');
        if (!b) return;
        const v = b.dataset.tier;
        tier = v === 'all' || isNaN(v) ? v : Number(v);
        renderCards();
    });
    $('card-q').addEventListener('input', renderCards);

    /* ---------- tabs ---------- */
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    function showTab(id) {
        tabs.forEach((t) => {
            const on = t.id === id;
            t.setAttribute('aria-selected', on);
            t.tabIndex = on ? 0 : -1;
            $(t.getAttribute('aria-controls')).hidden = !on;
        });
        Store.set('tab', id);
    }
    tabs.forEach((t, i) => {
        t.addEventListener('click', () => showTab(t.id));
        t.addEventListener('keydown', (e) => {
            const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
            if (!d) return;
            const n = tabs[(i + d + tabs.length) % tabs.length];
            showTab(n.id); n.focus();
        });
    });

    /* ---------- big card on hover / tap / focus ---------- */
    const peek = $('peek'), peekImg = peek.querySelector('img');
    let pinned = null;
    function place(x, y) {
        const w = peek.offsetWidth || 300, h = peek.offsetHeight || 420;
        let left = x + 24, top = y - h / 2;
        if (left + w > innerWidth - 8) left = x - w - 24;
        if (left < 8) left = Math.max(8, (innerWidth - w) / 2);
        top = Math.min(Math.max(8, top), innerHeight - h - 8);
        peek.style.left = left + 'px'; peek.style.top = top + 'px';
    }
    function show(el, x, y) {
        peekImg.src = el.dataset.peek;
        peek.classList.toggle('hero', el.dataset.kind === 'hero');
        peek.hidden = false;
        place(x, y);
        peekImg.onload = () => place(x, y);
    }
    function hide() { peek.hidden = true; pinned = null; }
    document.addEventListener('mouseover', (e) => {
        const el = e.target.closest('[data-peek]');
        if (el && !pinned) show(el, e.clientX, e.clientY);
    });
    document.addEventListener('mousemove', (e) => {
        if (!peek.hidden && !pinned && e.target.closest('[data-peek]')) place(e.clientX, e.clientY);
    });
    document.addEventListener('mouseout', (e) => {
        if (!pinned && e.target.closest('[data-peek]') && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-peek]') === e.target.closest('[data-peek]'))) hide();
    });
    document.addEventListener('click', (e) => {   // tap on touch screens
        const el = e.target.closest('[data-peek]');
        if (el) { pinned = pinned === el ? null : el; if (pinned) show(el, innerWidth / 2 - 150, innerHeight / 2); else hide(); }
        else if (pinned) hide();
    });
    document.addEventListener('focusin', (e) => {
        const el = e.target.closest('[data-peek]');
        if (el) { const r = el.getBoundingClientRect(); show(el, r.right, r.top + r.height / 2); }
    });
    document.addEventListener('focusout', (e) => { if (e.target.closest('[data-peek]')) hide(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
    addEventListener('scroll', () => { if (!pinned) hide(); }, { passive: true });

    /* ---------- theme ---------- */
    $('theme').addEventListener('click', () => {
        const dark = !document.body.classList.contains('dark-mode');
        document.body.classList.toggle('dark-mode', dark);
        try { localStorage.setItem('darkMode', String(dark)); } catch (e) { /* ignore */ }
    });

    $('credits').innerHTML = `Hero stats: Firestone Duos, all ranks, last patch before Season 15 (pulled ${esc(D.stats)}). ` +
        'Comps from Firestone\'s Duos comp guides (written before Season 15). Card data and art: hsbg.cards and HearthstoneJSON. ' +
        'Not affiliated with Blizzard.';

    function renderAll() { renderTribes(); renderHeroes(); renderComps(); renderGroups(); renderCards(); }
    renderAll();
    showTab(Store.get('tab') || 'tab-heroes');
})();
