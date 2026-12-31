// Hide the preview's own scrollbar — the iframe is sized to its content, so
// any sub-pixel overflow would otherwise show a stray bar inside the frame.
document.documentElement.style.overflow = "hidden";
document.body.style.overflow = "hidden";

// Follow the docs site's appearance toggle. JLDS dark mode is opt-in via
// data-theme="dark" on <html>; the parent posts the current theme to us.
function applyTheme(dark) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

// Recolor JLDS from one primary color, which is used exactly as picked. The other --brand steps
// take its hue: the tints keep about the lightness they have in index.css, as [lightness,
// color strength relative to brand-600], and hover and pressed are darker than the pick.
const TINTS = {
  50: [0.962, 0.2], 100: [0.909, 0.49], 200: [0.836, 0.88], 300: [0.747, 1.22], 400: [0.657, 1.3], 500: [0.564, 1.19],
};
const DARKER = { 700: 0.85, 800: 0.74, 900: 0.64 };
const primaryStyle = document.head.appendChild(document.createElement("style"));

// Fills that keep white text whatever the primary color is: status colors and avatars.
const NOT_PRIMARY = `.jl-btn--danger, .jl-badge--solid:not(.jl-badge--brand), .jl-banner--solid:not(.jl-banner--accent),
  .jl-timeline__dot:not([data-tone="accent"]), .jl-swiperow__action[data-tone], .jl-bottomnav__badge, .jl-avatar`;

function applyPrimary(color, text) {
  primaryStyle.textContent =
    (/^#[0-9a-f]{6}$/i.test(color) ? primaryCss(color) : "") +
    (text === "black" ? `:root { --text-on-brand: #000; } ${NOT_PRIMARY} { --text-on-brand: #fff; }` : "");
}

function primaryCss(color) {
  const tint = ([l, c]) => `oklch(from ${color} ${l} calc(min(c, 0.17) * ${c}) h)`;
  const ramp = [
    ...Object.entries(TINTS).map(([step, v]) => `--brand-${step}: ${tint(v)};`),
    `--brand-600: ${color};`,
    ...Object.entries(DARKER).map(([step, v]) => `--brand-${step}: oklch(from ${color} calc(l * ${v}) calc(c * ${v}) h);`),
  ].join(" ");
  // The dark theme blends its accent and sets two tints directly, so those need their own values.
  // Text in the primary color, such as links, darkens only when the color is too pale to read.
  return `:root { ${ramp} --text-brand: oklch(from ${color} min(l, 0.57) c h); }
    [data-theme="dark"] {
      --text-brand: var(--brand-400);
      --accent: var(--brand-600); --accent-hover: var(--brand-700); --accent-active: var(--brand-800);
      --accent-subtle: ${tint([0.254, 0.3])}; --accent-muted: ${tint([0.321, 0.45])};
    }`;
}

window.addEventListener("message", function (event) {
  if (event.data && event.data.type === "jlds-preview-theme") {
    applyTheme(event.data.dark);
    applyPrimary(event.data.primary, event.data.text);
  }
});

// Opened full screen: the docs link carries the same settings in the address.
if (window.self === window.top) {
  const query = new URLSearchParams(location.search);
  applyTheme(query.has("dark"));
  applyPrimary(query.get("primary"), query.get("text"));
}

function postHeight() {
  // Measure the body's border-box (content + padding); previews set body margin:0.
  // Math.ceil avoids a sub-pixel overflow that would show an internal scrollbar.
  const height = Math.ceil(document.body.getBoundingClientRect().height);
  parent.postMessage({ type: "jlds-preview-height", height }, "*");
}

window.addEventListener("load", function () {
  // Ask the parent to send the current theme now that our listener is ready.
  parent.postMessage({ type: "jlds-preview-ready" }, "*");
  postHeight();
});

// Geist loads async via @import — re-measure once fonts settle so the iframe
// grows to the reflowed height instead of clipping/scrolling.
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(postHeight);
}

new ResizeObserver(postHeight).observe(document.body);
