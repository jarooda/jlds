<script setup lang="ts">
import { computed, ref } from "vue";
import { Wheel } from "../wheel";
import type { DateLabels, DateRange } from "./Calendar.vue";

/** What DatePicker shows on phones in place of the Calendar. */
const props = defineProps<{
  range?: boolean;
  start: Date | null;
  end: Date | null;
  min: Date | null;
  max: Date | null;
  disabledDate?: (date: Date) => boolean;
  words: DateLabels;
  format: (date: Date) => string;
}>();
const emit = defineEmits<{ (e: "done", value: Date | DateRange): void }>();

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

const wheels = computed(() => {
  const p = picks.value[active.value];
  const days = Array.from({ length: daysIn(p) }, (_, i) => ({ text: i + 1, disabled: isDisabled(new Date(p.y, p.m, i + 1)) }));
  return [
    { label: props.words.day, items: days, index: dates.value[active.value].getDate() - 1, set: (i: number) => (p.d = i + 1) },
    { label: props.words.month, items: props.words.months.map((text) => ({ text, disabled: false })), index: p.m, set: (i: number) => (p.m = i) },
    { label: props.words.year, items: years, index: p.y - firstYear, set: (i: number) => (p.y = firstYear + i) },
  ];
});

const blocked = computed(() => dates.value.slice(0, props.range ? 2 : 1).some(isDisabled));
function done() {
  const [a, b] = dates.value;
  emit("done", props.range ? (a <= b ? { start: a, end: b } : { start: b, end: a }) : a);
}
</script>

<template>
  <div class="jl-wheels">
    <div v-if="props.range" class="jl-wheels__ends" role="group" :aria-label="props.words.dateToChange">
      <button
        v-for="(name, i) in [props.words.start, props.words.end]"
        :key="i"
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
      <Wheel
        v-for="wheel in wheels"
        :key="wheel.label"
        :label="wheel.label"
        :items="wheel.items"
        :index="wheel.index"
        @update:index="wheel.set"
      />
    </div>
    <button type="button" class="jl-wheels__done" :disabled="blocked" @click="done">
      {{ blocked ? props.words.unavailable : props.words.done }}
    </button>
  </div>
</template>
