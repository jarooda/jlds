# Time Picker

A button that opens hour and minute wheels and shows the chosen time. It opens as a popover on
larger screens and as a bottom sheet on phones.

```bash
npx @jarooda/jlds add time-picker
```

[Anchored Popup](/components/anchored-popup) and [Wheel](/components/wheel) install automatically as
registry dependencies.

## Usage

<Preview src="/preview/time-picker/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/time-picker.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/wheel.css">
<!-- behavior layer: open/close, wheels -->
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/core.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/util.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/time-picker.js" defer></script>

<span class="jl-timepicker">
  <button type="button" class="jl-timepicker__trigger" aria-haspopup="dialog" aria-expanded="false">
    <span class="jl-timepicker__icon"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <span class="jl-timepicker__value" data-placeholder="true">Pick a time</span>
  </button>
</span>
```

```vue [Vue]
<script setup lang="ts">
import { ref } from "vue"
import { TimePicker } from "@/components/ui/time-picker"
const time = ref<string | null>(null)
</script>

<template>
  <TimePicker v-model="time" />
</template>
```

```tsx [React]
import { useState } from "react"
import { TimePicker } from "@/components/ui/time-picker"

const [time, setTime] = useState<string | null>(null)
<TimePicker value={time} onChange={setTime} />
```

:::

The value is always a 24-hour `"HH:MM"` string, such as `"14:30"`, the same as
`<input type="time">`. It has no date or time zone. Nothing is saved until **Done**; closing the
wheels keeps the old value.

## Limits and steps

Set the earliest and latest time with `min` and `max`, and the minutes to offer with `minuteStep`.
Times outside the limits are crossed out, and Done is disabled while one is chosen.

<Preview src="/preview/time-picker/limits.html" />

::: code-group

```html [HTML]
<span class="jl-timepicker" data-value="09:30" data-min="09:00" data-max="17:30" data-minute-step="15" data-hour12="false">
  <!-- trigger, as above, with the starting time as its text -->
</span>
```

```vue [Vue]
<TimePicker v-model="time" min="09:00" max="17:30" :minute-step="15" :hour12="false" />
```

```tsx [React]
<TimePicker value={time} onChange={setTime} min="09:00" max="17:30" minuteStep={15} hour12={false} />
```

:::

A range that crosses midnight, such as 22:00 to 06:00, isn't supported.

## Keyboard

| Key | Action |
|---|---|
| <kbd>Enter</kbd> <kbd>Space</kbd> | On the trigger, open the wheels and move to the hours |
| <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd> | Turn the focused wheel |
| <kbd>Tab</kbd> | Move between the wheels and Done |
| <kbd>Esc</kbd> | Close without saving and go back to the trigger |

## Props

### React

`TimePicker` extends `React.HTMLAttributes<HTMLSpanElement>` (minus `onChange` / `defaultValue`).

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string \| null` | — | Controlled time, 24-hour `"HH:MM"` |
| `defaultValue` | `string \| null` | `null` | Uncontrolled initial time |
| `onChange` | `(time: string) => void` | — | Fires on Done |
| `placeholder` | `string` | `"Pick a time"` | Empty-state text, and the popup's name for screen readers |
| `hour12` | `boolean` | reader's locale | AM/PM or 24-hour. Set it if you render on a server, whose locale can differ |
| `minuteStep` | `number` | `1` | Minutes between rows. Use one that divides 60 |
| `min` / `max` | `string` | — | Earliest and latest time, `"HH:MM"` |
| `labels` | `Partial<TimeLabels>` | English | Your own words: `hour`, `minute`, `half`, `am`, `pm`, `done`, and `unavailable`, which takes the place of `done` outside `min` and `max` |
| `disabled` | `boolean` | `false` | Disable the trigger |
| `size` | `"sm" \| "md"` | `"md"` | Trigger density |
| `align` | `"start" \| "end"` | `"start"` | Popover edge alignment |

### Vue

Same options. `value`/`onChange` become **`v-model`** (with a `@change` emit).

### HTML

Set `data-value`, `data-min`, `data-max`, `data-minute-step`, `data-hour12`, `data-align` and
`data-labels` (the words above, as JSON) on `.jl-timepicker`. Done updates `data-value` and sends `jl-timepicker:change` with
`event.detail.value`.

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-timepicker` + `--sm` | Trigger wrapper and compact size |
| `.jl-timepicker__trigger` + `[aria-expanded]` | The button and open state |
| `.jl-timepicker__icon` / `__value[data-placeholder]` | Leading icon and value text |
| `.jl-timepicker__pop[data-align]` | The popover (built by JS) |
| `.jl-wheels` | The [wheels](/components/wheel) inside it |
