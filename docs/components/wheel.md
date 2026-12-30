# Wheel

One column that scrolls and snaps, like the iPhone pickers. The row in the middle is the value. It
is the building block of [Time Picker](/components/time-picker) and of
[Date Picker](/components/date-picker) on phones, which install it for you.

```bash
npx @jarooda/jlds add wheel
```

## Usage

Put one or more wheels in `.jl-wheels__cols`, which draws the band behind the middle row.

<Preview src="/preview/wheel/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/wheel.css">
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/core.js"></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/util.js"></script>

<div class="jl-wheels"><div class="jl-wheels__cols" id="cols"></div></div>
<script>
  const sizes = ["Small", "Medium", "Large"].map((text) => ({ text }))
  const wheel = JLDS.util.wheel("Size", (index) => console.log(index))
  document.getElementById("cols").append(wheel.el)
  wheel.show(sizes, 1) // after it is on the page
</script>
```

```vue [Vue]
<script setup lang="ts">
import { ref } from "vue"
import { Wheel } from "@/components/ui/wheel"
const index = ref(1)
const sizes = [{ text: "Small" }, { text: "Medium" }, { text: "Large" }]
</script>

<template>
  <div class="jl-wheels">
    <div class="jl-wheels__cols"><Wheel v-model:index="index" label="Size" :items="sizes" /></div>
  </div>
</template>
```

```tsx [React]
import { useState } from "react"
import { Wheel } from "@/components/ui/wheel"

const sizes = [{ text: "Small" }, { text: "Medium" }, { text: "Large" }]
const [index, setIndex] = useState(1)

<div className="jl-wheels">
  <div className="jl-wheels__cols"><Wheel label="Size" items={sizes} index={index} onIndex={setIndex} /></div>
</div>
```

:::

Rows tilt as they roll away from the middle. Browsers without scroll-driven animations, and people
who prefer reduced motion, get the same wheel flat. For a short list, a
[Select](/components/select) is usually quicker to use.

## Keyboard

| Key | Action |
|---|---|
| <kbd>↑</kbd> <kbd>↓</kbd> | Previous or next row |
| <kbd>Home</kbd> <kbd>End</kbd> | First or last row |

## Props

| Prop | Type | Description |
|---|---|---|
| `label` | `string` | Name for screen readers |
| `items` | `{ text: string \| number; disabled?: boolean }[]` | The rows. A disabled one is crossed out but can still be reached, so check it before you save |
| `index` | `number` | The chosen row. In Vue, `v-model:index` |
| `onIndex` | `(index: number) => void` | Runs as the wheel turns. React only |

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-wheels` | Wrapper that sets the font |
| `.jl-wheels__cols` | Row of wheels and the band behind the middle row |
| `.jl-wheels__col` | One wheel |
| `.jl-wheels__opt[aria-selected]` / `[aria-disabled]` | A row and its states |
| `.jl-wheels__title` / `__ends` / `__end` / `__done` | Heading, Start and End buttons, and Done button used by the pickers |
