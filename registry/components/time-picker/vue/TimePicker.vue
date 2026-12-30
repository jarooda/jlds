<script lang="ts">
/** Every word the wheels show or read out. Pass `labels` to translate them. */
const TIME_LABELS = {
  hour: "Hour",
  minute: "Minute",
  half: "AM or PM",
  am: "AM",
  pm: "PM",
  done: "Done",
  /** Takes the place of `done` outside `min` and `max`. */
  unavailable: "Not available",
};
export type TimeLabels = typeof TIME_LABELS;
</script>

<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { useAnchoredPopup } from "../anchored-popup";
import { Wheel } from "../wheel";

const props = withDefaults(
  defineProps<{
    /** v-model: 24-hour "HH:MM", as in `<input type="time">` */
    modelValue?: string | null;
    placeholder?: string;
    /** AM/PM or 24-hour. Follows the reader's locale by default; the value is always 24-hour. */
    hour12?: boolean;
    minuteStep?: number;
    /** Earliest and latest time allowed, "HH:MM". */
    min?: string;
    max?: string;
    /** Your own words, for translation. */
    labels?: Partial<TimeLabels>;
    disabled?: boolean;
    size?: "sm" | "md";
    align?: "start" | "end";
  }>(),
  {
    modelValue: null,
    placeholder: "Pick a time",
    hour12: undefined,
    minuteStep: 1,
    min: "00:00",
    max: "23:59",
    labels: undefined,
    disabled: false,
    size: "md",
    align: "start",
  }
);
const emit = defineEmits<{
  (e: "update:modelValue", time: string): void;
  (e: "change", time: string): void;
}>();

/** Whether the reader's locale writes 1:30 PM rather than 13:30. */
const localeHour12 = () => !!new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hour12;
const pad = (n: number) => String(n).padStart(2, "0");
const formatTime = (time: string, hour12: boolean) => {
  const [h, m] = time.split(":").map(Number);
  return new Date(2000, 0, 1, h, m).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", hourCycle: hour12 ? "h12" : "h23" });
};

const twelve = computed(() => props.hour12 ?? localeHour12());
const open = ref(false);
const trigger = ref<HTMLButtonElement>();
const { anchorRef, popupRef } = useAnchoredPopup({
  open,
  align: props.align,
  gap: 8,
  onDismiss: close,
});

const h = ref(0);
const m = ref(0);
const pm = computed(() => (h.value >= 12 ? 12 : 0));
const at = (hour: number, minute: number) => `${pad(hour)}:${pad(minute)}`;
const outside = (t: string) => t < props.min || t > props.max;

const words = computed(() => ({ ...TIME_LABELS, ...props.labels }));
const blocked = computed(() => outside(at(h.value, m.value)));

const wheels = computed(() => {
  const step = props.minuteStep;
  const list = [
    {
      label: words.value.hour,
      items: Array.from({ length: twelve.value ? 12 : 24 }, (_, i) => {
        const hour = twelve.value ? i + pm.value : i;
        return { text: twelve.value ? i || 12 : pad(i), disabled: at(hour, 59) < props.min || at(hour, 0) > props.max };
      }),
      index: twelve.value ? h.value - pm.value : h.value,
      set: (i: number) => (h.value = twelve.value ? i + pm.value : i),
    },
    {
      label: words.value.minute,
      items: Array.from({ length: Math.ceil(60 / step) }, (_, i) => ({ text: pad(i * step), disabled: outside(at(h.value, i * step)) })),
      index: m.value / step,
      set: (i: number) => (m.value = i * step),
    },
  ];
  if (twelve.value)
    list.push({
      label: words.value.half,
      items: [words.value.am, words.value.pm].map((text) => ({ text, disabled: false })),
      index: pm.value / 12,
      set: (i: number) => (h.value = (h.value % 12) + i * 12),
    });
  return list;
});

async function show() {
  const now = new Date();
  let start = props.modelValue || at(now.getHours(), now.getMinutes());
  if (!props.modelValue && start < props.min) start = props.min;
  if (!props.modelValue && start > props.max) start = props.max;
  const [hour, minute] = start.split(":").map(Number);
  h.value = hour;
  m.value = minute - (minute % props.minuteStep);
  open.value = true;
  // The popup is rendered at the end of <body>, out of reach of Tab, so focus moves into it.
  await nextTick();
  (popupRef.value as HTMLElement | null)?.querySelector<HTMLElement>(".jl-wheels__col")?.focus({ preventScroll: true });
}
function close() {
  if ((popupRef.value as HTMLElement | null)?.contains(document.activeElement)) trigger.value?.focus();
  open.value = false;
}
function done() {
  const time = at(h.value, m.value);
  emit("update:modelValue", time);
  emit("change", time);
  close();
}
</script>

<template>
  <span ref="anchorRef" class="jl-timepicker" :class="props.size === 'sm' ? 'jl-timepicker--sm' : ''">
    <button
      ref="trigger"
      type="button"
      class="jl-timepicker__trigger"
      :disabled="props.disabled"
      aria-haspopup="dialog"
      :aria-expanded="open"
      @click="open ? close() : show()"
    >
      <span class="jl-timepicker__icon">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75" /><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </span>
      <span class="jl-timepicker__value" :data-placeholder="!props.modelValue || undefined">
        {{ props.modelValue ? formatTime(props.modelValue, twelve) : props.placeholder }}
      </span>
    </button>
    <Teleport to="body">
      <div v-if="open" ref="popupRef" class="jl-timepicker__pop" role="dialog" :aria-label="props.placeholder" :data-align="props.align">
        <div class="jl-wheels">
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
          <button type="button" class="jl-wheels__done" :disabled="blocked" @click="done">{{ blocked ? words.unavailable : words.done }}</button>
        </div>
      </div>
    </Teleport>
  </span>
</template>

<style src="./time-picker.css"></style>
