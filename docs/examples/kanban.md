# Kanban board

A sprint board with three columns. Each task lives in a [swipe row](/components/swipe-row) — swipe
left on touch, or hover on desktop, to reveal archive/delete actions, each with an undo [toast](/components/toast). Columns scroll independently
via [scroll area](/components/scroll-area), and the Filters button opens a
[drawer](/components/drawer). Tasks carry [tags](/components/tag), [avatars](/components/avatar),
and a count [badge](/components/badge) per column.

<Preview src="/examples/preview/kanban.html" />

[Preview full screen](/examples/preview/kanban.html){target="_blank" rel="noopener"}

## Use it

Download the page. Its stylesheets and scripts already point at the CDN, so it opens as is:

```bash
curl -O https://jlds.jaluwibowo.id/examples/download/kanban.html
```

Or paste the markup into your own page and link the bundle. See [HTML](/guide/vanilla-html) for the
full workflow.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/all.css">
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/all.js" defer></script>
```

## Components used

[Swipe Row](/components/swipe-row) ·
[Scroll Area](/components/scroll-area) ·
[Drawer](/components/drawer) ·
[Toast](/components/toast) ·
[Popover](/components/popover) ·
[Icon Button](/components/icon-button) ·
[Tag](/components/tag) ·
[Avatar](/components/avatar) ·
[Badge](/components/badge) ·
[Select](/components/select) ·
[Button](/components/button)
