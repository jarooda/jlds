# Empty, loading & error states

The states most interfaces forget. This screen lays the async lifecycle side by side: a
[skeleton](/components/skeleton) placeholder while content loads, a
[spinner](/components/spinner) and [progress](/components/progress) bars for work in flight, and an
[empty state](/components/empty-state) for each reason a view can be blank: first use, no results,
no access, and failed to load. A [banner](/components/banner) covers a standing problem, and a
[toast](/components/toast) offers undo (press the button to see it).

<Preview src="/examples/preview/empty-states.html" />

[Preview full screen](/examples/preview/empty-states.html){target="_blank" rel="noopener"}

## Use it

Download the page. Its stylesheets and scripts already point at the CDN, so it opens as is:

```bash
curl -O https://jlds.jaluwibowo.id/examples/download/empty-states.html
```

Or paste the markup into your own page and link the bundle. See [HTML](/guide/vanilla-html) for the
full workflow.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/all.css">
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/all.js" defer></script>
```

## Components used

[Skeleton](/components/skeleton) ·
[Empty State](/components/empty-state) ·
[Spinner](/components/spinner) ·
[Progress](/components/progress) ·
[Banner](/components/banner) ·
[Toast](/components/toast) ·
[Card](/components/card) ·
[Button](/components/button)
