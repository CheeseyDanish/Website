/**
 * cables.js — the wiring on the front page (index.html).
 *
 *   1. The trunk: one coloured cable per section, from its port on the patch panel, down the left
 *      side of the page, and into the plug beside that section's heading. It pays out as you scroll.
 *   2. The loose cable: dangles in the hero, swings when the mouse brushes it, and can be dragged
 *      into a port to jump to that section. Going back to the top lets it drop out again.
 *      It's a mouse extra. The ports are ordinary links, so nothing depends on it.
 *      With reduced motion on it hangs still until you touch it, then swings and settles.
 *
 * Load order: after script.js (uses prefersReducedMotion). No globals defined.
 * Depends on: .rack, .hero, .patch-panel, .port links (href="#section"), .section-head, a[href="#top"],
 *             #loose-cable and #plug-handle in index.html; the "Cables" styles in css/style.css.
 */

// === 1. The trunk ===
(function trunk() {
    const rack = document.querySelector('.rack');
    const panel = document.querySelector('.patch-panel');
    const ports = [...document.querySelectorAll('.port')];
    if (!rack || !panel || !ports.length) return;

    const NS = 'http://www.w3.org/2000/svg';
    const GAP = 13;          // between neighbouring cables in the trunk
    const RADIUS = 16;       // corner bend
    const wide = window.matchMedia('(min-width: 1100px)');

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'trunk');
    svg.setAttribute('aria-hidden', 'true');
    rack.prepend(svg);

    // Each run: the port it leaves, the heading it ends at, and its three strokes
    const runs = ports.map((port) => {
        const section = document.querySelector(port.getAttribute('href'));
        const head = section.querySelector('.section-head');
        const g = document.createElementNS(NS, 'g');
        g.style.setProperty('--cable', getComputedStyle(section).getPropertyValue('--cable'));
        const strokes = ['casing', 'jacket', 'shine'].map((name) => {
            const p = document.createElementNS(NS, 'path');
            p.setAttribute('class', name);
            g.appendChild(p);
            return p;
        });
        return { port, section, head, g, strokes, total: 0, lead: 0, top: 0, end: 0 };
    });
    // The last section's cable is drawn first, so earlier ones cross over the top of it
    [...runs].reverse().forEach((r) => svg.appendChild(r.g));

    /** SVG path through square corners, each rounded off by RADIUS. @param {number[][]} pts */
    function bend(pts) {
        let d = `M${pts[0]}`;
        for (let i = 1; i < pts.length - 1; i++) {
            const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
            const r = Math.min(RADIUS, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, Math.hypot(c[0] - b[0], c[1] - b[1]) / 2);
            const toward = (p) => { const l = Math.hypot(p[0] - b[0], p[1] - b[1]) || 1; return [b[0] + (p[0] - b[0]) / l * r, b[1] + (p[1] - b[1]) / l * r]; };
            d += `L${toward(a)}Q${b} ${toward(c)}`;
        }
        return d + `L${pts[pts.length - 1]}`;
    }

    /** Measure the page and lay every cable again (on load, resize, and when content changes height). */
    function lay() {
        document.body.classList.toggle('wired', wide.matches);
        if (!wide.matches) return;
        const box = rack.getBoundingClientRect();
        const panelBottom = panel.getBoundingClientRect().bottom - box.top;
        runs.forEach((r, i) => {
            const port = r.port.getBoundingClientRect(), title = r.head.querySelector('.section-title').getBoundingClientRect();
            const x0 = port.left + port.width / 2 - box.left;
            const plugX = title.left - box.left - 12;
            const trunkX = plugX - 26 - i * GAP;                       // the first section's cable runs closest to the text
            const gatherY = panelBottom + 26 + i * GAP;
            r.end = title.top - box.top + parseFloat(getComputedStyle(r.head.querySelector('.section-title')).fontSize) * .58;
            r.top = gatherY;
            const d = bend([[x0, panelBottom - 4], [x0, gatherY], [trunkX, gatherY], [trunkX, r.end], [plugX + 14, r.end]]);
            r.strokes.forEach((p) => p.setAttribute('d', d));
            r.total = r.strokes[1].getTotalLength();
            r.lead = (gatherY - panelBottom) + Math.abs(x0 - trunkX);  // port to trunk: always drawn
            r.strokes.forEach((p) => { p.style.strokeDasharray = r.total; });
        });
        pay();
    }

    /** Draw each cable down to about where the reader is. */
    function pay() {
        if (!wide.matches) return;
        const y = prefersReducedMotion ? Infinity : window.innerHeight * .72 - rack.getBoundingClientRect().top;
        runs.forEach((r) => {
            const done = y >= r.end;
            const drawn = done ? r.total : Math.min(r.total, r.lead + Math.max(0, y - r.top));
            r.strokes.forEach((p) => { p.style.strokeDashoffset = r.total - drawn; });
            r.head.classList.toggle('live', done);
        });
    }

    let queued = false;
    window.addEventListener('scroll', () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; pay(); });
    }, { passive: true });
    wide.addEventListener('change', lay);
    new ResizeObserver(lay).observe(rack);
    if (document.fonts) document.fonts.ready.then(lay);
    // Cable colours differ between the light and dark themes
    new MutationObserver(() => runs.forEach((r) => r.g.style.setProperty('--cable', getComputedStyle(r.section).getPropertyValue('--cable'))))
        .observe(document.body, { attributes: true, attributeFilter: ['class'] });
    lay();
})();

// === 2. The loose cable ===
(function looseCable() {
    const hero = document.querySelector('.hero');
    const canvas = document.getElementById('loose-cable');
    const handle = document.getElementById('plug-handle');
    const hint = document.getElementById('panel-hint');
    const usable = window.matchMedia('(min-width: 900px) and (pointer: fine)');
    if (!hero || !canvas || !handle) return;

    const ctx = canvas.getContext('2d');
    const ports = [...document.querySelectorAll('.port')];
    const LINKS = 26, GRAVITY = 2100, SNAP = 62;
    const STEP = 1 / 240;                                  // fixed, so it swings the same on every screen
    const DRAG = prefersReducedMotion ? .9955 : .9985;     // speed kept per step
    const BREEZE = prefersReducedMotion ? 0 : 1;           // the sway that keeps it dangling
    let w = 0, h = 0, link = 0, anchor = { x: 0, y: 0 }, pts = [];
    let held = null;      // pointer position while dragging
    let plugged = null;   // the port the plug is in
    let visible = true, frame = 0, last = 0, spare = 0, time = 0, still = 0;
    let lively = !prefersReducedMotion;   // false: go straight to where it comes to rest
    let color = '', bg = '';

    /** Centre of a port's opening, in hero coordinates. */
    function socket(port) {
        const a = port.querySelector('.jack').getBoundingClientRect(), b = hero.getBoundingClientRect();
        return { x: a.left + a.width / 2 - b.left, y: a.top + a.height * .42 - b.top };
    }

    function size() {
        const on = usable.matches;
        canvas.hidden = handle.hidden = hint.hidden = !on;
        if (!on) { cancelAnimationFrame(frame); frame = 0; return; }
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = hero.clientWidth; h = hero.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const panelTop = document.querySelector('.patch-panel').getBoundingClientRect().top - hero.getBoundingClientRect().top;
        anchor = { x: w / 2 + Math.min(w * .5 - 120, 400), y: -12 };
        link = Math.max(200, panelTop - 100) / LINKS;
        // Start pulled to one side, so it swings in when the page opens
        if (!pts.length) pts = Array.from({ length: LINKS + 1 }, (_, i) => { const x = anchor.x + i * link * -.3, y = anchor.y + i * link * .93; return { x, y, px: x, py: y }; });
        wake();
    }

    function wake() { still = 0; if (!frame && visible && usable.matches) { last = performance.now(); frame = requestAnimationFrame(tick); } }

    /** Move everything on by STEP. @param {number} drag  @param {number} breeze 0 for still air */
    function step(drag, breeze) {
        const end = pts[LINKS];
        const target = held || (plugged && (() => { const s = socket(plugged); return { x: s.x, y: s.y - 14 }; })());
        time += STEP;
        pts.forEach((p, i) => {
            const vx = (p.x - p.px) * drag, vy = (p.y - p.py) * drag;
            // Two slow gusts that reach the plug a little after the top, so the cable bends as it sways
            const gust = breeze * (120 * Math.sin(time * 1.15 - i * .07) + 90 * Math.sin(time * 2.05 - i * .1)) * i / LINKS;
            p.px = p.x; p.py = p.y;
            p.x += vx + gust * STEP * STEP; p.y += vy + GRAVITY * STEP * STEP;
        });
        // More cable feeds out when it's pulled further than it hangs
        const reach = target ? Math.hypot(target.x - anchor.x, target.y - anchor.y) * 1.06 / LINKS : 0;
        const len = Math.max(link, reach);
        for (let k = 0; k < 16; k++) {
            pts[0].x = anchor.x; pts[0].y = anchor.y;
            if (target) { end.x += (target.x - end.x) * .5; end.y += (target.y - end.y) * .5; }
            for (let i = 0; i < LINKS; i++) {
                const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, off = (d - len) / d / 2;
                a.x += dx * off; a.y += dy * off; b.x -= dx * off; b.y -= dy * off;
            }
        }
        pts[0].x = anchor.x; pts[0].y = anchor.y;
    }

    function tick(now) {
        frame = 0;
        if (!lively) {
            for (let k = 0; k < 1200; k++) step(.98, 0);
            draw();
            return;
        }
        spare = Math.min(spare + (now - last) / 1000, .05);
        last = now;
        for (; spare >= STEP; spare -= STEP) step(DRAG, BREEZE);
        draw();
        const moving = pts.reduce((m, p) => Math.max(m, Math.abs(p.x - p.px) + Math.abs(p.y - p.py)), 0);
        still = moving < .02 && !held ? still + 1 : 0;
        if (still > 40) lively = !prefersReducedMotion;   // hanging still: sleep until something wakes it
        else if (visible) frame = requestAnimationFrame(tick);
    }

    function readColors() {
        const css = getComputedStyle(document.body);
        color = css.getPropertyValue('--loose').trim(); bg = css.getPropertyValue('--bg').trim();
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const line = (width, style, dx = 0) => {
            ctx.beginPath();
            ctx.moveTo(pts[0].x + dx, pts[0].y);
            for (let i = 1; i < LINKS; i++) ctx.quadraticCurveTo(pts[i].x + dx, pts[i].y, (pts[i].x + pts[i + 1].x) / 2 + dx, (pts[i].y + pts[i + 1].y) / 2);
            ctx.lineTo(pts[LINKS].x + dx, pts[LINKS].y);
            ctx.lineWidth = width; ctx.strokeStyle = style; ctx.stroke();
        };
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        line(15, bg); line(10, color); line(2, 'rgba(255,255,255,.45)', -2);

        // The plug hangs along the cable's last stretch, or points straight down in a port
        const e = pts[LINKS], q = pts[LINKS - 3];
        const angle = plugged && !held ? 0 : Math.atan2(e.x - q.x, e.y - q.y);
        ctx.save();
        ctx.translate(e.x, e.y); ctx.rotate(-angle);
        ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(-10, -20, 20, 26, [8, 8, 2, 2]); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,.22)'; for (let y = -10; y < 4; y += 5) ctx.fillRect(-10, y, 20, 2);
        ctx.fillStyle = '#DCE3FF'; ctx.beginPath(); ctx.roundRect(-14, 6, 28, 27, 3); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#6673B8'; ctx.stroke();
        ctx.fillStyle = '#A9B4E8'; ctx.fillRect(-6, 6, 12, 15);
        ctx.fillStyle = '#C99A2E'; for (let i = 0; i < 8; i++) ctx.fillRect(-11 + i * 2.9, 24, 1.7, 9);
        ctx.restore();
        handle.style.transform = `translate(${e.x}px, ${e.y + 6}px)`;
    }

    function plugIn(port) {
        plugged = port;
        ports.forEach((p) => p.classList.toggle('live', p === port));
        wake();
    }

    const at = (e) => { const b = hero.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top - 6 }; };
    const nearest = (p) => ports.map((port) => { const s = socket(port); return { port, d: Math.hypot(s.x - p.x, s.y - p.y - 20) }; }).sort((a, b) => a.d - b.d)[0];

    handle.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        handle.setPointerCapture(e.pointerId);
        held = at(e); plugged = null; lively = true;
        ports.forEach((p) => p.classList.remove('live'));
        wake();
    });
    handle.addEventListener('pointermove', (e) => {
        if (!held) return;
        held = at(e);
        const n = nearest(held);
        ports.forEach((p) => p.classList.toggle('near', p === n.port && n.d < SNAP));
        wake();
    });
    const drop = (e) => {
        if (!held) return;
        const n = nearest(held);
        held = null;
        ports.forEach((p) => p.classList.remove('near'));
        if (e.type === 'pointerup' && n.d < SNAP) {
            plugIn(n.port);
            // Long enough to see the link light before the page moves
            setTimeout(() => { if (plugged === n.port) n.port.click(); }, 450);
        }
        wake();
    };
    handle.addEventListener('pointerup', drop);
    handle.addEventListener('pointercancel', drop);

    // Brushing past with the mouse drags the nearby stretch of cable along
    const REACH = 34;
    let brush = null;
    hero.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || held || !usable.matches) { brush = null; return; }
        const now = { ...at(e), t: e.timeStamp }, was = brush;
        brush = now;
        const ms = was ? now.t - was.t : 0;
        if (ms <= 0 || ms > 100) return;
        const dx = now.x - was.x, dy = now.y - was.y, long = dx * dx + dy * dy || 1;
        const speed = (d) => Math.max(-1300, Math.min(1300, d / ms * 1000)) * STEP;
        let hit = false;
        for (let i = 1; i <= LINKS; i++) {
            const p = pts[i], along = Math.max(0, Math.min(1, ((p.x - was.x) * dx + (p.y - was.y) * dy) / long));
            const grip = .45 * (1 - Math.hypot(p.x - was.x - dx * along, p.y - was.y - dy * along) / REACH);
            if (grip <= 0) continue;
            hit = true;
            p.px = p.x - ((p.x - p.px) * (1 - grip) + speed(dx) * grip);
            p.py = p.y - ((p.y - p.py) * (1 - grip) + speed(dy) * grip * .3);
        }
        if (hit) { lively = true; wake(); }
    });

    // Going back to the top pulls the plug, so the cable is loose again when you get there
    document.querySelectorAll('a[href="#top"]').forEach((a) => a.addEventListener('click', () => {
        if (!plugged) return;
        plugged.classList.remove('live');
        plugged = null;
        wake();
    }));

    // Clicking a port the normal way plugs the cable in too
    ports.forEach((port) => port.addEventListener('click', () => { if (usable.matches) plugIn(port); }));

    // Scrolling gives it a nudge; it stops completely when the hero is off screen
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
        const dy = window.scrollY - lastY; lastY = window.scrollY;
        if (!visible || held || plugged || prefersReducedMotion) return;
        pts.forEach((p, i) => { p.px -= dy * .02 * i / LINKS; });
        wake();
    }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }).observe(hero);
    new MutationObserver(() => { readColors(); wake(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    readColors();
    usable.addEventListener('change', size);
    new ResizeObserver(size).observe(hero);
})();
