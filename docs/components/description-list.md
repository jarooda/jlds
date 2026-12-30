# Description List

Label and value pairs, such as project facts, account details, or an order summary. It renders a real
`<dl>`, so screen readers connect each label with its value. For rows with media or a control, use
[Item](/components/item). For one big number, use [Stat](/components/stat).

```bash
npx @jarooda/jlds add description-list
```

## Usage

Labels share one column, so the values line up. A value you leave empty shows a dash.

<Preview src="/preview/description-list/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/description-list.css">

<dl class="jl-dl">
  <div class="jl-dl__row">
    <dt class="jl-dl__label">Framework</dt>
    <dd class="jl-dl__value">VitePress</dd>
  </div>
  <div class="jl-dl__row">
    <dt class="jl-dl__label">Build command</dt>
    <dd class="jl-dl__value"><code>pnpm build</code></dd>
  </div>
  <div class="jl-dl__row">
    <dt class="jl-dl__label">Custom domain</dt>
    <dd class="jl-dl__value"></dd>
  </div>
</dl>
```

```vue [Vue]
<script setup lang="ts">
import { DescriptionList, DescriptionListItem } from "@/components/ui/description-list"
</script>

<template>
  <DescriptionList>
    <DescriptionListItem label="Framework">VitePress</DescriptionListItem>
    <DescriptionListItem label="Build command"><code>pnpm build</code></DescriptionListItem>
    <DescriptionListItem label="Custom domain">{{ project.domain }}</DescriptionListItem>
  </DescriptionList>
</template>
```

```tsx [React]
import { DescriptionList } from "@/components/ui/description-list"

<DescriptionList>
  <DescriptionList.Item label="Framework">VitePress</DescriptionList.Item>
  <DescriptionList.Item label="Build command"><code>pnpm build</code></DescriptionList.Item>
  <DescriptionList.Item label="Custom domain">{project.domain}</DescriptionList.Item>
</DescriptionList>
```

:::

## Split

Use `layout="split"` for amounts. Values move to the end of the row, with digits of equal width so
they are easy to compare.

<Preview src="/preview/description-list/split.html" />

::: code-group

```html [HTML]
<dl class="jl-dl jl-dl--split">
  <div class="jl-dl__row">
    <dt class="jl-dl__label">Subtotal</dt>
    <dd class="jl-dl__value">$204.00</dd>
  </div>
  <div class="jl-dl__row">
    <dt class="jl-dl__label">Discount</dt>
    <dd class="jl-dl__value">−$20.40</dd>
  </div>
  <div class="jl-dl__row">
    <dt class="jl-dl__label">Shipping</dt>
    <dd class="jl-dl__value">Free</dd>
  </div>
</dl>
```

```vue [Vue]
<template>
  <DescriptionList layout="split">
    <DescriptionListItem label="Subtotal">$204.00</DescriptionListItem>
    <DescriptionListItem label="Discount">−$20.40</DescriptionListItem>
    <DescriptionListItem label="Shipping">Free</DescriptionListItem>
  </DescriptionList>
</template>
```

```tsx [React]
<DescriptionList layout="split">
  <DescriptionList.Item label="Subtotal">$204.00</DescriptionList.Item>
  <DescriptionList.Item label="Discount">−$20.40</DescriptionList.Item>
  <DescriptionList.Item label="Shipping">Free</DescriptionList.Item>
</DescriptionList>
```

:::

## Props

`DescriptionList` accepts all standard `<dl>` attributes.

| Prop | Type | Default | Description |
|---|---|---|---|
| `layout` | `"columns" \| "split"` | `"columns"` | Values beside the labels, or at the end of the row |

`DescriptionList.Item` (React) / `DescriptionListItem` (Vue):

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `React.ReactNode` | — | The label. In Vue, a `string` prop or the `label` slot |
| `children` | `React.ReactNode` | — | The value. In Vue, the default slot. Shows a dash when empty |

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-dl` | The `<dl>` |
| `.jl-dl--split` | Values at the end of the row |
| `.jl-dl__row` | A `<div>` around one pair |
| `.jl-dl__label` | The `<dt>` |
| `.jl-dl__value` | The `<dd>`. Leave it completely empty to show a dash |
