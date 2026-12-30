# Date Picker

A trigger button that opens a calendar in a popover and shows the chosen date, or a start and an end date. The underlying
`Calendar` is exported too, for inline month grids. Date math is native `Date` — no dependencies.
The HTML version (`date-picker.js`) builds the grid, handles month nav and selection, and closes on
outside-click or Escape.

```bash
npx @jarooda/jlds add date-picker
```

The calendar is rendered into `<body>` and anchored to the trigger by
[Anchored Popup](/components/anchored-popup), so it opens over the edge of a Card, a scrolling
table, or any other ancestor that would otherwise clip it. It installs automatically, as
does the [Wheel](/components/wheel) that phones show instead of the calendar.

## Usage

Click the trigger to open the calendar; pick a day to set the value.

<Preview src="/preview/date-picker/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/date-picker.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/wheel.css">
<!-- behavior layer: build grid, open/close, select -->
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/core.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/util.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/date-picker.js" defer></script>

<span class="jl-datepicker">
  <button type="button" class="jl-datepicker__trigger" aria-haspopup="dialog" aria-expanded="false">
    <span class="jl-datepicker__icon">
      <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2.2" stroke="currentColor" stroke-width="1.75"/><path d="M3 9.5h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>
    </span>
    <span class="jl-datepicker__value" data-placeholder="true">Pick a date</span>
  </button>
  <!-- the calendar popover is built by date-picker.js on first open -->
</span>
```

```vue [Vue]
<script setup lang="ts">
import { ref } from "vue"
import { DatePicker } from "@/components/ui/date-picker"
const date = ref<Date | null>(null)
</script>

<template>
  <DatePicker v-model="date" />
</template>
```

```tsx [React]
import { useState } from "react"
import { DatePicker } from "@/components/ui/date-picker"

const [date, setDate] = useState<Date | null>(null)
<DatePicker value={date} onChange={setDate} />
```

:::

## Inline calendar

Use `Calendar` on its own for an always-visible month grid. In HTML, give a `.jl-cal` element a
`data-value` (`YYYY-MM-DD`) and the behavior renders it.

<Preview src="/preview/date-picker/calendar.html" />

::: code-group

```html [HTML]
<div class="jl-cal" data-value="2026-06-15"></div>
<!-- add data-week-start="1" to start weeks on Monday -->
```

```vue [Vue]
<script setup lang="ts">
import { ref } from "vue"
import { Calendar } from "@/components/ui/date-picker"
const date = ref(new Date(2026, 5, 15))
</script>

<template>
  <Calendar v-model="date" />
</template>
```

```tsx [React]
import { useState } from "react"
import { Calendar } from "@/components/ui/date-picker"

const [date, setDate] = useState(new Date(2026, 5, 15))
<Calendar value={date} onChange={setDate} />
```

:::

## Date range

Add `range` to pick a start and an end day. It works on both `DatePicker` and `Calendar`.

<Preview src="/preview/date-picker/range.html" />

::: code-group

```html [HTML]
<!-- the value is start/end; both events send it as event.detail.value -->
<span class="jl-datepicker" data-range data-value="2026-06-10/2026-06-18"><!-- trigger, as above --></span>
<div class="jl-cal" data-range data-value="2026-06-10/2026-06-18"></div>
```

```vue [Vue]
<script setup lang="ts">
import { ref } from "vue"
import { DatePicker, type DateRange } from "@/components/ui/date-picker"
const dates = ref<DateRange | null>(null)
</script>

<template>
  <DatePicker range v-model="dates" />
</template>
```

```tsx [React]
import { useState } from "react"
import { DatePicker, type DateRange } from "@/components/ui/date-picker"

const [dates, setDates] = useState<DateRange | null>(null)
<DatePicker range value={dates} onChange={setDates} />
```

:::

- You get the value once, after the second day is picked. Closing the calendar before that keeps the
  old value.
- The days can be picked in either order, and picking the same day twice gives a one-day range.
- `min`, `max` and `disabledDate` limit which days can be picked. A range can still span a disabled
  day, so check for that yourself if it matters, for example with booked nights.

## On phones

At 600px and below, `DatePicker` opens a bottom sheet with day, month and year wheels instead of the
calendar. With `range`, Start and End buttons above the wheels choose which date you are setting.
Nothing is saved until **Done**; closing the sheet keeps the old value. Done is disabled while the
date is outside `min` / `max` or matches `disabledDate`. You don't have to add anything for this.

An inline `Calendar` keeps its month grid at every size.

## Translate

Dates follow the reader's locale. For the other words, pass `labels`; any you leave out stay in
English. In HTML, put the same object in `data-labels` as JSON.

::: code-group

```html [HTML]
<div class="jl-datepicker" data-labels='{"done": "Selesai", "start": "Mulai", "end": "Akhir"}'>…</div>
```

```tsx [React]
<DatePicker labels={{ done: "Selesai", start: "Mulai", end: "Akhir" }} />
```

```vue [Vue]
<DatePicker v-model="date" :labels="{ done: 'Selesai', start: 'Mulai', end: 'Akhir' }" />
```

:::

The words are `months` (12), `weekdays` (7, from Sunday), `previousMonth`, `nextMonth`,
`dateToChange`, `start`, `end`, `day`, `month`, `year`, `done`, and `unavailable`, which takes the
place of `done` when the date can't be picked.

## Keyboard

| Key | Action |
|---|---|
| <kbd>Enter</kbd> <kbd>Space</kbd> | On the trigger, open the calendar and move to the chosen day, or today. On a day, select it |
| <kbd>Tab</kbd> | Move between the month buttons and the days, or between the wheels |
| <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> | On a day, move by a day or a week. Disabled days are skipped |
| <kbd>Home</kbd> <kbd>End</kbd> | On a day, go to the start or end of the week |
| <kbd>Page Up</kbd> <kbd>Page Down</kbd> | On a day, go to the previous or next month |
| <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd> | On a wheel, turn it |
| <kbd>Esc</kbd> | Close the calendar and go back to the trigger |

## Props

### React

`DatePicker` extends `React.HTMLAttributes<HTMLSpanElement>` (minus `onChange` / `defaultValue`).

| Prop | Type | Default | Description |
|---|---|---|---|
| `range` | `boolean` | `false` | Pick a start and an end day. The value becomes `{ start, end }` |
| `value` | `Date \| string \| number` | — | Controlled selected date |
| `defaultValue` | `Date \| string \| number` | `null` | Uncontrolled initial date |
| `onChange` | `(date: Date) => void` | — | Fires on select. With `range`, gets a `DateRange` after the second pick |
| `placeholder` | `string` | `"Pick a date"` | Empty-state trigger text (`"Pick dates"` with `range`) |
| `format` | `(date: Date) => string` | locale short | Format the displayed value; used for both ends of a range |
| `min` / `max` | `Date \| string \| number` | — | Selectable range bounds |
| `disabledDate` | `(date: Date) => boolean` | — | Disable individual days |
| `labels` | `Partial<DateLabels>` | English | [Your own words](#translate) |
| `weekStartsOn` | `number` | `0` | First weekday (0 = Sunday) |
| `disabled` | `boolean` | `false` | Disable the trigger |
| `size` | `"sm" \| "md"` | `"md"` | Trigger / calendar density |
| `align` | `"start" \| "end"` | `"start"` | Popover edge alignment |

`Calendar` shares `range` / `value` / `defaultValue` / `onChange` / `min` / `max` / `disabledDate` /
`labels` / `weekStartsOn` / `size`, plus `month` / `defaultMonth` / `onMonthChange` for the visible month.

### Vue

Same options. `value`/`onChange` become **`v-model`** (with a `@change` emit); `Calendar` also
supports `v-model:month`.

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-datepicker` + `--sm` | Trigger wrapper and compact size |
| `.jl-datepicker__trigger` + `[aria-expanded]` | The button and open state |
| `.jl-datepicker__icon` / `__value[data-placeholder]` | Leading icon and value text |
| `.jl-datepicker__pop[data-align]` | The popover (built by JS) |
| `.jl-wheels` | The wheels shown on phones (built by JS) |
| `.jl-cal` + `--sm` + `[data-value]` / `[data-week-start]` | Calendar grid and config |
| `.jl-cal__header` / `__nav` / `__title` | Month header and nav buttons |
| `.jl-cal__grid` / `__weekday` / `__day` | Grid, weekday labels, and day cells |
| `[data-range]` on `.jl-datepicker` or `.jl-cal` | Pick a start and an end day |
| `.jl-cal__day[data-in-range]` / `[data-range-start]` / `[data-range-end]` | Days of a range |
| `.jl-cal__day[data-today]` / `[data-selected]` / `[data-outside]` | Day states |
