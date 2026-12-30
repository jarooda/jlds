# Dashboard

An analytics overview screen: a responsive [app shell](/components/app-shell) with a collapsible
[sidebar](/components/sidebar), a header with search and a user menu, a row of
[stat](/components/stat) KPIs, two [charts](/components/chart), and a
[table](/components/table) of recent activity. Use the viewport
switcher (bottom right) to see the sidebar at **Desktop** width and the drawer on **Mobile**.

<Preview src="/examples/preview/dashboard.html" />

[Preview full screen](/examples/preview/dashboard.html){target="_blank" rel="noopener"}

## Use it

Download the page. Its stylesheets and scripts already point at the CDN, so it opens as is:

```bash
curl -O https://jlds.jaluwibowo.id/examples/download/dashboard.html
```

Or paste the markup into your own page and link the bundle. See [HTML](/guide/vanilla-html) for the
full workflow.

```html
<!-- Design tokens and every component -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/all.css">
<!-- Behavior: responsive drawer, charts, menus -->
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/all.js" defer></script>
```

## Components used

[App Shell](/components/app-shell) ·
[Sidebar](/components/sidebar) ·
[Input](/components/input) ·
[Icon Button](/components/icon-button) ·
[Tooltip](/components/tooltip) ·
[Avatar](/components/avatar) ·
[Dropdown Menu](/components/dropdown-menu) ·
[Stat](/components/stat) ·
[Card](/components/card) ·
[Item](/components/item) ·
[Chart](/components/chart) ·
[Table](/components/table) ·
[Badge](/components/badge) ·
[Button](/components/button)
