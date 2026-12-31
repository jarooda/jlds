<script lang="ts">
export interface DateRange {
  start: Date;
  end: Date;
}

/** Every word the picker shows or reads out. Pass `labels` to translate them. */
export const DATE_LABELS = {
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], // from Sunday, whatever `weekStartsOn` is
  previousMonth: "Previous month",
  nextMonth: "Next month",
  /** The wheels, on phones. */
  dateToChange: "Date to change",
  start: "Start",
  end: "End",
  day: "Day",
  month: "Month",
  year: "Year",
  done: "Done",
  /** Takes the place of `done` when the date can't be picked. */
  unavailable: "Not available",
};
export type DateLabels = typeof DATE_LABELS;
</script>

<script setup lang="ts" generic="R extends boolean = false">
import { computed, nextTick, ref } from "vue";

type DatePickerSize = "sm" | "md";
type DateInput = Date | string | number | null | undefined;
type PickerValue = R extends true ? DateRange : Date;

const props = withDefaults(
  defineProps<{
    /** Pick a start and an end day. v-model then uses `{ start, end }`. */
    range?: R & boolean;
    /** v-model: the selected date or range */
    modelValue?: R extends true ? { start: DateInput; end: DateInput } | null : DateInput;
    /** v-model:month: the visible month */
    month?: DateInput;
    defaultMonth?: DateInput;
    min?: DateInput;
    max?: DateInput;
    disabledDate?: (date: Date) => boolean;
    /** Your own words, for translation. */
    labels?: Partial<DateLabels>;
    weekStartsOn?: number;
    size?: DatePickerSize;
  }>(),
  {
    month: undefined,
    defaultMonth: undefined,
    min: undefined,
    max: undefined,
    disabledDate: undefined,
    labels: undefined,
    weekStartsOn: 0,
    size: "md",
  }
);

const emit = defineEmits<{
  (e: "update:modelValue", value: PickerValue): void;
  (e: "update:month", month: Date): void;
  (e: "change", value: PickerValue): void;
}>();

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date | null, b: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
// `new Date("2024-01-15")` is midnight UTC, the 14th in the Americas; with a time it is local.
const toDate = (v: DateInput): Date | null =>
  v == null ? null : v instanceof Date ? v : new Date(typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v) ? `${v}T00:00` : v);
// A single date is a span with only a start.
const toSpan = (v: unknown): { start: Date | null; end: Date | null } =>
  v && typeof v === "object" && "start" in v && "end" in v
    ? { start: toDate(v.start as DateInput), end: toDate(v.end as DateInput) }
    : { start: toDate(v as DateInput), end: null };

// The first day of a range, until the second is picked.
const draft = ref<Date | null>(null);
const sel = computed(() => {
  const { start, end } = draft.value ? { start: draft.value, end: null } : toSpan(props.modelValue);
  return { start: start && startOfDay(start), end: end && startOfDay(end) };
});
const spans = computed(() => !!sel.value.start && !!sel.value.end && sel.value.start < sel.value.end);
const isSelected = (d: Date) => sameDay(d, sel.value.start) || sameDay(d, sel.value.end);
const inRange = (d: Date) => spans.value && d > sel.value.start! && d < sel.value.end!;

const initialView = toDate(props.month) || toDate(props.defaultMonth) || sel.value.start || new Date();
const innerView = ref(new Date(initialView.getFullYear(), initialView.getMonth(), 1));
const view = computed(() =>
  props.month !== undefined ? new Date(toDate(props.month)!.getFullYear(), toDate(props.month)!.getMonth(), 1) : innerView.value
);

// The day the arrow keys moved to.
const cursor = ref<Date | null>(null);
const grid = ref<HTMLElement>();

function setView(next: Date) {
  cursor.value = null;
  if (props.month === undefined) innerView.value = next;
  emit("update:month", next);
}

const minD = computed(() => (props.min ? startOfDay(toDate(props.min)!) : null));
const maxD = computed(() => (props.max ? startOfDay(toDate(props.max)!) : null));
const today = startOfDay(new Date());

function isDisabled(d: Date) {
  const day = startOfDay(d);
  if (minD.value && day < minD.value) return true;
  if (maxD.value && day > maxD.value) return true;
  if (props.disabledDate && props.disabledDate(day)) return true;
  return false;
}

function pick(d: Date) {
  if (isDisabled(d)) return;
  cursor.value = d;
  if (props.range && !draft.value) {
    draft.value = d;
    return;
  }
  const first = draft.value;
  const next = (first ? (d < first ? { start: d, end: first } : { start: first, end: d }) : d) as PickerValue;
  draft.value = null;
  emit("update:modelValue", next);
  emit("change", next);
}

function buildWeeks(viewMonth: Date, weekStartsOn: number) {
  const first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
  const lead = (first.getDay() - weekStartsOn + 7) % 7;
  const start = new Date(first);
  start.setDate(1 - lead);
  const days: Date[] = [];
  const cur = new Date(start);
  for (let i = 0; i < 42; i++) {
    days.push(new Date(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return days;
}

const days = computed(() => buildWeeks(view.value, props.weekStartsOn));
const inView = (d: Date | null) => !!d && d.getMonth() === view.value.getMonth() && d.getFullYear() === view.value.getFullYear();
// Tab stops at one day; the arrow keys move from there.
const stop = computed(
  () =>
    days.value.find((d) => sameDay(d, cursor.value)) ??
    [sel.value.start, today].find((d) => inView(d) && !isDisabled(d!)) ??
    days.value.find((d) => inView(d) && !isDisabled(d)) ??
    null
);

/* Where a key moves from `day`, and which way to look on if that day is disabled. */
function keyTarget(key: string, day: Date, weekStartsOn: number): [Date, number] | null {
  const [y, m, d] = [day.getFullYear(), day.getMonth(), day.getDate()];
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[key];
  if (step) return [new Date(y, m, d + step), step];
  const column = (day.getDay() - weekStartsOn + 7) % 7;
  if (key === "Home") return [new Date(y, m, d - column), 1];
  if (key === "End") return [new Date(y, m, d + 6 - column), -1];
  const months = { PageUp: -1, PageDown: 1 }[key];
  // Jan 31 goes to the last day of February.
  return months ? [new Date(y, m + months, Math.min(d, new Date(y, m + months + 1, 0).getDate())), -months] : null;
}

async function onDayKey(e: KeyboardEvent, from: Date) {
  const target = !e.ctrlKey && !e.metaKey && !e.altKey && keyTarget(e.key, from, props.weekStartsOn);
  if (!target) return;
  e.preventDefault();
  let [day] = target;
  for (let i = 0; i < 366 && isDisabled(day); i++) day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + target[1]);
  if (isDisabled(day)) return;
  if (!inView(day)) setView(new Date(day.getFullYear(), day.getMonth(), 1));
  cursor.value = day;
  await nextTick();
  grid.value?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
}

const words = computed(() => ({ ...DATE_LABELS, ...props.labels }));
const orderedDays = computed(() => words.value.weekdays.slice(props.weekStartsOn).concat(words.value.weekdays.slice(0, props.weekStartsOn)));
const title = computed(() => `${words.value.months[view.value.getMonth()]} ${view.value.getFullYear()}`);

function dayLabel(d: Date) {
  return d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}
</script>

<template>
  <div class="jl-cal" :class="props.size === 'sm' ? 'jl-cal--sm' : ''" :data-range="props.range || undefined">
    <div class="jl-cal__header">
      <button type="button" class="jl-cal__nav" :aria-label="words.previousMonth" @click="setView(addMonths(view, -1))">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 6-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <div class="jl-cal__title" aria-live="polite">{{ title }}</div>
      <button type="button" class="jl-cal__nav" :aria-label="words.nextMonth" @click="setView(addMonths(view, 1))">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
    </div>
    <div ref="grid" class="jl-cal__grid" role="grid" :aria-label="title">
      <div v-for="(w, i) in orderedDays" :key="i" class="jl-cal__weekday" role="columnheader">{{ w }}</div>
      <button
        v-for="(d, i) in days"
        :key="i"
        type="button"
        class="jl-cal__day"
        role="gridcell"
        :tabindex="sameDay(d, stop) ? 0 : -1"
        :disabled="isDisabled(d)"
        :data-outside="d.getMonth() !== view.getMonth() || undefined"
        :data-today="sameDay(d, today) || undefined"
        :data-selected="isSelected(d) || undefined"
        :data-in-range="inRange(d) || undefined"
        :data-range-start="(spans && sameDay(d, sel.start)) || undefined"
        :data-range-end="(spans && sameDay(d, sel.end)) || undefined"
        :aria-selected="isSelected(d) || inRange(d) || undefined"
        :aria-label="dayLabel(d)"
        @click="pick(d)"
        @keydown="onDayKey($event, d)"
      >
        {{ d.getDate() }}
      </button>
    </div>
  </div>
</template>

<style src="./date-picker.css"></style>
