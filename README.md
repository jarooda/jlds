![npm](https://img.shields.io/npm/v/@jarooda/jlds.svg)
![npm](https://img.shields.io/npm/dt/@jarooda/jlds.svg)
![License](https://img.shields.io/npm/l/@jarooda/jlds.svg)

# JLDS

JLDS is a design system and component CLI. Instead of installing components as a package dependency, `jlds` downloads component source code directly into your project — you own it, read it, and customize it freely.

The look is **light-first** — a low-glare off-white canvas with a deep-emerald accent. Clean layouts, clear hierarchy, soft 12–16px corners, roomy spacing, subtle depth (hairline borders over heavy shadows), and small, restrained interactions. A full **dark theme ships alongside**, opt-in via `<html data-theme="dark">`.

**Components:** 60, listed in the [component docs](https://jlds.jaluwibowo.id/components/)<br>
**Supported frameworks:** React (incl. Next.js), Vue (incl. Nuxt), or [plain HTML](#using-jlds-without-a-framework-vanilla-html)<br>
**Styling:** Self-contained CSS (`.jl-btn`-style classes) + CSS variable design tokens — Tailwind is **not required**<br>
**Docs:** [jlds.jaluwibowo.id](https://jlds.jaluwibowo.id) — source in [`/docs`](docs/) (VitePress); run `pnpm --dir docs install`, then `pnpm --dir docs run docs:dev` for a local preview.

---

## Install

No Rust, no global install — run it on the fly with `npx`:

```bash
npx @jarooda/jlds init
npx @jarooda/jlds add button
```

Or install globally (`npm i -g @jarooda/jlds`, then use the `jlds` command), or from source for Rust users (`cargo install --git https://github.com/jarooda/jlds.git jlds`). The npm package is a thin launcher around the native Rust binary — same CLI either way. See [Getting Started](docs/guide/getting-started.md).

> Building the CLI from source for development? See [Contributing / CLI development](#getting-started-cli-development) below.

## How it works

```
jlds add button
```

This fetches `button.tsx` (or `Button.vue`), `index.ts` and `button.css` from the registry, writes them into your project under the path configured in `jlds.json`, and registers the stylesheet in your global CSS. The code is yours — no runtime dependency on JLDS, no Tailwind required.

---

## Project structure

```
jlds/
├── cli/          # Rust CLI — the jlds binary
├── npm/jlds/     # @jarooda/jlds npm package — thin launcher that downloads the binary
├── registry/     # Component source of truth (served via jsDelivr)
│   ├── registry.json
│   ├── css/              # single source of truth for component CSS
│   │   ├── index.css     # design tokens + base resets (also used by `jlds init`)
│   │   ├── breakpoints.css  # responsive tokens
│   │   ├── button.css    # .jl-btn class system
│   │   └── all.css       # generated bundle
│   ├── js/               # behavior layer for plain HTML (all.js is generated)
│   ├── examples/         # full-page HTML examples
│   ├── scripts/          # generators for all.css and all.js
│   └── components/
│       └── button/
│           ├── meta.json
│           ├── react/
│           │   ├── button.tsx
│           │   └── index.ts
│           └── vue/
│               ├── Button.vue
│               └── index.ts
├── demo/
│   ├── react/    # Vite + React
│   ├── next/     # Next.js
│   ├── vue/      # Vite + Vue
│   ├── nuxt/     # Nuxt 4
│   └── js/       # regression checks for the plain JS behaviors
├── docs/         # VitePress documentation site
└── README.md
```

---

## Getting started (CLI development)

### Prerequisites
- [Rust](https://rustup.rs/) (1.80+)
- Node.js + a package manager (npm, pnpm, yarn, or bun) — for demo projects

### Build and install the CLI

```bash
cd cli
cargo build              # debug build
cargo install --path .   # install jlds globally
```

### Verify

```bash
jlds --help
```

> Whenever you change the CLI source, re-run `cargo install --path .` to update the globally installed `jlds` binary — otherwise your shell keeps using the old build.

---

## Git hooks (one-time setup)

The repo ships a tracked pre-commit hook in [`.githooks/`](.githooks/) that regenerates derived,
committed artifacts (the [`registry/css/all.css`](registry/css/all.css) and
[`registry/js/all.js`](registry/js/all.js) bundles) and stages them, so they never drift from their sources. Enable it once per clone:

```bash
git config core.hooksPath .githooks
```

The hook only touches committed artifacts — generated-but-gitignored output (docs `public/css`,
`public/js`, VitePress `dist`) is rebuilt by the docs scripts and never committed, so it's deliberately left
out.

---

## Pointing at a local registry

The registry is just a folder of static files (`registry/`). For local development, point `jlds.json` directly at that folder on disk — no server required:

```json
{
  "registry": "../../registry"
}
```

The path is resolved relative to the directory `jlds` is run from (e.g. `demo/vue/` or `demo/react/`; every demo is already set up this way). Any path starting with `/`, `./`, `../`, or `file://` is treated as local.

To use a different registry for a single run, pass `--registry <url or path>` to `jlds add` or `jlds update`; `jlds.json` is left alone.

By default, `jlds init` points at the registry on jsDelivr, pinned to the release tag of the CLI that ran it:

```json
{
  "registry": "https://cdn.jsdelivr.net/gh/jarooda/jlds@v<version>/registry"
}
```

The pin never moves on its own. `add` and `update` warn when it's behind; edit `registry` in `jlds.json` to move to a newer release. See [`jlds update`](docs/cli/update.md).

---

## Releasing

Push a version tag:

```bash
git tag v<version>
git push origin v<version>
```

The [`release` workflow](.github/workflows/release.yml) builds the binaries, attaches them to the GitHub Release and publishes `@jarooda/jlds` to npm, taking the version from the tag. jsDelivr serves the registry from that same tag, so there is no separate registry deploy. The docs site redeploys after a successful release, or when `docs/` changes on `main`.

---

## Setting up a project

```bash
cd demo/react          # or demo/next, demo/vue, demo/nuxt
jlds init
```

`jlds init` auto-detects everything from `package.json`:
- **Framework** — React (or Next.js) / Vue (or Nuxt). Errors if neither or both are found — pass `--framework react|vue` to settle it.
- **TypeScript** — from `package.json` or presence of `tsconfig.json` (`--typescript` / `--javascript` to override)
- **Tailwind** — detected and version-labeled if present, but not required

You'll only be prompted for:
- Global CSS file path (where design tokens get injected)
- Components install path (default `src/components/ui`, `app/components/ui` on Nuxt 4)
- Utils install path (default `src/lib/utils`, `app/lib/utils` on Nuxt 4)

Defaults follow the project layout: Nuxt 4 keeps everything under its `app/` source directory,
Nuxt 3 at the root, everything else under `src/`.

Every prompt has a flag (`--css`, `--components`, `--utils`), and `--yes` accepts the detected
defaults outright. Prompts are skipped automatically when there's no TTY, so `jlds init` works
unattended in CI, Docker builds, and agent shells:

```bash
jlds init --yes --framework vue --components app/components/ui --css app/assets/css/main.css
```

`jlds init` then injects the JLDS design tokens (colors, typography, spacing, radius, shadows, motion + Geist font) into your global CSS file. If the file already has content, the `@import` is hoisted to the top and the `:root` token block is appended — existing styles are preserved.

On Nuxt, also list that file in the `css` array of `nuxt.config` — `init` reminds you if it's missing.

For local development, pass `--registry ../../registry` to `init`, or edit `jlds.json` afterwards (see above).

---

## Adding a component

```bash
jlds add button
```

Files land in the path configured under `paths.components` in `jlds.json`.
For the React demo: `src/components/ui/button/`

```
button/
├── button.css   # .jl-btn class system — variants, sizes, states (from registry/css/button.css)
├── button.tsx   # self-contained component
└── index.ts     # re-exports Button, ButtonProps
```

For Vue, the same `button.css` lands alongside `Button.vue` and `index.ts`.

The component files don't import the stylesheet themselves. `jlds add` puts an `@import` for it in your global CSS file instead, so the same output works under Vite, Nuxt and both Next.js routers.

```tsx
import { Button } from "@/components/ui/button"

<Button variant="primary" size="md">Click me</Button>
```

Available `variant`s: `primary`, `secondary`, `ghost`, `subtle`, `danger`
Available `size`s: `sm`, `md`, `lg`

Add several at once with `jlds add button input dialog`. Components that build on others bring them along — `jlds add table` also installs `checkbox` (`registryDependencies` in `meta.json`). Any npm `dependencies` are installed with your detected package manager (pnpm/yarn/bun/npm, based on lockfile).

---

## Using JLDS without a framework (vanilla HTML)

No CLI, no build step — link the stylesheets straight from jsDelivr and use the `.jl-*` classes directly:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@main/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@main/registry/css/button.css">

<button class="jl-btn jl-btn--primary jl-btn--md">Click me</button>
```

`css/index.css` ships the design tokens, base resets, and Geist font import — always include it first. Each component then has its own `css/<name>.css` with just that component's classes.

Want everything in one link? Use the bundle, which `@import`s `index.css` plus every component:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@main/registry/css/all.css">
```

`css/all.css` is generated by `node registry/scripts/build-css-bundle.mjs` — re-run it whenever you add or remove a component stylesheet (the [pre-commit hook](#git-hooks-one-time-setup) does this for you).

Components that need behavior (Dialog, Tabs, Combobox, …) get it from an optional script, which wires up `.jl-*` markup on load:

```html
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@main/registry/js/all.js" defer></script>
```

For markup you inject later, call `JLDS.init(container)`. `js/all.js` is generated by `node registry/scripts/build-js-bundle.mjs`; re-run it after editing any file in `registry/js/`.

`@main` follows the latest commit. In production, replace it with a release tag (`@v<version>`). See the [HTML guide](docs/guide/vanilla-html.md).

`registry/css/<name>.css` is also the single source of truth for `jlds add` — the CLI fetches it directly and writes it as `<name>.css` alongside the component, so the React, Vue and vanilla CDN stylesheets are identical for a given release.

---

## Checking component behavior

Each `tests.html` runs a few regression checks on the components in `registry/` and lists the results. Install the React and Vue demos' dependencies first.

```bash
# Plain JS: open demo/js/tests.html in a browser
cd demo/react && pnpm vite -c tests/vite.config.js --open /tests.html
cd demo/vue && npx vite -c tests/vite.config.js --open /tests.html
```

---

## Syncing a component after registry changes

When you update a component in `registry/components/<name>/`, sync it to demo projects with:

```bash
jlds update button
```

This re-fetches from the registry and overwrites the local files, including any edits you made to them.

**Typical workflow when editing a component:**

```bash
# 1. Edit the component source in the registry
vim registry/components/button/react/button.tsx

# 2. Make sure jlds.json points at the local registry (see above)

# 3. Sync to demo
cd demo/react && jlds update button

# 4. Check the result
cat src/components/ui/button/button.tsx
```

---

## Available commands

| Command | Description |
|---|---|
| `jlds init` | Auto-detect framework/TS/Tailwind, create `jlds.json`, inject CSS design tokens |
| `jlds add <name...>` | Download one or more components, plus any components they depend on |
| `jlds update <name...>` | Re-fetch components from the registry (overwrites local) |
| `jlds list` | List all components available for your framework |

---

## Theming

JLDS uses CSS variables for design tokens, and is **light-first**. `jlds init` injects the full token set into your global CSS file — a light `:root` default plus an opt-in dark theme:

```css
:root {
  --accent: var(--brand-600);        /* deep emerald, #157053 on light */
  --accent-hover: var(--brand-700);  /* hover deepens on light */
  --bg-app: #f3f5f3;                 /* low-glare off-white canvas */
  --surface-card: #ffffff;
  --text-primary: #161b18;
  --radius-control: var(--radius-xl);
  --shadow-xs: 0 1px 2px hsl(220 24% 22% / 0.06);
  /* ... full ramp: neutrals, semantic colors, typography, spacing, motion */
}

/* Dark theme — opt-in by setting data-theme="dark" on <html> */
[data-theme="dark"] {
  --accent: var(--brand-500);
  --accent-hover: var(--brand-400);  /* on dark, hover lightens instead */
  --bg-app: var(--neutral-950);
  --surface-card: var(--neutral-900);
  --text-primary: #eaf1ed;
}
```

JLDS does **not** auto-follow the OS `prefers-color-scheme` — theming is a deterministic attribute toggle on `<html>` (or any wrapper):

```js
document.documentElement.setAttribute("data-theme", "dark"); // or remove it for light
```

Override any token in your own CSS (after the injected block) to re-theme without touching component files. Components reference only the semantic aliases (`--accent`, `--surface-card`, `--text-primary`, …) — never raw ramps — so re-accenting is a matter of repointing `--accent*`:

```css
:root {
  --brand-600: #6d28d9; /* swap emerald for purple (light accent) */
}
```

Components ship their own scoped CSS classes (`.jl-btn`, `.jl-btn--primary`, etc.) built entirely on these tokens — no Tailwind config or utility classes required.
