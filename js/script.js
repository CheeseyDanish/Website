/**
 * script.js — core behaviour for the front page (index.html): theme toggle, mobile menu,
 * footer year, and marking the section you're reading in the navbar.
 *
 * Load order: first script on index.html (before cables.js and models.js).
 * Globals defined: Store, prefersReducedMotion, applyTheme.
 * localStorage:   'darkMode' — "true" | "false". Also read by the inline script on
 *                 Tidewall.html, so both pages open in the same theme.
 */

/**
 * Small wrapper so the site still works when storage is blocked (private mode, strict browsers).
 * A blocked read returns null and a blocked write is ignored.
 */
const Store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// === Theme toggle (dark by default, remembers your choice) ===
const themeToggle = document.getElementById('theme-toggle');

/**
 * Switch between the dark ("Night shift") and light ("Day shift") themes.
 * The colours live in css/style.css under :root and body.dark-mode.
 * @param {boolean} isDark
 */
function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    const icon = themeToggle.querySelector('i');
    icon.classList.toggle('fa-sun', isDark);
    icon.classList.toggle('fa-moon', !isDark);
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}

applyTheme(Store.get('darkMode') !== 'false');

themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    applyTheme(isDark);
    Store.set('darkMode', isDark);
});

// === Mobile menu ===
// On narrow screens the nav links fold into a dropdown opened by #nav-toggle.
// Picking a link, pressing Escape, or tapping outside closes it again.
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navToggle.querySelector('i').className = open ? 'fas fa-xmark' : 'fas fa-bars';
};
navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); navToggle.focus(); }
});
document.addEventListener('click', (e) => { if (!e.target.closest('.navbar')) setMenu(false); });

// === Footer year ===
document.getElementById('year').textContent = new Date().getFullYear();

// === Which section am I in? ===
// Underlines the matching navbar link while its section crosses the middle of the screen.
if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const link = navLinks.querySelector(`a[href="#${entry.target.id}"]`);
            if (!link) return;
            if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section[id]').forEach((s) => watcher.observe(s));
}
