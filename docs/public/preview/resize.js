// Hide the preview's own scrollbar — the iframe is sized to its content, so
// any sub-pixel overflow would otherwise show a stray bar inside the frame.
document.documentElement.style.overflow = "hidden";
document.body.style.overflow = "hidden";

// Follow the docs site's appearance toggle. JLDS dark mode is opt-in via
// data-theme="dark" on <html>; the parent posts the current theme to us.
function applyTheme(dark) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

// Recolor JLDS from one primary color. Each --brand step takes the hue of that color and
// keeps about the lightness it has in index.css, so white text on it stays readable.
// Values are [lightness, color strength relative to brand-600]. Steps 400 and 500 are nudged,
// and strength is capped, so text keeps 4.5:1 contrast with any pick in light and dark.
const RAMP = {
  50: [0.962, 0.2], 100: [0.909, 0.49], 200: [0.836, 0.88], 300: [0.747, 1.22], 400: [0.657, 1.3],
  500: [0.522, 1.19], 600: [0.487, 1], 700: [0.415, 0.84], 800: [0.36, 0.71], 900: [0.313, 0.59],
};
const primaryStyle = document.head.appendChild(document.createElement("style"));

function applyPrimary(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) {
    primaryStyle.textContent = "";
    return;
  }
  const shade = ([l, c]) => `oklch(from ${color} ${l} calc(min(c, 0.17) * ${c}) h)`;
  const ramp = Object.entries(RAMP).map(([step, v]) => `--brand-${step}: ${shade(v)};`).join(" ");
  // The dark theme sets its two accent tints directly, outside the ramp.
  primaryStyle.textContent = `:root { ${ramp} }
    [data-theme="dark"] { --accent-subtle: ${shade([0.254, 0.3])}; --accent-muted: ${shade([0.321, 0.45])}; }`;
}

window.addEventListener("message", function (event) {
  if (event.data && event.data.type === "jlds-preview-theme") {
    applyTheme(event.data.dark);
    applyPrimary(event.data.primary);
  }
});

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
