<script setup lang="ts">
import { onMounted, ref, useId, watch } from "vue";

const props = defineProps<{
  label: string;
  items: { text: string | number; disabled?: boolean }[];
  /** v-model:index: the row in the middle, which is the value */
  index: number;
}>();
const emit = defineEmits<{ (e: "update:index", index: number): void }>();

const ROW = 44; // height of .jl-wheels__opt
const id = useId();
const el = ref<HTMLElement>();
// The row the scroll position stands for, so only outside changes move the wheel, never a flick.
let seen = -1;
function sync() {
  if (props.index === seen) return;
  seen = props.index;
  el.value!.scrollTop = seen * ROW;
}
onMounted(sync);
watch(() => props.index, sync, { flush: "post" });

function onScroll() {
  const i = Math.max(0, Math.min(props.items.length - 1, Math.round(el.value!.scrollTop / ROW)));
  if (i === seen) return;
  seen = i;
  emit("update:index", i);
}

function rollTo(i: number) {
  el.value!.scrollTo({ top: i * ROW, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

function onKeydown(e: KeyboardEvent) {
  const { index, items } = props;
  const keys: Record<string, number> = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: items.length - 1 };
  if (!(e.key in keys)) return;
  e.preventDefault();
  if (items[keys[e.key]]) emit("update:index", keys[e.key]);
}
</script>

<template>
  <div
    ref="el"
    class="jl-wheels__col"
    role="listbox"
    tabindex="0"
    :aria-label="props.label"
    :aria-activedescendant="`${id}-${props.index}`"
    @scroll="onScroll"
    @keydown="onKeydown"
  >
    <div
      v-for="(item, i) in props.items"
      :id="`${id}-${i}`"
      :key="i"
      class="jl-wheels__opt"
      role="option"
      :aria-selected="i === props.index"
      :aria-disabled="item.disabled || undefined"
      @click="rollTo(i)"
    >
      <span>{{ item.text }}</span>
    </div>
  </div>
</template>

<style src="./wheel.css"></style>
