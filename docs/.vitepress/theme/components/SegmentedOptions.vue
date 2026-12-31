<script setup lang="ts" generic="T">
import { computed } from 'vue'
import type { Viewport } from '../viewport'
import DeviceIcon from './DeviceIcon.vue'

const props = defineProps<{
  label: string
  options: { value: T; text: string; icon?: Viewport['icon']; title?: string }[]
}>()
const model = defineModel<T>({ required: true })

const activeIndex = computed(() => props.options.findIndex((o) => o.value === model.value))

// Arrow keys move the selection, as in any radio group.
function onKey(event: KeyboardEvent) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  const next = (activeIndex.value + step + props.options.length) % props.options.length
  model.value = props.options[next].value
  const buttons = (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role="radio"]')
  buttons[next].focus()
}
</script>

<template>
  <div
    class="jlds-seg"
    role="radiogroup"
    :aria-label="label"
    :style="{ '--n': options.length }"
    @keydown="onKey"
  >
    <span
      class="jlds-seg__thumb"
      :style="{ transform: `translateX(${activeIndex * 100}%)` }"
      aria-hidden="true"
    />
    <button
      v-for="o in options"
      :key="o.text"
      type="button"
      role="radio"
      :aria-checked="model === o.value"
      :tabindex="model === o.value ? 0 : -1"
      class="jlds-seg__opt"
      :title="o.title"
      :aria-label="o.title"
      @click="model = o.value"
    >
      <DeviceIcon v-if="o.icon" :name="o.icon" class="jlds-seg__icon" />
      <span class="jlds-seg__px">{{ o.text }}</span>
    </button>
  </div>
</template>

<style scoped>
/* SegmentedControl — sunken track, sliding thumb, pill options. Equal-width
   columns (grid 1fr) so the pure-CSS thumb (width = track / N, translateX by
   whole columns) lines up exactly with the active option. gap:0 keeps the math
   exact — option N starts at index × column width. */
.jlds-seg {
  position: relative;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 0;
  padding: 3px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}
.jlds-seg__thumb {
  position: absolute;
  z-index: 0;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: calc((100% - 6px) / var(--n));
  border-radius: 6px;
  background: var(--vp-c-bg);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  transition: transform 0.22s cubic-bezier(0.3, 0, 0, 1);
}
.jlds-seg__opt {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 4px 9px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: var(--vp-c-text-2);
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: color 0.15s;
}
.jlds-seg__icon {
  flex: none;
}
.jlds-seg__px {
  font-variant-numeric: tabular-nums;
}
.jlds-seg__opt:hover[aria-checked='false'] {
  color: var(--vp-c-text-1);
}
.jlds-seg__opt[aria-checked='true'] {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.jlds-seg__opt:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .jlds-seg__thumb {
    transition: none;
  }
}
@media (pointer: coarse) {
  .jlds-seg__opt { min-width: 44px; min-height: 44px; }
}
</style>
