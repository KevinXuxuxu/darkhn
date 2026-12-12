# HN Dark Mode

A tiny Chrome extension that themes [news.ycombinator.com](https://news.ycombinator.com/).
Pure CSS + two small scripts — no build step, no permissions, no network calls.

## Install

1. `chrome://extensions` → enable **Developer mode**
2. **Load unpacked** → select this folder
3. Open Hacker News; pick a theme from the toolbar popup (applies to open HN tabs immediately)

## Themes

Selected in the popup and remembered per page (stored in the page's own `localStorage`, so no extension storage API or service worker is involved).

| Theme | Background | Text | Links | Notes |
|---|---|---|---|---|
| **Original HN** | — | — | — | No styling injected at all: HN renders exactly as shipped |
| **GitHub dark** | `#1c1c1c` | `#c9d1d9` | `#6ea8fe` | The extension's first palette |
| **Penumbra Dark** | `#2C2E31` | `#8B8B8B` | `#009EDB` | Default |
| **Penumbra Dark+** | `#1D2024` | `#999999` | `#008FC6` | Higher contrast |
| **Penumbra Dark++** | `#101317` | `#A9A9A9` | `#009EDB` | Highest contrast |
| **Penumbra Light** | `#EFE8DD` | `#5E6063` | `#0F5C8A` | Light variant |

HN's iconic orange nav bar (`#ff6600`) with black text is kept in **every** theme, including the karma counter in it.

### Deviations from the Penumbra palettes

Two accent colors are brightened so they stay readable at HN's 10px font:

- links/scores use Penumbra's `contrast-plus-plus` accent tier instead of the plain
  `dark` tier (plain dark blue `#0081B4` is only ~3.1:1 on `#2C2E31`)
- Penumbra Light's blue is darkened to `#0F5C8A` (~3.6:1 → ~5.9:1)

Measured contrast (text on background): Penumbra Dark 4.0:1, Dark+ 5.7:1, Dark++ 7.9:1,
HN original 19.4:1, GitHub dark 11.0:1. Nav bar black-on-orange: 7.2:1.

## Files

- `apply.js` — content script: holds the theme CSS (variables + rules, `!important` throughout because HN hardcodes colors with high specificity and inline `style=`), injects it as a `<style>` element, and removes it for the "Original HN" option
- Theme id persisted in the page's own `localStorage["hn-theme"]`
- `popup.html` / `popup.js` — theme picker; talks to HN tabs via `chrome.tabs.sendMessage`
- `manifest.json` — Manifest V3, CSS injected on `news.ycombinator.com`

## Attribution

Color palettes: **Penumbra** by Neal McKee — <https://github.com/nealmckee/penumbra>. Penumbra's color palettes, themes and documentation are licensed MIT; the values used here come from `css/penumbra.css` and `base16/`/`base24/` in that repository.

## Known limits

- No per-image handling — screenshots and light ads stay light
- One global theme, not per-tab
- Selector-based: if HN changes its markup some elements may fall back to the base text color

### Thanks

@syscl for his self-hosted LLM: qwen4-35b-a3b-gsq-rco-iq3_xxs