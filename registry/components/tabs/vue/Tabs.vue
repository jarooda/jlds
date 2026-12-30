<script setup lang="ts">
import { computed } from "vue";

type TabItem =
  | string
  | { value: string; label: string; count?: number; disabled?: boolean };

const props = withDefaults(
  defineProps<{
    items: TabItem[];
    modelValue: string;
    variant?: "line" | "pill";
    orientation?: "horizontal" | "vertical";
  }>(),
  { variant: "line", orientation: "horizontal" }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  change: [value: string];
}>();

const vertical = computed(() => props.orientation === "vertical");
const norm = computed(() =>
  props.items.map((it) => (typeof it === "string" ? { value: it, label: it } : it))
);

const enabled = computed(() => norm.value.filter((t) => !("disabled" in t && t.disabled)));
// One Tab stop for the strip: the selected tab, or the first enabled one.
const stop = computed(() => enabled.value.find((t) => t.value === props.modelValue) ?? enabled.value[0]);

function onKey(e: KeyboardEvent, tab: (typeof norm.value)[number]) {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const list = enabled.value;
  const i = list.indexOf(tab);
  const n = list.length;
  let next;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") next = list[(i + 1) % n];
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = list[(i - 1 + n) % n];
  else if (e.key === "Home") next = list[0];
  else if (e.key === "End") next = list[n - 1];
  if (!next) return;
  e.preventDefault();
  const strip = (e.currentTarget as HTMLElement).parentElement;
  (strip?.children[norm.value.indexOf(next)] as HTMLElement).focus();
  select(next.value);
}

function select(v: string, disabled?: boolean) {
  if (disabled) return;
  emit("update:modelValue", v);
  emit("change", v);
}
</script>

<template>
  <div
    :class="['jl-tabs', `jl-tabs--${variant}`, vertical ? 'jl-tabs--vertical' : '']"
    role="tablist"
    :aria-orientation="vertical ? 'vertical' : undefined"
  >
    <button
      v-for="t in norm"
      :key="t.value"
      type="button"
      role="tab"
      class="jl-tab"
      :aria-selected="modelValue === t.value"
      :aria-disabled="('disabled' in t && t.disabled) || undefined"
      :disabled="('disabled' in t && t.disabled) || undefined"
      :tabindex="t === stop ? 0 : -1"
      @keydown="onKey($event, t)"
      @click="select(t.value, 'disabled' in t ? t.disabled : false)"
    >
      {{ t.label }}
      <span v-if="'count' in t && t.count != null" class="jl-tab__count">{{ t.count }}</span>
    </button>
  </div>
</template>

<style src="./tabs.css"></style>
