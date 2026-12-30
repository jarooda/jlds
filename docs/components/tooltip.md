# Tooltip

A small hover/focus hint that wraps a single trigger element. Four sides and an open delay. Keep
the content to a short phrase — for richer, interactive content use [Popover](/components/popover).

```bash
npx @jarooda/jlds add tooltip
```

The bubble is rendered into `<body>` and anchored to the trigger by
[Anchored Popup](/components/anchored-popup), so it escapes any ancestor that would clip it, and
flips to the opposite side when there isn't room. That primitive installs automatically as a
registry dependency.

## Usage

<Preview src="/preview/tooltip/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/tooltip.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/button.css">
<!-- behavior layer: show on hover/focus -->
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/core.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/tooltip.js" defer></script>

<span class="jl-tooltip">
  <button class="jl-btn jl-btn--secondary jl-btn--md">Hover me</button>
  <span class="jl-tooltip__pop" role="tooltip" data-side="top">
    Saves automatically
    <span class="jl-tooltip__arrow"></span>
  </span>
</span>
```

```vue [Vue]
<script setup lang="ts">
import { Tooltip } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
</script>

<template>
  <Tooltip content="Saves automatically">
    <Button variant="secondary">Hover me</Button>
  </Tooltip>
</template>
```

```tsx [React]
import { Tooltip } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

<Tooltip content="Saves automatically">
  <Button variant="secondary">Hover me</Button>
</Tooltip>
```

:::

## When to use it

Use a tooltip to name an icon-only button, or to add a short hint to a control that already does
something. Tooltips are hidden on touch devices, so never put anything there that someone needs to
finish a task. To explain a label or term, open a [Popover](/components/popover) from an info
[Icon Button](/components/icon-button) instead: it works on tap too. See the
[UI rules](/guide/ui-rules#descriptions-and-help-text).

## Sides

`top` (default) · `bottom` · `left` · `right`

<Preview src="/preview/tooltip/sides.html" />

::: code-group

```html [HTML]
<span class="jl-tooltip">
  <button class="jl-btn jl-btn--secondary">Right</button>
  <span class="jl-tooltip__pop" role="tooltip" data-side="right">On the right<span class="jl-tooltip__arrow"></span></span>
</span>
```

```vue [Vue]
<template>
  <Tooltip content="On top" side="top"><Button>Top</Button></Tooltip>
  <Tooltip content="On the right" side="right"><Button>Right</Button></Tooltip>
  <Tooltip content="On bottom" side="bottom"><Button>Bottom</Button></Tooltip>
  <Tooltip content="On the left" side="left"><Button>Left</Button></Tooltip>
</template>
```

```tsx [React]
<Tooltip content="On top" side="top"><Button>Top</Button></Tooltip>
<Tooltip content="On the right" side="right"><Button>Right</Button></Tooltip>
<Tooltip content="On bottom" side="bottom"><Button>Bottom</Button></Tooltip>
<Tooltip content="On the left" side="left"><Button>Left</Button></Tooltip>
```

:::

## Keyboard

| Key | Action |
|---|---|
| <kbd>Tab</kbd> | Focusing the trigger shows the tooltip; leaving it hides the tooltip |

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `React.ReactNode` | — | Tooltip text / content (Vue: prop or `content` slot) |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Placement relative to the trigger |
| `delay` | `number` | `120` | Open delay in ms |
| `open` | `boolean` | — | Controlled open state (Vue: `v-model:open`); omit for hover/focus |
| `onOpenChange` | `(open: boolean) => void` | — | Fires when the tip wants to open/close (Vue: `update:open`) |
| `disabled` | `boolean` | `false` | Render the trigger with no tooltip |

In Vue, the trigger goes in the default slot; the tip content in the `content` slot (or the
`content` prop). Drive it as a controlled overlay with `v-model:open`, or set `disabled` to render
the trigger without any tooltip.

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-tooltip` | Wrapper around the trigger — always required |
| `.jl-tooltip__pop` + `data-side="…"` | The hint bubble and its placement |
| `.jl-tooltip__arrow` | The little pointer |

The behavior layer toggles `data-show` on hover/focus; positioning is pure CSS from `data-side`.
Set `data-delay` on `.jl-tooltip` to change the open delay.
