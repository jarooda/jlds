<script setup lang="ts">
import { computed, onMounted, ref, useId, watch } from "vue";
import type { DateRange } from "./Calendar.vue";

/** What DatePicker shows on phones in place of the Calendar. */
const props = defineProps<{
  range?: boolean;
  start: Date | null;
  end: Date | null;
  min: Date | null;
  max: Date | null;
  disabledDate?: (date: Date) => boolean;
  format: (date: Date) => string;
}>();
const emit = defineEmits<{ (e: "done", value: Date | DateRange): void }>();

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const ROW = 44; // height of .jl-wheels__opt
const id = useId();

interface Pick {
  y: number;
  m: number;
  d: number;
}
let first = props.start || new Date();
if (!props.start && props.min && first < props.min) first = props.min;
if (!props.start && props.max && first > props.max) first = props.max;
const picks = ref<Pick[]>([first, props.end || first].map((d) => ({ y: d.getFullYear(), m: d.getMonth(), d: d.getDate() })));
const active = ref(0);

const daysIn = (p: Pick) => new Date(p.y, p.m + 1, 0).getDate();
// `d` keeps the 31 while the month wheel rolls past shorter months.
const dates = computed(() => picks.value.map((p) => new Date(p.y, p.m, Math.min(p.d, daysIn(p)))));
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const isDisabled = (d: Date) =>
  (!!props.min && d < startOfDay(props.min)) || (!!props.max && d > startOfDay(props.max)) || !!props.disabledDate?.(d);

const thisYear = new Date().getFullYear();
const firstYear = Math.min(props.min ? props.min.getFullYear() : thisYear - 100, ...picks.value.map((p) => p.y));
const lastYear = Math.max(props.max ? props.max.getFullYear() : thisYear + 50, ...picks.value.map((p) => p.y));
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => ({ text: firstYear + i, disabled: false }));
const months = MONTHS.map((text) => ({ text, disabled: false }));

const wheels = computed(() => {
  const p = picks.value[active.value];
  const days = Array.from({ length: daysIn(p) }, (_, i) => ({ text: i + 1, disabled: isDisabled(new Date(p.y, p.m, i + 1)) }));
  return [
    { label: "Day", items: days, index: dates.value[active.value].getDate() - 1, set: (i: number) => (p.d = i + 1) },
    { label: "Month", items: months, index: p.m, set: (i: number) => (p.m = i) },
    { label: "Year", items: years, index: p.y - firstYear, set: (i: number) => (p.y = firstYear + i) },
  ];
});

const cols = ref<HTMLElement[]>([]);
// The rows the scroll positions stand for, so only outside changes move a wheel, never a flick.
const seen = [-1, -1, -1];
function sync() {
  wheels.value.forEach(({ index }, w) => {
    if (index === seen[w]) return;
    seen[w] = index;
    cols.value[w].scrollTop = index * ROW;
  });
}
onMounted(sync);
watch(wheels, sync, { flush: "post" });

function onScroll(w: number) {
  const { items, set } = wheels.value[w];
  const i = Math.max(0, Math.min(items.length - 1, Math.round(cols.value[w].scrollTop / ROW)));
  if (i === seen[w]) return;
  seen[w] = i;
  set(i);
}

function onKeydown(e: KeyboardEvent, w: number) {
  const { items, index, set } = wheels.value[w];
  const keys: Record<string, number> = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: items.length - 1 };
  if (!(e.key in keys)) return;
  e.preventDefault();
  if (items[keys[e.key]]) set(keys[e.key]);
}

function done() {
  const [a, b] = dates.value;
  emit("done", props.range ? (a <= b ? { start: a, end: b } : { start: b, end: a }) : a);
}
</script>

<template>
  <div class="jl-wheels">
    <div v-if="props.range" class="jl-wheels__ends" role="group" aria-label="Date to change">
      <button
        v-for="(name, i) in ['Start', 'End']"
        :key="name"
        type="button"
        class="jl-wheels__end"
        :aria-pressed="active === i"
        @click="active = i"
      >
        <span>{{ name }}</span> {{ props.format(dates[i]) }}
      </button>
    </div>
    <div v-else class="jl-wheels__title">{{ props.format(dates[0]) }}</div>
    <div class="jl-wheels__cols">
      <div
        v-for="(wheel, w) in wheels"
        :key="wheel.label"
        ref="cols"
        class="jl-wheels__col"
        role="listbox"
        tabindex="0"
        :aria-label="wheel.label"
        :aria-activedescendant="`${id}-${w}-${wheel.index}`"
        @scroll="onScroll(w)"
        @keydown="onKeydown($event, w)"
      >
        <div
          v-for="(item, i) in wheel.items"
          :id="`${id}-${w}-${i}`"
          :key="i"
          class="jl-wheels__opt"
          role="option"
          :aria-selected="i === wheel.index"
          :aria-disabled="item.disabled || undefined"
          @click="cols[w].scrollTo({ top: i * ROW, behavior: 'smooth' })"
        >
          <span>{{ item.text }}</span>
        </div>
      </div>
    </div>
    <button type="button" class="jl-wheels__done" :disabled="dates.slice(0, props.range ? 2 : 1).some(isDisabled)" @click="done">
      Done
    </button>
  </div>
</template>
