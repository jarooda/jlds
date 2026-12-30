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

---

## What you get

<dl class="home-facts">
  <div>
    <dt>Own your code</dt>
    <dd>Components are copied into your project as plain source files, with no runtime dependency and no version lock-in. Read it, edit it, ship it.</dd>
  </div>
  <div>
    <dt>React &amp; Vue</dt>
    <dd><code>jlds init</code> detects your framework, including Next.js and Nuxt, and sets up <code>jlds.json</code> to match.</dd>
  </div>
  <div>
    <dt>HTML too</dt>
    <dd>Skip the CLI: link <code>css/index.css</code> and <code>css/&lt;name&gt;.css</code> from jsDelivr and use the same classes directly. See <a href="/guide/vanilla-html">HTML</a>.</dd>
  </div>
  <div>
    <dt>No Tailwind required</dt>
    <dd>Every component ships self-contained <code>.jl-*</code> CSS classes built on CSS variable design tokens. Tailwind is optional.</dd>
  </div>
  <div>
    <dt>Responsive by default</dt>
    <dd>On small screens, columns collapse, buttons stretch full-width, and dialogs rise from the bottom as sheets. Same components, nothing extra to wire up. <a href="/guide/responsive">See how it adapts</a>.</dd>
  </div>
  <div>
    <dt>Dark theme built in</dt>
    <dd>Light by default, with a full dark theme one attribute away. Set <code>data-theme="dark"</code> and every component follows. Read the <a href="/guide/theming">theming guide</a>.</dd>
  </div>
</dl>

## Using an AI agent?

Start with [llms.txt](https://jlds.jaluwibowo.id/llms.txt). It has the install steps, the UI rules, and every component with a link to its docs. For all the docs in one file, use [llms-full.txt](https://jlds.jaluwibowo.id/llms-full.txt).

## All components

<ComponentIndex />
