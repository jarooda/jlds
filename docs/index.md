---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "JLDS"
  text: "Own your components."
  tagline: A light-first, deep-emerald design system (dark theme opt-in). Copy the components you need into your project and build a clean, coherent interface without starting from scratch.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/jarooda/jlds

features:
  - title: Own your code
    details: Components are copied into your project as plain source files — no npm package, no version lock-in. Read it, edit it, ship it.
  - title: React & Vue
    details: jlds init auto-detects your framework (including Next.js and Nuxt) and scaffolds the jlds config in package.json accordingly.
  - title: No Tailwind required
    details: Every component ships self-contained .jl-* CSS classes built on CSS variable design tokens — Tailwind is optional.
  - title: HTML too
    details: Skip the CLI entirely — link css/index.css and css/<name>.css from jsDelivr and use the same classes directly.
  - title: Responsive by default
    details: Resize the window and watch it adapt — columns collapse, buttons stretch full-width, and dialogs rise from the bottom as sheets on small screens. Same components, nothing extra to wire up.
    link: /guide/responsive
    linkText: See how it adapts
  - title: Dark theme built in
    details: A calm, off-white canvas to start, with a full dark theme one attribute away. Flip data-theme="dark" and every component follows along — no extra setup, no flash of the wrong colors.
    link: /guide/theming
    linkText: Theming guide
---

## Using an AI agent?

Start with [llms.txt](https://jlds.jaluwibowo.id/llms.txt). It has the install steps, the UI rules, and every component with a link to its docs. For all the docs in one file, use [llms-full.txt](https://jlds.jaluwibowo.id/llms-full.txt).

## All components

<ComponentIndex />
