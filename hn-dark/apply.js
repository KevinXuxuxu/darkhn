// Injects the theme stylesheet, or injects nothing for "hn-original" so HN renders
// exactly as shipped. Theme id lives in the page's own localStorage (content scripts
// share the page origin), so no chrome.storage or service worker is needed.
const KEY = "hn-theme";
const DEFAULT = "penumbra-dark";
const OFF = "hn-original"; // no styling at all

const CSS = `/* HN Dark Mode — theme variables.
   Defaults = Penumbra Dark; [data-theme] set by apply.js from the page's localStorage.
   Penumbra values: https://github.com/nealmckee/penumbra (MIT) */

:root {
  --bg: #2C2E31;
  --bg-elevated: #383A3D;
  --fg: #8B8B8B;
  --fg-emph: #B4B1AD;
  --link: #009EDB;
  --orange: #D88F4C;
  --border: #484A4D;
}

:root[data-theme="gh-dark"] {          /* the extension's original palette */
  --bg: #1c1c1c;
  --bg-elevated: #22272e;
  --fg: #c9d1d9;
  --fg-emph: #e6edf3;
  --link: #6ea8fe;
  --orange: #ff9e57;
  --border: #444c56;
}

:root[data-theme="penumbra-dark"] {
  --bg: #2C2E31;
  --bg-elevated: #383A3D;
  --fg: #8B8B8B;
  --fg-emph: #B4B1AD;
  --link: #009EDB;
  --orange: #D88F4C;
  --border: #484A4D;
}

/* Penumbra dark-contrast-plus: darker bg, brighter fg and accents */
:root[data-theme="penumbra-dark-plus"] {
  --bg: #1D2024;
  --bg-elevated: #292B30;
  --fg: #999999;
  --fg-emph: #BAB8B4;
  --link: #008FC6;
  --orange: #C58145;
  --border: #292B30;
}

:root[data-theme="penumbra-dark-plus-plus"] {
  --bg: #101317;
  --bg-elevated: #1B1E23;
  --fg: #A9A9A9;
  --fg-emph: #C2C0BD;
  --link: #009EDB;
  --orange: #DA8F3E;
  --border: #1B1E23;
}

:root[data-theme="penumbra-light"] {
  --bg: #EFE8DD;
  --bg-elevated: #DFD9D0;
  --fg: #5E6063;
  --fg-emph: #484A4D;
  --link: #0F5C8A;          /* Penumbra light blue is 3.6:1; darkened to 5.9:1 */
  --orange: #B4763E;
  --border: #DFD9D0;
}

/* ---- rules (theme-agnostic) ---- */
html, body {
  background: var(--bg) !important;
  color: var(--fg) !important;
}

body, td, div, span, p, li, font, center, pre,
.comment, .ctext, .default, .title, .topline {
  color: var(--fg) !important;
}

a:link, a:visited, a {
  color: var(--link) !important;
}
a:hover {
  color: var(--link) !important;
  text-decoration: underline;
}

.storylink, .titleline > a {
  color: var(--fg-emph) !important;
}

.subtext, .subtext a:link, .subtext a:visited, .comhead, .age,
.hnmenu, .pagetop, #hnmenu, .side, .vote, .cnt {
  color: var(--fg) !important;
}

.score {
  color: var(--orange) !important;
}

td[bgcolor], table[bgcolor], [bgcolor] {
  background: var(--bg) !important;
}
/* HN's iconic orange bar, kept in every theme, with HN's original black text. */
td[bgcolor="#ff6600"], td[bgcolor="#ff6600"] a:link, td[bgcolor="#ff6600"] a:visited,
.pagetop, .pagetop a:link, .pagetop a:visited, #hnmenu a, .hnmenu a {
  background: #ff6600 !important;
  color: #000 !important;
}
#hnmain, body > table, table[border="0"], .indestd, .sittelinetd {
  background: transparent !important;
}

/* Karma counter in the nav bar keeps HN's original black (id beats the .pagetop rule). */
#karma, #karma:link, #karma:visited {
  color: #000 !important;
}

input, textarea, select, button {
  background: var(--bg-elevated) !important;
  color: var(--fg-emph) !important;
  border: 1px solid var(--border) !important;
}

img {
  border: 0;
}
/* No ::selection override: the browser's default blue highlight is the readable one. */`;

function read() {
  try {
    return localStorage.getItem(KEY) || DEFAULT;
  } catch (e) {
    return DEFAULT;
  }
}

function apply(theme) {
  const id = "hn-theme-style";
  let el = document.getElementById(id);
  if (theme === OFF) {
    if (el) el.remove();
    document.documentElement.removeAttribute("data-theme");
    return;
  }
  document.documentElement.dataset.theme = theme;
  if (!el) {
    el = document.createElement("style");
    el.id = id;
    document.documentElement.appendChild(el);
  }
  el.textContent = CSS;
}

apply(read());

chrome.runtime.onMessage.addListener((m, _sender, reply) => {
  if (!m) return;
  if (m.type === "theme") {
    apply(m.theme);
    try {
      localStorage.setItem(KEY, m.theme);
    } catch (e) {}
  }
  if (m.type === "getTheme") {
    reply({ theme: read() });
  }
});
