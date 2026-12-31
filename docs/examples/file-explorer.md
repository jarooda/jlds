# File explorer

A two-pane editor layout. A [resizable](/components/resizable) split divides a
[tree view](/components/tree-view) file browser from a code pane — drag the handle (or focus it and
use arrow keys) to rebalance. Up top, a [breadcrumb](/components/breadcrumb) shows the path,
[toggle](/components/toggle) buttons flip editor options, and a [toolbar](/components/toolbar)
holds the actions. Right-click or long press a file for the same actions in a
[context menu](/components/context-menu). Deleting shows a [toast](/components/toast) with Undo.

<Preview src="/examples/preview/file-explorer.html" />

[Preview full screen](/examples/preview/file-explorer.html){target="_blank" rel="noopener"}

## Use it

Download the page. Its stylesheets and scripts already point at the CDN, so it opens as is:

```bash
curl -O https://jlds.jaluwibowo.id/examples/download/file-explorer.html
```

Or paste the markup into your own page and link the bundle. See [HTML](/guide/vanilla-html) for the
full workflow.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/all.css">
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/all.js" defer></script>
```

## Components used

[Resizable](/components/resizable) ·
[Tree View](/components/tree-view) ·
[Breadcrumb](/components/breadcrumb) ·
[Toggle](/components/toggle) ·
[Toolbar](/components/toolbar) ·
[Context Menu](/components/context-menu) ·
[Toast](/components/toast) ·
[Snippet](/components/snippet)
