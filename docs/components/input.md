# Input

A single-line text field wrapped in a bordered container that supports an optional leading
icon, a trailing node, and an invalid state. The wrapper handles focus, hover, and disabled
styling so the inner `<input>` stays clean.

```bash
npx @jarooda/jlds add input
```

## Usage

<Preview src="/preview/input/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/input.css">

<div class="jl-input-wrap jl-input-wrap--md">
  <input class="jl-input" type="text" placeholder="you@example.com" />
</div>
```

```vue [Vue]
<script setup lang="ts">
import { ref } from "vue"
import { Input } from "@/components/ui/input"

const email = ref("")
</script>

<template>
  <Input v-model="email" placeholder="you@example.com" />
</template>
```

```tsx [React]
import { Input } from "@/components/ui/input"

<Input placeholder="you@example.com" />
```

:::

## Sizes

`sm` (32px) · `md` (38px, default) · `lg` (44px)

<Preview src="/preview/input/sizes.html" />

::: code-group

```html [HTML]
<div class="jl-input-wrap jl-input-wrap--sm"><input class="jl-input" placeholder="Small" /></div>
<div class="jl-input-wrap jl-input-wrap--md"><input class="jl-input" placeholder="Medium" /></div>
<div class="jl-input-wrap jl-input-wrap--lg"><input class="jl-input" placeholder="Large" /></div>
```

```vue [Vue]
<template>
  <Input size="sm" placeholder="Small" />
  <Input size="md" placeholder="Medium" />
  <Input size="lg" placeholder="Large" />
</template>
```

```tsx [React]
<Input size="sm" placeholder="Small" />
<Input size="md" placeholder="Medium" />
<Input size="lg" placeholder="Large" />
```

:::

## Icon & trailing

Add a leading `icon` or a `trailing` node (icon, button, or hint). In HTML, wrap each in a
`jl-input-adorn` span on the correct side of the `<input>`.

<Preview src="/preview/input/adornments.html" />

::: code-group

```html [HTML]
<div class="jl-input-wrap jl-input-wrap--md">
  <span class="jl-input-adorn">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  </span>
  <input class="jl-input" placeholder="Search" />
</div>

<div class="jl-input-wrap jl-input-wrap--md">
  <input class="jl-input" placeholder="Amount" />
  <span class="jl-input-adorn">USD</span>
</div>
```

```vue [Vue]
<template>
  <Input placeholder="Search">
    <template #icon><SearchIcon /></template>
  </Input>
  <Input placeholder="Amount">
    <template #trailing>USD</template>
  </Input>
</template>
```

```tsx [React]
import { Search } from "lucide-react"

<Input icon={<Search />} placeholder="Search" />
<Input trailing="USD" placeholder="Amount" />
```

:::

## Invalid & disabled

Add `invalid` for error styling (red border + danger focus ring) or `disabled`.

<Preview src="/preview/input/states.html" />

::: code-group

```html [HTML]
<div class="jl-input-wrap jl-input-wrap--md" data-invalid="true">
  <input class="jl-input" value="not-an-email" aria-invalid="true" />
</div>
<div class="jl-input-wrap jl-input-wrap--md" data-disabled="true">
  <input class="jl-input" value="Disabled" disabled />
</div>
```

```vue [Vue]
<template>
  <Input invalid model-value="not-an-email" />
  <Input disabled model-value="Disabled" />
</template>
```

```tsx [React]
<Input invalid defaultValue="not-an-email" />
<Input disabled defaultValue="Disabled" />
```

:::

## Clearable & affixes

`clearable` shows a × that resets a controlled value; `prefix` / `suffix` add inline text addons
(URLs, units) — distinct from the `icon` / `trailing` node slots.

<Preview src="/preview/input/affixes.html" />

::: code-group

```html [HTML]
<div class="jl-input-wrap jl-input-wrap--md">
  <span class="jl-input-affix">jlds.dev/</span>
  <input class="jl-input" value="acme" />
</div>
<div class="jl-input-wrap jl-input-wrap--md">
  <input class="jl-input" value="40" />
  <span class="jl-input-affix">ms</span>
</div>
<!-- clearable: add a .jl-input-clear button (toggle it yourself in vanilla) -->
```

```vue [Vue]
<template>
  <Input v-model="q" clearable :icon="…" placeholder="Search projects" />
  <Input v-model="slug" prefix="jlds.dev/" />
  <Input v-model="ttl" suffix="ms" />
</template>
```

```tsx [React]
<Input clearable value={q} onChange={(e) => setQ(e.target.value)} icon={<SearchIcon />} placeholder="Search projects" />
<Input prefix="jlds.dev/" value={slug} onChange={…} />
<Input suffix="ms" value={ttl} onChange={…} />
```

:::

## Show password

`revealable` adds a button to a `type="password"` field that shows and hides what was typed. It hides
the password again when the form is submitted, so the browser doesn't remember it as plain text.

<Preview src="/preview/input/password.html" />

::: code-group

```html [HTML]
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/core.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/input.js" defer></script>

<div class="jl-field">
  <label class="jl-field__label" for="password">Password</label>
  <div class="jl-input-wrap jl-input-wrap--md">
    <input id="password" class="jl-input" type="password" autocomplete="current-password" spellcheck="false" autocapitalize="none" />
    <button type="button" class="jl-input-reveal" aria-label="Show password" aria-pressed="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /><path class="jl-input-reveal__slash" d="M4 4l16 16" /></svg>
    </button>
  </div>
</div>
```

```vue [Vue]
<template>
  <Field label="Password" html-for="password">
    <Input id="password" v-model="password" type="password" revealable autocomplete="current-password" />
  </Field>
</template>
```

```tsx [React]
<Field label="Password" htmlFor="password">
  <Input id="password" type="password" revealable autoComplete="current-password" />
</Field>
```

:::

Use `autocomplete="new-password"` on a sign-up form, so password managers offer a strong one. If your
app isn't in English, translate the button's name with `revealLabel` (HTML: `aria-label`). Keep the
name the same in both states: screen readers already say whether the button is pressed.

## Props

### React

`Input` extends `React.InputHTMLAttributes<HTMLInputElement>` (minus the native `size`), so
`type`, `placeholder`, `value`, `onChange`, etc. all pass through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Control height and font size |
| `icon` | `React.ReactNode` | — | Leading icon node |
| `trailing` | `React.ReactNode` | — | Trailing node (icon, button, hint) |
| `prefix` | `React.ReactNode` | — | Inline text/node before the field |
| `suffix` | `React.ReactNode` | — | Inline text/node after the field |
| `clearable` | `boolean` | `false` | Show a × to clear a non-empty controlled value |
| `onClear` | `(e) => void` | — | Clear handler (defaults to emitting an empty-value change) |
| `revealable` | `boolean` | `false` | Show a show/hide button on a `type="password"` field |
| `revealLabel` | `string` | `"Show password"` | Name of that button for screen readers |
| `invalid` | `boolean` | `false` | Show error styling |

### Vue

`Input` supports `v-model`; other attributes (`type`, `placeholder`, …) fall through to the
inner `<input>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Control height and font size |
| `prefix` | `string` | — | Inline text before the field (or `prefix` slot) |
| `suffix` | `string` | — | Inline text after the field (or `suffix` slot) |
| `clearable` | `boolean` | `false` | Show a × to clear; emits `clear` and sets value to `""` |
| `revealable` | `boolean` | `false` | Show a show/hide button on a `type="password"` field |
| `revealLabel` | `string` | `"Show password"` | Name of that button for screen readers |
| `invalid` | `boolean` | `false` | Show error styling |
| `disabled` | `boolean` | `false` | Disable the field |
| `modelValue` | `string \| number` | — | Bound value (`v-model`) |

**Slots:** `icon` (leading), `trailing` (trailing), `prefix`, `suffix`.

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-input-wrap` | Bordered wrapper — handles focus/hover/disabled — always required |
| `.jl-input-wrap--sm` / `--md` / `--lg` | Size |
| `.jl-input` | The inner `<input>` element |
| `.jl-input-adorn` | Leading/trailing icon or text slot |
| `.jl-input-affix` | Inline prefix/suffix text addon |
| `.jl-input-clear` | Clear (×) button |
| `.jl-input-reveal` | Show/hide button for a password. Needs `input.js` |
| `.jl-input-reveal__slash` | The line through its icon, drawn while the password shows |
| `[data-invalid="true"]` | Error styling (on the wrapper) |
| `[data-disabled="true"]` | Disabled styling (on the wrapper) |
