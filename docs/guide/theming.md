# Theming

JLDS uses CSS variables for design tokens. `jlds init` injects a full token set — plus a small
set of base resets — into your global CSS file. Every `.jl-*` component class is built
entirely on these tokens, so re-theming means overriding variables, never editing component
files.

The full token set lives in [`registry/css/index.css`](https://github.com/jarooda/jlds/blob/main/registry/css/index.css)
and is also what's served to HTML users — see [HTML](/guide/vanilla-html).

## Light & dark themes

JLDS is **light-first**: the light theme is the `:root` default — a low-glare off-white canvas
(`--bg-app`) with white cards and a deep-emerald accent. A full **dark theme** is defined in a
`[data-theme="dark"]` block and is **opt-in**: set the attribute on `<html>` (or any wrapper
element) to switch.

```js
// Switch to dark
document.documentElement.setAttribute("data-theme", "dark")
// Back to light
document.documentElement.removeAttribute("data-theme")
```

Theming is a deterministic attribute toggle — JLDS does **not** auto-follow the OS
`prefers-color-scheme`. Both themes remap the same semantic aliases, and the accent inverts its
hover direction per theme (it **deepens** on light, **lightens** on dark) entirely from tokens,
so component CSS never encodes a theme.

## Token categories

| Category | Examples | Purpose |
|---|---|---|
| Neutral ramp | `--neutral-0` … `--neutral-950` | Cool, slightly green-tinted grayscale used for surfaces, text, and borders |
| Brand | `--brand-50` … `--brand-900` | Deep emerald accent ramp: fills, hover and pressed states, tints, and focus rings |
| Semantic hues | `--green-400/700`, `--amber-400/700`, `--red-400/700`, `--sky-400/700` | Raw hues backing success/warning/danger/info |
| Surfaces | `--bg-app`, `--surface-card`, `--surface-raised`, `--surface-sunken`, `--surface-muted` | Background layers — app canvas, cards, and raised/sunken/muted variants |
| Borders | `--border-subtle`, `--border-default`, `--border-strong`, `--border-focus` | Border colors and focus ring source |
| Text | `--text-primary`, `--text-secondary`, `--text-tertiary`, `--text-disabled`, `--text-brand`, `--text-on-brand` | Foreground text colors |
| Accent | `--accent`, `--accent-hover`, `--accent-active`, `--accent-subtle`, `--accent-muted`, `--accent-ring` | Interactive accent states, aliased to the brand ramp |
| Semantic states | `--success`, `--warning`, `--danger`, `--info` (+ `-subtle` / `-text` / `-solid` variants) | Status colors for alerts, badges, validation. `-solid` is the fill behind white text, as in the Danger button |
| Typography | `--font-sans`, `--font-mono`, `--text-xs` … `--text-xl`, `--weight-*`, `--leading-*`, `--tracking-*` | Geist-based type scale (14px base) |
| Spacing | `--space-1` … `--space-8`, `--gap-inline`, `--pad-control`, `--pad-card` | 4px-grid spacing scale |
| Radius | `--radius-sm` … `--radius-2xl`, `--radius-pill`, `--radius-control`, `--radius-card`, `--radius-input`, `--radius-badge` | Corner radii, with semantic aliases per component type |
| Shadows | `--shadow-xs/sm/md/lg`, `--shadow-inset`, `--ring-focus`, `--ring-danger` | Elevation and focus/error rings |
| Motion | `--duration-fast/base`, `--ease-standard/emphasized`, `--transition-control/surface` | Timing and easing for micro-interactions |

## Re-theming

Override any token in your own CSS, **after** the block injected by `jlds init`, to re-theme
without touching component files:

```css
:root {
  /* Swap the whole emerald ramp for violet */
  --brand-50:  #f5f3ff;
  --brand-100: #ede9fe;
  --brand-200: #ddd6fe;
  --brand-300: #c4b5fd;
  --brand-400: #a78bfa;
  --brand-500: #7c3aed;
  --brand-600: #6d28d9;
  --brand-700: #5b21b6;
  --brand-800: #4c1d95;
  --brand-900: #2e1065;

  --radius-control: var(--radius-md); /* squarer buttons */
}

/* The dark theme sets its two accent tints directly */
[data-theme="dark"] {
  --accent-subtle: #1e1533;
  --accent-muted:  #2e1f4f;
}
```

Replace the full ramp, not just one or two steps. Hover uses `--brand-700`, pressed uses
`--brand-800`, and light tints use `--brand-50` and `--brand-100`, so any step you leave out stays
emerald.

Because components only ever reference semantic aliases (`--accent`, `--surface-card`,
`--radius-control`, …) rather than raw values, most re-themes only need to touch the
**Neutral ramp**, **Brand**, and **Radius** sections.

## Tailwind

Tailwind is **optional**. `jlds init` detects an existing Tailwind v3 or v4 setup (and labels
the version), but doesn't require it — `.jl-*` classes work standalone. If your project does
use Tailwind, the injected `:root` variables sit alongside it without conflict; there's
currently no automatic mapping into a Tailwind theme/config, so use the CSS variables
directly — e.g. `color: var(--text-primary)` inline, or Tailwind's arbitrary-value syntax
`bg-[var(--surface-card)]`.
