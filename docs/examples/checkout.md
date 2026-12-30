# Checkout

A multi-step purchase flow. A [stepper](/components/stepper) tracks progress from cart to
confirmation, a two-column layout pairs the form with a sticky order summary, and the form
itself uses [fields](/components/field), a [select](/components/select), a
[radio group](/components/radio-group), and a [date picker](/components/date-picker). The pay button states the exact amount.

<Preview src="/examples/preview/checkout.html" />

[Preview full screen](/examples/preview/checkout.html){target="_blank" rel="noopener"}

## Use it

Download the page. Its stylesheets and scripts already point at the CDN, so it opens as is:

```bash
curl -O https://jlds.jaluwibowo.id/examples/download/checkout.html
```

Or paste the markup into your own page and link the bundle. See [HTML](/guide/vanilla-html) for the
full workflow.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/all.css">
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/all.js" defer></script>
```

## Components used

[Stepper](/components/stepper) ·
[Card](/components/card) ·
[Item](/components/item) ·
[Description List](/components/description-list) ·
[Field](/components/field) ·
[Input](/components/input) ·
[Select](/components/select) ·
[Radio Group](/components/radio-group) ·
[Date Picker](/components/date-picker) ·
[Divider](/components/divider) ·
[Button](/components/button)
