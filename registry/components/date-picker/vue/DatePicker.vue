<script setup lang="ts" generic="R extends boolean = false">
import { computed, nextTick, ref } from "vue";
import Calendar, { DATE_LABELS, type DateLabels, type DateRange } from "./Calendar.vue";
import DateWheels from "./DateWheels.vue";
import { useAnchoredPopup } from "../anchored-popup";

type DatePickerSize = "sm" | "md";
type DateInput = Date | string | number | null | undefined;
type PickerValue = R extends true ? DateRange : Date;

const props = withDefaults(
  defineProps<{
    /** Pick a start and an end day. v-model then uses `{ start, end }`. */
    range?: R & boolean;
    /** v-model: the selected date or range */
    modelValue?: R extends true ? { start: DateInput; end: DateInput } | null : DateInput;
    placeholder?: string;
    /** Formats one date; a range uses it for both ends. */
    format?: (date: Date) => string;
    min?: DateInput;
    max?: DateInput;
    disabledDate?: (date: Date) => boolean;
    /** Your own words, for translation. */
    labels?: Partial<DateLabels>;
    weekStartsOn?: number;
    disabled?: boolean;
    size?: DatePickerSize;
    align?: "start" | "end";
  }>(),
  {
    placeholder: undefined,
    format: undefined,
    min: undefined,
    max: undefined,
    disabledDate: undefined,
    labels: undefined,
    weekStartsOn: 0,
    disabled: false,
    size: "md",
    align: "start",
  }
);

const emit = defineEmits<{
  (e: "update:modelValue", value: PickerValue): void;
  (e: "change", value: PickerValue): void;
}>();

// `new Date("2024-01-15")` is midnight UTC, the 14th in the Americas; with a time it is local.
const toDate = (v: DateInput): Date | null =>
  v == null ? null : v instanceof Date ? v : new Date(typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v) ? `${v}T00:00` : v);
const defaultFormat = (d: Date) => d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

// A single date is a list of one.
const dates = computed(() => {
  const v: unknown = props.modelValue;
  const ends = v && typeof v === "object" && "start" in v && "end" in v ? [v.start, v.end] : [v];
  return ends.map((d) => toDate(d as DateInput)).filter((d) => d !== null);
});
const open = ref(false);
// Phones get wheels in place of the calendar. Decided on each opening.
const phone = ref(false);
const trigger = ref<HTMLButtonElement>();
async function show() {
  phone.value = window.matchMedia("(max-width: 600px)").matches;
  open.value = true;
  // The popup is rendered at the end of <body>, out of reach of Tab, so focus moves into it.
  await nextTick();
  [".jl-wheels__col", ".jl-cal__day[data-selected]", ".jl-cal__day[data-today]", ".jl-cal__day:not([data-outside])", "button"]
    .map((selector) => (popupRef.value as HTMLElement | null)?.querySelector<HTMLElement>(`${selector}:not(:disabled)`))
    .find(Boolean)
    ?.focus({ preventScroll: true });
}
function close() {
  if ((popupRef.value as HTMLElement | null)?.contains(document.activeElement)) trigger.value?.focus();
  open.value = false;
}

// The calendar is teleported to <body> so a clipping ancestor (a Card's overflow: hidden,
// a scrolling table wrapper) can't crop it, and anchored to the trigger instead.
const { anchorRef, popupRef } = useAnchoredPopup({
  open,
  align: props.align === "end" ? "end" : "start",
  gap: 8,
  onDismiss: close,
});

const prompt = computed(() => props.placeholder ?? (props.range ? "Pick dates" : "Pick a date"));
const label = computed(() => dates.value.map((d) => (props.format || defaultFormat)(d)).join(" – ") || prompt.value);

function handle(next: PickerValue) {
  emit("update:modelValue", next);
  emit("change", next);
  close();
}
</script>

<template>
  <span
    ref="anchorRef"
    class="jl-datepicker"
    :class="props.size === 'sm' ? 'jl-datepicker--sm' : ''"
  >
    <button
      ref="trigger"
      type="button"
      class="jl-datepicker__trigger"
      :disabled="props.disabled"
      aria-haspopup="dialog"
      :aria-expanded="open"
      @click="open ? close() : show()"
    >
      <span class="jl-datepicker__icon">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.2" stroke="currentColor" stroke-width="1.75" /><path d="M3 9.5h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" /></svg>
      </span>
      <span class="jl-datepicker__value" :data-placeholder="!dates.length || undefined">{{ label }}</span>
    </button>
    <Teleport to="body">
      <div v-if="open" ref="popupRef" class="jl-datepicker__pop" role="dialog" :aria-label="prompt" :data-align="props.align">
        <DateWheels
          v-if="phone"
          :range="props.range"
          :start="dates[0] ?? null"
          :end="dates[1] ?? null"
          :min="toDate(props.min)"
          :max="toDate(props.max)"
          :disabled-date="props.disabledDate"
          :words="{ ...DATE_LABELS, ...props.labels }"
          :format="props.format || defaultFormat"
          @done="handle($event as PickerValue)"
        />
        <Calendar
          v-else
          :range="props.range"
          :model-value="props.modelValue"
          :min="props.min"
          :max="props.max"
          :disabled-date="props.disabledDate"
          :labels="props.labels"
          :week-starts-on="props.weekStartsOn"
          @update:model-value="handle"
        />
      </div>
    </Teleport>
  </span>
</template>

<style src="./date-picker.css"></style>
