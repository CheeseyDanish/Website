/*
 * Battlegrounds Duos Prep: lobby tribe picker, hero ranking, comps, card lists, keyword search
 * and a 7-slot practice warband. Data comes from data.js (window.BG_DATA). No build step.
 *
 * Lobby logic: each tribe is '' (unknown), 'in' or 'out'. With 5 tribes marked in, the rest
 * count as out. A hero's "lobby avg" is its Duos average placement in games where those tribes
 * were present, averaged over the tribes marked in (or, if none are in yet, over every tribe not
 * marked out). Lower is better.
 *
 * localStorage keys (all prefixed "bgPrep."): lobby, tab, group, warband, wbOpen.
 */
(function () {
    'use strict';
    const D = window.BG_DATA;
    const TRIBES = D.tribes;                 // order matches each hero's `tr` array
    const LOBBY_SIZE = 5;
    const WARBAND_SIZE = 7;
    const ART_CARD = 'https://art.hearthstonejson.com/v1/bgs/latest/enUS/';
    const ART_HERO = 'https://art.hearthstonejson.com/v1/';
    const POWER = { S: 0, A: 1, B: 2, C: 3, D: 4 };
    const TRIBE_OF = { Mechs: 'Mech' };      // card list name -> tribe name
    const YES_RANK = { Yes: 0, Maybe: 1, No: 2 };

    // Keyword filters: label and the pattern searched for in card text.
    const KEYWORDS = [
        ['Battlecry', /\bbattlecry/i], ['Deathrattle', /\bdeathrattle/i], ['Divine Shield', /divine shield/i],
        ['Reborn', /\breborn/i], ['Windfury', /\bwindfury/i], ['Taunt', /\btaunt/i], ['Venomous', /\bvenomous|\bpoisonous/i],
        ['Stealth', /\bstealth/i], ['Magnetic', /\bmagnetic/i], ['Avenge', /\bavenge/i], ['Rally', /\brally/i],
        ['Start of Combat', /start of combat/i], ['End of Turn', /end of (your|every) turn/i], ['Start of Turn', /start of your turn/i],
        ['Bonus Keyword', /bonus keyword/i], ['Summon', /\bsummon/i], ['Discover', /\bdiscover/i], ['Tavern Spell', /tavern spell/i],
        ['Spellcraft', /\bspellcraft/i], ['Choose One', /choose one/i], ['Blood Gem', /blood gem/i], ['Gold', /\bgold\b/i],
        ['Golden', /\bgolden/i], ['Sell', /\bsell/i], ['Refresh', /\brefresh/i], ['Deity', /\bdeity/i], ['Pass (Duos)', /\bpass(es|ed)?\b/i]
    ];

    const Store = {
        get(k) { try { return JSON.parse(localStorage.getItem('bgPrep.' + k)); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem('bgPrep.' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
    };
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const cardArt = (id, size) => `${ART_CARD}${size}x/${id}.png`;

    /* ---------- card data: one row object per card per list ---------- */
    const HKEY = { Name: 'name', Tier: 'tier', 'Other Tribe': 'other', 'Card Text': 'text', Timewarp: 'tier', Chronum: 'cost', Type: 'type' };
    const cardById = {};
    const cardIdByName = {};
    const LISTS = D.groups.map((g) => {
        const tribe = TRIBE_OF[g.name] || g.name;
        const kind = g.name === 'Timewarped' ? 'Timewarped' : g.name === 'Spells' ? 'Spell' : 'Minion';
        const rows = g.cards.map((c) => {
            const r = { id: c.id, kind };
            g.header.forEach((h, i) => { r[HKEY[h]] = c.c[i]; });
            r.duos = /DUOS ONLY|Duos only/.test(c.c.join(' '));
            r.name = String(r.name).replace(/ \(Duos only\)$/, '');
            r.other = String(r.other || '').replace(/,? ?DUOS ONLY/, '');
            let tribes = [];
            if (kind === 'Minion') {
                if (g.name !== 'Neutral') tribes.push(tribe);
                r.other.split(', ').forEach((o) => {
                    if (o === 'All tribes') r.all = true;
                    else if (o) tribes.push(TRIBE_OF[o] || o);
                });
            } else if (kind === 'Timewarped') {
                const m = / - ([^()]+)/.exec(r.type || '');
                if (m) tribes = m[1].split(',').map((s) => s.trim());
                if (tribes.includes('All')) { r.all = true; tribes = []; }
            }
            r.tribes = tribes;
            r.kw = KEYWORDS.filter((k) => k[1].test(r.text || '')).map((k) => k[0]);
            const prev = cardById[r.id];
            if (prev) prev.tribes = [...new Set([...prev.tribes, ...tribes])];
            else cardById[r.id] = Object.assign({}, r, { tribes: tribes.slice() });
            if (!cardIdByName[r.name]) cardIdByName[r.name] = r.id;
            return r;
        });
        return { name: g.name, cols: g.header.map((h) => ({ key: HKEY[h], label: h })), rows };
    });
    // Only minions (including Timewarped minions) can go in the warband.
    const isMinion = (id) => {
        const r = cardById[id];
        return !!r && (r.kind === 'Minion' || (r.kind === 'Timewarped' && /^Minion/.test(r.type || '')));
    };
    const tierRank = (v) => (typeof v === 'number' ? v : v === 'Minor' ? 10 : v === 'Major' ? 11 : 99);
    const tribeText = (r) => (r.all ? 'All' : r.tribes.join(', '));
    const ALL_CARDS = Object.values(cardById)
        .map((r) => Object.assign(r, { tribeText: tribeText(r) }))
        .sort((a, b) => (tierRank(a.tier) - tierRank(b.tier)) || a.name.localeCompare(b.name));

    /* ---------- lobby ---------- */
    let lobby = Object.assign(Object.fromEntries(TRIBES.map((t) => [t, ''])), Store.get('lobby') || {});
    function lobbySets() {
        const ins = TRIBES.filter((t) => lobby[t] === 'in');
        const full = ins.length >= LOBBY_SIZE;
        const outs = TRIBES.filter((t) => lobby[t] === 'out' || (full && lobby[t] !== 'in'));
        return { ins, outs, full };
    }
    function allowed(tribe) {
        if (tribe === 'Neutral' || !TRIBES.includes(tribe)) return tribe === 'Neutral' ? 'yes' : 'maybe';
        const { ins, outs } = lobbySets();
        if (ins.includes(tribe)) return 'yes';
        if (outs.includes(tribe)) return 'no';
        return 'maybe';
    }
    const cardInLobby = (r) => r.all || !r.tribes.length || r.tribes.some((t) => allowed(t) !== 'no');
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
        lobby[t] = next === 'in' && lobbySets().ins.length >= LOBBY_SIZE ? 'out' : next;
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

    /* ---------- generic sorting ---------- */
    function compare(x, y, dir) {
        if (x == null || x === '') return (y == null || y === '') ? 0 : 1;   // blanks always last
        if (y == null || y === '') return -1;
        return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * dir;
    }
    function markSorted(thead, sort, attr) {
        thead.querySelectorAll(`button[${attr}]`).forEach((b) => {
            if (b.getAttribute(attr) === sort.key) b.dataset.dir = sort.dir; else delete b.dataset.dir;
        });
    }
    const nextSort = (sort, key, lowFirst) => (sort.key === key
        ? { key, dir: sort.dir === 'asc' ? 'desc' : 'asc' }
        : { key, dir: lowFirst ? 'asc' : 'desc' });

    /* ---------- heroes ---------- */
    let heroSort = { key: 'lobby', dir: 'asc' };
    $('hero-tribe').insertAdjacentHTML('beforeend', TRIBES.map((t) => `<option>${t}</option>`).join(''));
    function lobbyAvg(h) {
        if (!h.tr) return null;
        const { ins, outs } = lobbySets();
        if (!ins.length && !outs.length) return h.avg;
        const use = ins.length ? ins : TRIBES.filter((t) => !outs.includes(t));
        const vals = use.map((t) => h.tr[TRIBES.indexOf(t)]).filter((v) => typeof v === 'number');
        return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : h.avg;
    }
    function heroValue(h, k) {
        if (k === 'carry' || k === 'insta') return YES_RANK[h[k]];
        return h[k];
    }
    const yesCell = (v) => `<td class="${v === 'Yes' ? 'yes' : ''}">${esc(v)}</td>`;
    function renderHeroes() {
        const q = $('hero-q').value.trim().toLowerCase();
        const carry = $('hero-carry').value, insta = $('hero-insta').value, tribe = $('hero-tribe').value;
        const poolOnly = $('hero-pool').checked;
        const { ins, outs } = lobbySets();
        const picked = ins.length || outs.length;
        const rows = D.heroes
            .map((h) => Object.assign({}, h, { lobby: lobbyAvg(h), p1: h.p ? h.p[0] : null, top2: h.p ? h.p[0] + h.p[1] : null }))
            .filter((h) => (!q || h.n.toLowerCase().includes(q)) && (!poolOnly || h.status !== 'Not in current pool') &&
                (!carry || h.carry === carry) && (!insta || h.insta === insta) && (!tribe || (h.best || '').includes(tribe)));
        const k = heroSort.key, dir = heroSort.dir === 'asc' ? 1 : -1;
        rows.sort((a, b) => compare(heroValue(a, k), heroValue(b, k), dir) || a.n.localeCompare(b.n));
        $('hero-note').textContent = picked
            ? 'Lobby avg = this hero\'s average Duos placement in lobbies with your tribes. Green means better than its overall average.'
            : 'Pick lobby tribes above to rank heroes for that lobby.';
        $('hero-body').innerHTML = rows.map((h, i) => {
            const img = h.id ? `<button type="button" class="open" data-open="hero:${h.id}" data-name="${esc(h.n)}" data-peek="${ART_HERO}512x/${h.id}.jpg" data-kind="hero" aria-label="Open ${esc(h.n)}">` +
                `<img class="thumb" loading="lazy" src="${ART_HERO}256x/${h.id}.jpg" alt=""></button>` : '';
            if (h.avg == null) {
                return `<tr><td>${img}</td><td>${esc(h.n)}</td><td colspan="5" class="dim">${esc(h.status)}</td>` +
                    `${yesCell(h.carry)}${yesCell(h.insta)}<td></td></tr>`;
            }
            const d = h.lobby - h.avg;
            const delta = picked && Math.abs(d) >= 0.01 ? ` <span class="${d < 0 ? 'up' : 'down'}">${d < 0 ? '−' : '+'}${Math.abs(d).toFixed(2)}</span>` : '';
            return `<tr><td>${img}</td><td><span class="rank">${i + 1}</span>${esc(h.n)}</td>` +
                `<td class="num"><strong>${h.lobby.toFixed(2)}</strong>${delta}</td>` +
                `<td class="num">${h.avg.toFixed(2)}</td><td class="num">${h.top2.toFixed(1)}%</td><td class="num">${h.p1.toFixed(1)}%</td>` +
                `<td>${esc(h.best)}</td>${yesCell(h.carry)}${yesCell(h.insta)}<td class="num dim">${h.games.toLocaleString()}</td></tr>`;
        }).join('') || '<tr><td colspan="10" class="empty">No heroes match.</td></tr>';
        markSorted(document.querySelector('.heroes thead'), heroSort, 'data-sort');
    }
    document.querySelector('.heroes thead').addEventListener('click', (e) => {
        const b = e.target.closest('button[data-sort]');
        if (!b) return;
        const key = b.dataset.sort;
        heroSort = nextSort(heroSort, key, ['lobby', 'avg', 'n', 'best', 'carry', 'insta'].includes(key));
        renderHeroes();
    });
    ['hero-q', 'hero-carry', 'hero-insta', 'hero-tribe', 'hero-pool'].forEach((id) =>
        $(id).addEventListener(id === 'hero-q' ? 'input' : 'change', renderHeroes));

    /* ---------- card tables (Cards and Keywords tabs share this) ---------- */
    const inBand = (id) => warband.includes(id);
    // Picture opens the big view (card + related cards); "+ Add" (minions only) adds to the warband.
    const addBtn = (id, name) => isMinion(id)
        ? `<button type="button" class="addbtn${inBand(id) ? ' inband' : ''}" data-add="${id}" aria-label="Add ${esc(name)} to warband">+ Add</button>` : '';
    function thumbCell(r) {
        return `<td><div class="pic"><button type="button" class="open" data-open="${r.id}" data-peek="${cardArt(r.id, 512)}" ` +
            `aria-label="Open ${esc(r.name)}"><img class="thumb" loading="lazy" src="${cardArt(r.id, 256)}" alt=""></button>${addBtn(r.id, r.name)}</div></td>`;
    }
    function cell(r, key) {
        const v = r[key];
        if (key === 'name') return `<td>${esc(v)}${r.duos ? ' <span class="tag in">Duos only</span>' : ''}</td>`;
        if (key === 'text') return `<td>${esc(v)}${r.kw.length ? '<br>' + r.kw.map((k) => `<span class="kw">${esc(k)}</span>`).join('') : ''}</td>`;
        return `<td${typeof v === 'number' ? ' class="num"' : ''}>${esc(v)}</td>`;
    }
    function drawTable(head, body, cols, rows, sort) {
        head.innerHTML = '<tr><th scope="col"><span class="sr">Card (click to add)</span></th>' +
            cols.map((c) => `<th scope="col"><button data-col="${c.key}">${esc(c.label)}</button></th>`).join('') + '</tr>';
        if (sort.key) {
            const dir = sort.dir === 'asc' ? 1 : -1;
            const val = (r) => (sort.key === 'tier' ? tierRank(r.tier) : r[sort.key]);
            rows = rows.slice().sort((a, b) => compare(val(a), val(b), dir) || a.name.localeCompare(b.name));
        }
        body.innerHTML = rows.map((r) => '<tr>' + thumbCell(r) + cols.map((c) => cell(r, c.key)).join('') + '</tr>').join('') ||
            `<tr><td colspan="${cols.length + 1}" class="empty">No cards match.</td></tr>`;
        markSorted(head, sort, 'data-col');
    }
    function sortClick(getSort, setSort, render) {
        return (e) => {
            const b = e.target.closest('button[data-col]');
            if (!b) return;
            const key = b.dataset.col;
            setSort(nextSort(getSort(), key, true));
            render();
        };
    }

    /* Cards tab: one list at a time */
    let group = Store.get('group');
    if (!LISTS.some((l) => l.name === group)) group = LISTS[0].name;
    let cardTier = 'all';
    let cardSort = { key: null, dir: 'asc' };
    function renderGroups() {
        $('groups').innerHTML = LISTS.map((l) => {
            const t = TRIBE_OF[l.name] || l.name;
            const out = TRIBES.includes(t) && allowed(t) === 'no';
            return `<button type="button" class="chip${out ? ' muted' : ''}" aria-pressed="${l.name === group}" data-g="${esc(l.name)}"` +
                `${out ? ' title="Not in this lobby"' : ''}>${esc(l.name)} <span class="n">${l.rows.length}</span></button>`;
        }).join('');
    }
    function renderCards() {
        const l = LISTS.find((x) => x.name === group);
        const tiers = [...new Set(l.rows.map((r) => r.tier))];
        if (cardTier !== 'all' && !tiers.includes(cardTier)) cardTier = 'all';
        $('card-tiers').innerHTML = ['all', ...tiers].map((t) =>
            `<button type="button" class="chip" aria-pressed="${t === cardTier}" data-tier="${esc(t)}">${t === 'all' ? 'All tiers' : (typeof t === 'number' ? 'Tier ' + t : esc(t))}</button>`).join('');
        const q = $('card-q').value.trim().toLowerCase();
        const rows = l.rows.filter((r) => (cardTier === 'all' || r.tier === cardTier) &&
            (!q || [r.name, r.other, r.type, r.text].some((v) => String(v || '').toLowerCase().includes(q))));
        drawTable($('card-head'), $('card-body'), l.cols, rows, cardSort);
    }
    $('groups').addEventListener('click', (e) => {
        const b = e.target.closest('[data-g]');
        if (!b) return;
        group = b.dataset.g; cardTier = 'all'; cardSort = { key: null, dir: 'asc' };
        Store.set('group', group);
        renderGroups(); renderCards();
    });
    $('card-tiers').addEventListener('click', (e) => {
        const b = e.target.closest('[data-tier]');
        if (!b) return;
        const v = b.dataset.tier;
        cardTier = v === 'all' || isNaN(v) ? v : Number(v);
        renderCards();
    });
    $('card-q').addEventListener('input', renderCards);
    $('card-head').addEventListener('click', sortClick(() => cardSort, (s) => { cardSort = s; }, renderCards));

    /* Keywords tab: every card, filtered by keyword */
    const kwSel = new Set();
    let kwMode = 'all';
    let kwSort = { key: null, dir: 'asc' };
    const KW_COLS = [{ key: 'name', label: 'Name' }, { key: 'kind', label: 'Type' }, { key: 'tier', label: 'Tier' },
        { key: 'tribeText', label: 'Tribe' }, { key: 'text', label: 'Card Text' }];
    const KW_USED = KEYWORDS.map((k) => k[0]).filter((k) => ALL_CARDS.some((r) => r.kw.includes(k)));
    $('kw-tribe').insertAdjacentHTML('beforeend', [...TRIBES, 'Naga', 'Neutral'].map((t) => `<option>${t}</option>`).join(''));
    $('kw-tier').insertAdjacentHTML('beforeend', [1, 2, 3, 4, 5, 6, 7, 'Minor', 'Major'].map((t) =>
        `<option value="${t}">${typeof t === 'number' ? 'Tier ' + t : t + ' (Timewarped)'}</option>`).join(''));
    function kwMatch(r, sel) {
        if (!sel.size) return true;
        const has = [...sel].map((k) => r.kw.includes(k));
        return kwMode === 'all' ? has.every(Boolean) : has.some(Boolean);
    }
    function renderKeywords() {
        const kind = $('kw-kind').value, tribe = $('kw-tribe').value, tierV = $('kw-tier').value;
        const lobbyOnly = $('kw-lobby').checked;
        const q = $('kw-q').value.trim().toLowerCase();
        const base = ALL_CARDS.filter((r) => (!kind || r.kind === kind) &&
            (!tribe || (tribe === 'Neutral' ? (r.kind === 'Minion' && !r.tribes.length) : (r.all || r.tribes.includes(tribe)))) &&
            (!tierV || String(r.tier) === tierV) && (!lobbyOnly || cardInLobby(r)) &&
            (!q || (r.name + ' ' + r.text).toLowerCase().includes(q)));
        $('kw-chips').innerHTML = KW_USED.map((k) => {
            const on = kwSel.has(k);
            const trial = new Set(kwSel); trial.add(k);
            const n = on ? null : base.filter((r) => kwMatch(r, trial)).length;
            return `<button type="button" class="chip" aria-pressed="${on}" data-kw="${esc(k)}"${!on && !n ? ' disabled' : ''}>` +
                `${esc(k)}${on ? ' ✕' : ` <span class="n">${n}</span>`}</button>`;
        }).join('');
        const rows = base.filter((r) => kwMatch(r, kwSel));
        $('kw-count').textContent = `${rows.length} card${rows.length === 1 ? '' : 's'}` +
            (kwSel.size ? ` with ${[...kwSel].join(kwMode === 'all' ? ' + ' : ' or ')}` : '');
        drawTable($('kw-head'), $('kw-body'), KW_COLS, rows, kwSort);
    }
    $('kw-chips').addEventListener('click', (e) => {
        const b = e.target.closest('[data-kw]');
        if (!b) return;
        const k = b.dataset.kw;
        if (kwSel.has(k)) kwSel.delete(k); else kwSel.add(k);
        renderKeywords();
        const again = document.querySelector(`[data-kw="${CSS.escape(k)}"]`);
        if (again) again.focus();
    });
    ['all', 'any'].forEach((m) => $('kw-' + m).addEventListener('click', () => {
        kwMode = m;
        $('kw-all').setAttribute('aria-pressed', m === 'all');
        $('kw-any').setAttribute('aria-pressed', m === 'any');
        renderKeywords();
    }));
    ['kw-kind', 'kw-tribe', 'kw-tier', 'kw-lobby'].forEach((id) => $(id).addEventListener('change', renderKeywords));
    $('kw-q').addEventListener('input', renderKeywords);
    $('kw-clear').addEventListener('click', () => { kwSel.clear(); renderKeywords(); });
    $('kw-head').addEventListener('click', sortClick(() => kwSort, (s) => { kwSort = s; }, renderKeywords));

    /* ---------- comps ---------- */
    // Comp lists are comma-joined, and some card names contain ", " (e.g. "Hooktusk, Master Marauder").
    function splitNames(list) {
        const parts = list ? list.split(', ') : [];
        const out = [];
        for (let i = 0; i < parts.length; i++) {
            const pair = parts[i] + ', ' + parts[i + 1];
            if (i + 1 < parts.length && cardIdByName[pair]) { out.push(pair); i++; } else out.push(parts[i]);
        }
        return out;
    }
    function namesToIds(list) {
        return splitNames(list).map((n) => cardIdByName[n]).filter(Boolean);
    }
    function unitStrip(list, small) {
        if (!list) return '<span class="dim">none</span>';
        return '<div class="units">' + splitNames(list).map((n) => {
            const id = cardIdByName[n];
            if (!id) return `<span class="unit missing${small ? ' small' : ''}">${esc(n)}</span>`;
            return `<div class="unit${small ? ' small' : ''}"><button type="button" class="open" data-open="${id}" data-peek="${cardArt(id, 512)}" ` +
                `aria-label="Open ${esc(n)}"><img loading="lazy" src="${cardArt(id, 256)}" alt="">${esc(n)}</button>${addBtn(id, n)}</div>`;
        }).join('') + '</div>';
    }
    const JEEF = 'https://hsreplay.net/battlegrounds/comps/';
    function compGuide(c) {
        const link = c.jeef
            ? `<a href="${JEEF}${esc(c.jeef)}" target="_blank" rel="noopener">Jeef's full guide on HSReplay ↗</a>`
            : `<a href="${JEEF}" target="_blank" rel="noopener">Jeef's comp list on HSReplay ↗</a> <span class="dim">(no Jeef guide for this one)</span>`;
        return `<div class="guide">
                    <div class="label">How to play</div>
                    ${c.plan ? `<p>${esc(c.plan)}</p>` : ''}
                    ${c.commit ? `<p><strong>Commit when:</strong> ${esc(c.commit)}</p>` : ''}
                    ${c.tip ? `<p class="tip"><strong>Firestone tip:</strong> ${esc(c.tip)}</p>` : ''}
                    ${c.plan || c.commit || c.tip ? '' : '<p class="dim">No written guide yet.</p>'}
                    <p class="more">${link}</p>
                </div>`;
    }
    let compRows = [];
    function renderComps() {
        const order = { yes: 0, maybe: 1 };
        compRows = D.comps.map((c) => Object.assign({ ok: allowed(c.tribe) }, c))
            .filter((c) => c.ok !== 'no')
            .sort((a, b) => (order[a.ok] - order[b.ok]) || ((POWER[a.power] ?? 9) - (POWER[b.power] ?? 9)) || a.name.localeCompare(b.name));
        $('comp-list').innerHTML = compRows.map((c, i) => `
            <article class="comp">
                <div class="row">
                    <h3><span class="power" title="Power level">${esc(c.power)}</span>${esc(c.name)}</h3>
                    <button type="button" class="btn-sm" data-comp="${i}">Use as warband</button>
                </div>
                <div class="dim">${esc(c.tribe)} · ${esc(c.difficulty)} difficulty${c.ok === 'maybe' ? ' · tribe not confirmed in lobby' : ''}</div>
                <div class="label">Core${c.missing ? ` <span class="dim">(+${c.missing} rotated out)</span>` : ''}</div>
                ${unitStrip(c.core, false)}
                <div class="label">Add-ons</div>
                ${unitStrip(c.addons, true)}
                ${compGuide(c)}
            </article>`).join('') || '<p class="empty">No comps for these tribes.</p>';
    }

    /* ---------- warband ---------- */
    let warband = (Store.get('warband') || []).filter(isMinion).slice(0, WARBAND_SIZE);
    let msgTimer = 0;
    function say(text) {
        $('wb-msg').textContent = text;
        const st = document.getElementById('dt-status');   // also report inside the big view
        if (st) st.textContent = text;
        clearTimeout(msgTimer);
        msgTimer = setTimeout(() => { $('wb-msg').textContent = ''; }, 2500);
    }
    function setWarband(ids) {
        warband = ids.filter(isMinion).slice(0, WARBAND_SIZE);
        Store.set('warband', warband);
        renderWarband();
        refreshInBand();
    }
    function addToWarband(id) {
        if (!isMinion(id)) { say('Only minions can go in the warband.'); return; }
        if (warband.length >= WARBAND_SIZE) { say('Warband is full. Click a unit in it to remove it.'); return; }
        setWarband([...warband, id]);
        say(`Added ${cardById[id].name}`);
    }
    function refreshInBand() {   // update the green outlines without re-rendering whole tables
        document.querySelectorAll('[data-add]').forEach((el) => el.classList.toggle('inband', inBand(el.dataset.add)));
    }
    function renderWarband() {
        $('wb-count').textContent = `${warband.length}/${WARBAND_SIZE}`;
        const tally = {};
        warband.forEach((id) => {
            const r = cardById[id];
            const ts = r.all ? ['All'] : r.tribes.length ? r.tribes : [r.kind === 'Minion' ? 'Neutral' : r.kind];
            ts.forEach((t) => { tally[t] = (tally[t] || 0) + 1; });
        });
        $('wb-tribes').textContent = Object.entries(tally).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t} ×${n}`).join(' · ') ||
            'Use "+ Add" or right-click a minion to add it.';
        let html = '';
        for (let i = 0; i < WARBAND_SIZE; i++) {
            const id = warband[i];
            html += id
                ? `<li><div class="slot filled"><button type="button" class="open" data-open="${id}" data-peek="${cardArt(id, 512)}" aria-label="Open ${esc(cardById[id].name)}">` +
                  `<img src="${cardArt(id, 256)}" alt=""><span class="nm">${esc(cardById[id].name)}</span></button>` +
                  `<button type="button" class="x" data-remove="${i}" aria-label="Remove ${esc(cardById[id].name)}">×</button></div></li>`
                : `<li><div class="slot">Empty</div></li>`;
        }
        $('wb-slots').innerHTML = html;
    }
    $('wb-clear').addEventListener('click', () => setWarband([]));
    function setOpen(open) {
        $('wb-slots').hidden = !open;
        $('wb-toggle').textContent = open ? 'Hide' : 'Show';
        $('wb-toggle').setAttribute('aria-expanded', open);
        document.body.classList.toggle('wb-closed', !open);
        Store.set('wbOpen', open);
    }
    $('wb-toggle').addEventListener('click', () => setOpen($('wb-slots').hidden));

    /* ---------- tabs ---------- */
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    function showTab(id) {
        if (!$(id)) id = 'tab-heroes';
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

    /* ---------- big card on hover / focus; clicks add, remove or load ---------- */
    const peek = $('peek'), peekImg = peek.querySelector('img'), peekRel = $('peek-rel');
    let pinned = null;
    function place(x, y) {
        const w = peek.offsetWidth || 300, h = peek.offsetHeight || 420;
        let left = x + 24, top = y - h / 2;
        if (left + w > innerWidth - 8) left = x - w - 24;
        if (left < 8) left = Math.max(8, (innerWidth - w) / 2);
        top = Math.min(Math.max(8, top), innerHeight - h - 8);
        peek.style.left = left + 'px'; peek.style.top = top + 'px';
    }
    // Related cards (from data.js `rel`: [cards this one creates or mentions, cards that create or mention it]).
    const REL = D.rel || {}, TOK = D.tok || {};
    const relName = (id) => (cardById[id] ? cardById[id].name : TOK[id] || '');
    const FROM = {};   // reverse links, so generated cards (tokens) also know what makes them
    Object.entries(REL).forEach(([id, r]) => r[0].forEach((m) => { (FROM[m] = FROM[m] || []).push(id); }));
    function relLists(id) {
        const r = REL[id];
        const seen = new Set([relName(id)]);
        const uniq = (ids) => ids.filter((x) => { const n = relName(x); if (!n || seen.has(n)) return false; seen.add(n); return true; });
        const makes = uniq(r ? r[0] : []);
        const from = uniq(r ? r[1] : (FROM[id] || []));
        return { makes, from };
    }
    // big = the clickable version used in the big view; otherwise the small hover version.
    function relatedHtml(id, big) {
        const { makes, from } = relLists(id);
        const fig = (x) => big
            ? `<button type="button" class="open rel-card" data-open="${x}"><img src="${cardArt(x, 256)}" alt="" onerror="this.style.visibility='hidden'"><span>${esc(relName(x))}</span></button>`
            : `<figure><img src="${cardArt(x, 256)}" alt="" onerror="this.style.visibility='hidden'"><figcaption>${esc(relName(x))}</figcaption></figure>`;
        const block = (label, ids) => !ids.length ? '' :
            `<div class="rel-label">${label}</div><div class="rel-grid" style="--n:${Math.min(ids.length, 4)}">${ids.map(fig).join('')}</div>`;
        return block('Creates / mentions', makes) + block('Comes from', from);
    }
    function show(el, x, y) {
        peekImg.src = el.dataset.peek;
        peek.classList.toggle('hero', el.dataset.kind === 'hero');
        const m = /\/512x\/([^/]+)\.png$/.exec(el.dataset.peek);
        const rel = m ? relatedHtml(m[1]) : '';
        peekRel.innerHTML = rel;
        peekRel.hidden = !rel;
        peek.hidden = false;
        last = { x, y };
        place(x, y);
        const replace = () => { if (!peek.hidden) place(last.x, last.y); };
        peekImg.onload = replace;
        peekRel.querySelectorAll('img').forEach((i) => { i.onload = replace; });
    }
    function hide() { peek.hidden = true; pinned = null; current = null; }

    // The big card follows whatever is under the pointer right now: it changes or disappears the
    // moment the pointer leaves a picture, even if the page re-rendered under it.
    let current = null, last = { x: 0, y: 0 }, lastPointer = 'mouse';
    function track(e) {
        lastPointer = e.pointerType || 'mouse';
        if (lastPointer === 'touch' || pinned) return;
        if (dlg.open) { if (!peek.hidden) hide(); return; }   // no hover previews over the big view
        const el = e.target.closest ? e.target.closest('[data-peek]') : null;
        if (!el) { if (!peek.hidden) hide(); return; }       // off every picture: always close
        if (el !== current || peek.hidden) { current = el; show(el, e.clientX, e.clientY); }
        else { last = { x: e.clientX, y: e.clientY }; place(e.clientX, e.clientY); }
    }
    document.addEventListener('pointerover', track);
    document.addEventListener('pointermove', track);
    document.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType || 'mouse'; });
    // Pointer left the page (e.g. moved onto another window or the browser's own UI).
    document.addEventListener('mouseout', (e) => { if (!e.relatedTarget && !pinned) hide(); });
    document.documentElement.addEventListener('mouseleave', () => { if (!pinned) hide(); });
    addEventListener('blur', () => hide());
    // Safety net: if the picture it belongs to is no longer hovered or keyboard-focused, close it.
    setInterval(() => {
        if (peek.hidden || pinned) return;
        if (!current || !current.isConnected || !(current.matches(':hover') || current.matches(':focus-visible'))) hide();
    }, 200);
    new MutationObserver(() => { if (current && !current.isConnected) hide(); })
        .observe(document.body, { childList: true, subtree: true });

    document.addEventListener('click', (e) => {
        const add = e.target.closest('[data-add]');
        if (add) { addToWarband(add.dataset.add); return; }
        const rm = e.target.closest('[data-remove]');
        if (rm) {
            const i = Number(rm.dataset.remove);
            const name = cardById[warband[i]].name;
            setWarband(warband.filter((_, j) => j !== i));
            hide(); say(`Removed ${name}`);
            return;
        }
        const comp = e.target.closest('[data-comp]');
        if (comp) {
            const c = compRows[Number(comp.dataset.comp)];
            const ids = [...namesToIds(c.core), ...namesToIds(c.addons)].filter(isMinion);
            setWarband(ids);
            say(`Loaded ${c.name}${ids.length > WARBAND_SIZE ? ` (first ${WARBAND_SIZE} units)` : ''}`);
            setOpen(true);
            return;
        }
        const open = e.target.closest('[data-open]');
        if (open) { hide(); openDetail(open.dataset.open, open.closest('#detail') ? 'push' : 'new', open.dataset.name); return; }
        if (e.target === dlg) dlg.close();   // click on the dimmed backdrop
    });

    /* ---------- big view: click any picture to see the card large with all its related cards ---------- */
    const dlg = $('detail');
    let trail = [];   // cards opened from inside the big view, for the Back button
    function cardFacts(id) {
        const r = cardById[id];
        if (!r) return { title: relName(id), line: 'Created by other cards', text: '', kw: [] };
        const tier = typeof r.tier === 'number' ? `Tier ${r.tier}` : r.tier ? `${r.tier} Timewarped` : '';
        const tribe = r.all ? 'All tribes' : r.tribes.length ? r.tribes.join(', ') : r.kind === 'Minion' ? 'Neutral' : '';
        const kind = r.kind === 'Timewarped' ? (isMinion(id) ? 'Timewarped minion' : 'Timewarped spell') : r.kind;
        return { title: r.name, line: [kind, tier, tribe, r.duos ? 'Duos only' : ''].filter(Boolean).join(' · '), text: r.text, kw: r.kw };
    }
    function openDetail(key, mode, heroName) {
        if (mode === 'push' && dlg.dataset.key) trail.push(dlg.dataset.key);
        if (mode === 'new') trail = [];
        dlg.dataset.key = key;
        let html;
        if (key.startsWith('hero:')) {
            const id = key.slice(5);
            const h = D.heroes.find((x) => x.id === id) || { n: heroName || '' };
            const stats = h.avg != null
                ? `Avg place ${h.avg.toFixed(2)} · Top 2 ${(h.p[0] + h.p[1]).toFixed(1)}% · 1st ${h.p[0].toFixed(1)}% · ${h.games.toLocaleString()} games`
                : esc(h.status || '');
            html = `<div class="dt-main"><img class="dt-card hero" src="${ART_HERO}512x/${id}.jpg" alt="">` +
                `<div class="dt-info"><h2 id="dt-name">${esc(h.n)}</h2><p class="dim">${stats}</p>` +
                (h.best ? `<p>Best tribes: ${esc(h.best)}</p>` : '') +
                `<p>Carry: ${esc(h.carry || '–')} · Insta pick: ${esc(h.insta || '–')}</p></div></div>`;
        } else {
            const f = cardFacts(key);
            const rel = relatedHtml(key, true);
            html = `<div class="dt-main"><img class="dt-card" src="${cardArt(key, 512)}" alt="">` +
                `<div class="dt-info"><h2 id="dt-name">${esc(f.title)}</h2><p class="dim">${esc(f.line)}</p>` +
                (f.text ? `<p class="dt-text">${esc(f.text)}</p>` : '') +
                (f.kw.length ? `<p>${f.kw.map((k) => `<span class="kw">${esc(k)}</span>`).join('')}</p>` : '') +
                (isMinion(key) ? `<p><button type="button" class="btn-sm addbtn big${inBand(key) ? ' inband' : ''}" data-add="${key}">+ Add to warband</button> <span id="dt-status" class="dim" role="status"></span></p>` : '') +
                `</div></div>` +
                (rel ? `<div class="dt-rel">${rel}</div>` : '<p class="dim">No related cards.</p>');
        }
        $('dt-body').innerHTML = html;
        $('dt-back').hidden = !trail.length;
        if (!dlg.open) dlg.showModal();
        dlg.scrollTop = 0;
    }
    $('dt-close').addEventListener('click', () => dlg.close());
    $('dt-back').addEventListener('click', () => { const k = trail.pop(); if (k) openDetail(k, 'back'); });
    dlg.addEventListener('close', () => { trail = []; delete dlg.dataset.key; });
    document.addEventListener('focusin', (e) => {
        const el = e.target.closest('[data-peek]');
        if (el && e.target.matches(':focus-visible')) { const r = el.getBoundingClientRect(); show(el, r.right, r.top + r.height / 2); }
    });
    document.addEventListener('focusout', (e) => { if (e.target.closest('[data-peek]') && !pinned) hide(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });

    // Right-click a card picture (or its + Add button) to add it straight to the warband.
    document.addEventListener('contextmenu', (e) => {
        const el = e.target.closest('[data-open], [data-add]');
        if (!el || el.closest('#wb-slots')) return;         // normal menu everywhere else
        const id = el.dataset.add || el.dataset.open;
        if (!id || id.startsWith('hero:')) return;
        e.preventDefault();
        addToWarband(id);                                    // says "Only minions…" for spells
    });
    addEventListener('scroll', () => { if (!pinned) hide(); }, { passive: true });

    /* ---------- theme ---------- */
    $('theme').addEventListener('click', () => {
        const dark = !document.body.classList.contains('dark-mode');
        document.body.classList.toggle('dark-mode', dark);
        try { localStorage.setItem('darkMode', String(dark)); } catch (e) { /* ignore */ }
    });

    $('credits').innerHTML = `Updated automatically every day. Hero stats: Firestone Duos, all ranks, current patch (as of ${esc(D.stats)}). ` +
        'Comps from Firestone\'s comp guides. Card data and art: hsbg.cards and HearthstoneJSON. ' +
        'Not affiliated with Blizzard.';

    function renderAll() { renderTribes(); renderHeroes(); renderComps(); renderGroups(); renderCards(); renderKeywords(); }
    renderAll();
    renderWarband();
    setOpen(Store.get('wbOpen') !== false);
    showTab(Store.get('tab') || 'tab-heroes');
})();
