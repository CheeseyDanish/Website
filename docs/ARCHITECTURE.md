# Architecture

How the site's pieces fit together. For setup and everyday tasks, see the [README](../README.md).

## Design goals
- **No build step.** Plain files served as-is, so anyone can clone and open them.
- **Accessible by default.** WCAG AAA text contrast, keyboard support everywhere, screen-reader labels, reduced-motion support.
- **Degrades gracefully.** Blocked storage, a missing CDN or an old browser never breaks the page; at worst a feature quietly switches off.
- **Small, readable modules.** Each script does one job and talks to the others through a few documented globals.

## Pages and scripts

```
index.html    ──▶ script.js ─▶ models.js ─▶ cables.js
Tidewall.html ──▶ (inline script only) + <iframe src="tidewall/index.html">
```

Scripts are classic `<script>` tags at the end of `<body>`, so the DOM exists when they run.

| Script | Defines (globals) | Uses |
|---|---|---|
| `script.js` | `Store`, `prefersReducedMotion`, `applyTheme` | DOM only |
| `models.js` | `MODEL_VERSION`, `MODELS` | `<model-viewer>` custom element (CDN, loaded as a module in `<head>`) |
| `cables.js` | nothing | `prefersReducedMotion` |

`Tidewall.html` has a tiny inline script in `<body>` that reads `localStorage.darkMode` before first paint, so it opens in the same theme as the front page without a flash.

## Theming

All colours are CSS custom properties defined twice in `css/style.css`: `:root` is the light theme ("Day shift") and `body.dark-mode` the dark one ("Night shift"). `applyTheme()` in `script.js` toggles the class and saves the choice under `darkMode`, the only `localStorage` key the front page uses.

Each cable colour comes in two tokens. `--c-*` is the cable itself, for lines and fills. `--ink-*` is the same hue adjusted to be readable as text. Each section sets `--cable` and `--ink` from those, and its components only use these two. The navbar, patch panel, screens and footer are "equipment" and stay dark in both themes (`--face*`).

## The cables

### Trunk (screens 1100px and wider)
`cables.js` finds every `.port`, follows its `href` to a section, and draws an SVG path from the port to that section's heading. The SVG covers `.rack`, which wraps the hero and `<main>`. `lay()` measures and rebuilds the paths; a `ResizeObserver` on `.rack` calls it whenever the page changes height, for example when images load. `pay()` runs on scroll and uses `stroke-dashoffset` to draw each cable down to where the reader is. Narrower screens show a short stub of cable beside each heading instead, in plain CSS.

### Loose cable (900px and wider, with a mouse)
A Verlet rope drawn on a canvas over the hero. `#plug-handle` is an invisible element that follows the plug and takes the pointer events, so the canvas never blocks clicks. Dropping the plug near a port clicks that port's link. It runs in fixed steps, so it swings the same on every screen. A light breeze keeps it swaying, and brushing it with the mouse pushes it. The simulation stops when the hero is off screen.

The ports are ordinary links, so keyboard, touch and screen-reader visitors lose nothing.

### Back to top
The plug beside each heading is a link to `#top` (`.to-top`). Following any `#top` link also lets the loose cable drop out of its port.

### Reduced motion
The trunk is drawn in full from the start, and there's no breeze: the loose cable hangs still until the visitor brushes or drags it, then swings and settles.

## Tidewall

`Tidewall.html` embeds `tidewall/index.html` in a 16:9 `<iframe>`. The frame's width is capped so the whole game fits under the page header. The game's source, design docs (`tidewall/docs/`) and rules (`tidewall/CLAUDE.md`) all live in that folder. Keyboard input goes to the iframe once the visitor clicks into it; if focus leaves it mid-night, the game pauses itself.

## Caching

Assets are linked with `?v=N` query strings, and 3D models get `?v=MODEL_VERSION`. Bump the number whenever the file changes, or returning visitors may keep an old cached copy.
