# Andrew Simon — Portfolio Website

My personal site: IT support experience, skills, projects, games you can play in the browser, and a gallery of 3D models I've made in Blender.

It's plain HTML, CSS and JavaScript, with no framework, build step or package manager.

## What's on the site

| Page | What it is |
|---|---|
| `index.html` | The portfolio: hero with the patch panel, Experience, Skills, Education, **Projects**, **Games**, **3D work** (interactive model viewer), Contact |
| `Tidewall.html` | **Tidewall**, a wall-defense game I built, embedded from `tidewall/` |
| `handmade-world/` | **Handmade World**, a god game (built files; the source is a separate project) |
| `dont-dig-there/` | **Don't Dig There!**, a game about dwarfs who dig by themselves (built files; the source is a separate project) |
| `bg/dle/` | Forwards to **[Battlegroundle](https://cheeseydanish.github.io/Battlegroundle/)**, five daily Hearthstone Battlegrounds games, which now has its own repo |
| `bg/` | Forwards to **[Duos Prep](https://cheeseydanish.github.io/Battlegroundle/prep/)**, the Battlegrounds prep page, which is now part of Battlegroundle |

**Features**
- **The patch panel.** The site is styled as network gear. Each section has a port and a cable colour, and its cable runs down the page to the section's heading as you scroll. Click the plug beside a heading to go back to the top. There's also a loose cable that dangles in the hero, and you can drag it into a port to jump to that section.
- Light and dark themes ("Day shift" and "Night shift"). The choice is remembered and shared across pages.
- Every text colour meets **WCAG AAA** contrast (7:1) in both themes.
- The site respects the visitor's **reduced-motion** setting. Everything works from the keyboard and with screen readers.
- **3D models** you can orbit and zoom (Google's `<model-viewer>`). Large files only download when you click Load.
- Works with storage blocked (private browsing): nothing breaks, it just doesn't remember the theme.

## Quick start

No install needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/CheeseyDanish/Website.git
   ```
2. Serve the folder over HTTP. The 3D models and the embedded Tidewall game don't load from `file://`. Either of these works:
   ```bash
   python -m http.server 8000
   ```
   ```bash
   npx http-server -p 8000
   ```
3. Open http://localhost:8000.

Opening `index.html` by double-clicking still shows most of the site; only the models and Tidewall need a server.

## Project structure

```
Website/
├── index.html          Front page
├── Tidewall.html       Tidewall page (embeds tidewall/ in an iframe)
├── css/
│   └── style.css       All styles + the light/dark colour tokens
├── js/
│   ├── script.js       Theme toggle, mobile menu, current section in the navbar
│   ├── models.js       3D gallery: MODELS list + card builder
│   └── cables.js       The cables down the page and the loose one in the hero
├── tidewall/           Tidewall 2D: source, design docs (docs/) and rules (CLAUDE.md)
├── handmade-world/     Handmade World, built
├── dont-dig-there/     Don't Dig There!, built
└── assets/
    ├── games/*.webp    Game screenshots, 1120 × 630
    ├── models/*.glb    3D models (glTF binary, Draco-compressed)
    ├── powerbi/        Sales dashboard report and data
    ├── resume.pdf
    └── GoogleCertificate.pdf
```

Every script starts with a header comment that says what it does and what it depends on. For how the pieces fit together, see **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

## Common tasks

### Edit content
Text for every section is plain HTML in `index.html`. Each section is a `<section id="…">`.

### Change a CSS or JS file → bump its version
Browsers cache aggressively, so every stylesheet and script is linked with `?v=N`. After editing a file, increase its number everywhere it's linked:

```html
<link rel="stylesheet" href="css/style.css?v=9">   <!-- was v=8 -->
```

`style.css` is linked from `index.html` and `Tidewall.html`.

### Add a colour
Colours are custom properties at the top of `css/style.css`, defined once for light (`:root`) and once for dark (`body.dark-mode`). Use the tokens instead of raw colours: `--c-*` for cables and lines, `--ink-*` for text. If you add a text colour, check it reaches **7:1** against every background it appears on: [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/).

### Add a 3D model
1. In Blender: **File → Export → glTF 2.0**, format **glTF Binary (.glb)**, with **Draco compression** on.
2. Save it to `assets/models/`.
3. Add an entry to `MODELS` in `js/models.js`:
   ```js
   {
       title: 'Lamp',
       file: 'assets/models/lamp.glb',
       size: '40 KB',
       autoload: true,          // only for small files (< ~100 KB); big ones get a "Load" button
       description: 'A low-poly desk lamp.',
       alt: 'A low-poly 3D desk lamp'
   },
   ```
4. If you re-export an existing model, bump `MODEL_VERSION` in `js/models.js`.

### Add a game
Copy one of the `<article class="game">` blocks in the Games section of `index.html`, and put a 1120 × 630 screenshot in `assets/games/`.

### Add a section
1. Add the `<section id="…" class="section">` with a `.section-head` and `.section-title`.
2. Add a link to the navbar and a port to the patch panel, both in page order.
3. In `css/style.css`, give the section its `--cable` and `--ink` colours, and add its position to the `.ports li:nth-child` list. `cables.js` wires up whatever ports it finds.

### Working on Tidewall 2D
`tidewall/` is the home of the 2D game: its source (`index.html`, `style.css`, `js/`), its design documents (`tidewall/docs/`) and its rules (`tidewall/CLAUDE.md`). Edit it in place; there's nothing to copy. Run `node tidewall/serve.js` to test it on its own, and add `?dev` to the URL to load the balance bot. The game keeps its save under `localStorage` keys starting with `tidewall.`, so it never collides with the site's keys. The 3D version is a separate Unity project (the **TideWall** repo).

## Deployment

It's a static site, so any static host works: GitHub Pages, Netlify, Cloudflare Pages, or a plain web server. For GitHub Pages, go to **Settings → Pages → Deploy from a branch → `main` / root**. Pushing to that branch publishes the changes.

## Third-party resources

All of these load from CDNs at runtime; nothing is vendored into the repo.

| Resource | Used for | Source |
|---|---|---|
| [`<model-viewer>`](https://modelviewer.dev/) 3.5.0 | 3D model gallery | jsDelivr |
| [Font Awesome](https://fontawesome.com/) 6.4.0 | Icons | cdnjs |
| [Archivo](https://fonts.google.com/specimen/Archivo) | All text (one variable font, from condensed to expanded) | Google Fonts |

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The site uses CSS `aspect-ratio` and `text-wrap`; older browsers still show the content with simpler styling.

© Andrew Simon. All rights reserved.
