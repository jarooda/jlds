<script setup lang="ts">
import { computed } from 'vue'
import { VIEWPORTS, viewportWidth, primaryColor, previewCount } from '../viewport'
import DeviceIcon from './DeviceIcon.vue'

// --brand-600 in registry/css/index.css.
const DEFAULT_PRIMARY = '#157053'

// Arrow keys move the selection, as in any radio group.
function onKey(event: KeyboardEvent) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  const next = (activeIndex.value + step + VIEWPORTS.length) % VIEWPORTS.length
  viewportWidth.value = VIEWPORTS[next].value
  const options = (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role="radio"]')
  options[next].focus()
}

const activeIndex = computed(() =>
  VIEWPORTS.findIndex((w) => w.value === viewportWidth.value)
)
</script>

<template>
  <div v-if="previewCount" class="jlds-ps">
    <button
      type="button"
      class="jlds-ps__toggle"
      popovertarget="jlds-ps-popup"
      title="Preview settings"
      aria-label="Preview settings"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.8 1.17V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-2.9-1.08l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0-1.17-2.8H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.08-2.9l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 2.8 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    </button>
    <!-- A native popover: the browser closes it on Escape and outside clicks, and returns focus. -->
    <div id="jlds-ps-popup" class="jlds-ps__popup" popover role="dialog" aria-label="Preview settings">
      <div class="jlds-ps__viewport">
        <div class="jlds-ps__label">Viewport</div>
        <div
          class="jlds-vp__seg"
          role="radiogroup"
          aria-label="Preview viewport width"
          :style="{ '--n': VIEWPORTS.length }"
          @keydown="onKey"
        >
          <span
            class="jlds-vp__thumb"
            :style="{ transform: `translateX(${activeIndex * 100}%)` }"
            aria-hidden="true"
          />
          <button
            v-for="w in VIEWPORTS"
            :key="w.label"
            type="button"
            role="radio"
            :aria-checked="viewportWidth === w.value"
            :tabindex="viewportWidth === w.value ? 0 : -1"
            class="jlds-vp__opt"
            :title="w.value ? `${w.label} · ${w.value}px` : 'Fit (fills the page)'"
            :aria-label="w.value ? `${w.label}, ${w.value} pixels` : 'Fit, fills the page'"
            @click="viewportWidth = w.value"
          >
            <DeviceIcon :name="w.icon" class="jlds-vp__icon" />
            <span v-if="w.value" class="jlds-vp__px">{{ w.value }}</span>
          </button>
        </div>
      </div>
      <div>
        <label class="jlds-ps__label" for="jlds-ps-color">Primary color</label>
        <div class="jlds-ps__row">
          <input
            id="jlds-ps-color"
            type="color"
            class="jlds-ps__color"
            aria-describedby="jlds-ps-hint"
            :value="primaryColor ?? DEFAULT_PRIMARY"
            @input="primaryColor = ($event.target as HTMLInputElement).value"
          />
          <code class="jlds-ps__hex">{{ primaryColor ?? DEFAULT_PRIMARY }}</code>
          <button type="button" class="jlds-ps__reset" @click="primaryColor = null">Reset</button>
        </div>
        <div id="jlds-ps-hint" class="jlds-ps__hint">Adjusted so text stays readable.</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Fixed at the bottom right, clear of the nav and the "On this page" outline. */
.jlds-ps__toggle {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 30;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.14);
  cursor: pointer;
  transition: color 0.15s;
}
.jlds-ps__toggle:hover {
  color: var(--vp-c-text-1);
}
.jlds-ps__popup {
  position: fixed;
  inset: auto 20px 74px auto;
  width: 300px;
  max-width: calc(100vw - 40px);
  margin: 0;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.14);
}
.jlds-ps__popup:popover-open {
  display: grid;
  gap: 16px;
}
.jlds-ps__label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 500;
}
.jlds-ps__row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.jlds-ps__color {
  width: 44px;
  height: 32px;
  padding: 3px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  cursor: pointer;
}
.jlds-ps__hex {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.jlds-ps__reset {
  margin-left: auto;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}
.jlds-ps__reset:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.jlds-ps__hint {
  margin-top: 6px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.jlds-ps__toggle:focus-visible,
.jlds-ps__color:focus-visible,
.jlds-ps__reset:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
/* On a phone the previews are already phone-width, so only the color is useful. */
@media (max-width: 640px) {
  .jlds-ps__viewport { display: none; }
}
@media (pointer: coarse) {
  .jlds-vp__opt,
  .jlds-ps__color,
  .jlds-ps__reset { min-width: 44px; min-height: 44px; }
}

/* SegmentedControl — sunken track, sliding thumb, pill options. Equal-width
   columns (grid 1fr) so the pure-CSS thumb (width = track / N, translateX by
   whole columns) lines up exactly with the active option. gap:0 keeps the math
   exact — option N starts at index × column width. */
.jlds-vp__seg {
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
.jlds-vp__thumb {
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
.jlds-vp__opt {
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
.jlds-vp__icon {
  flex: none;
}
.jlds-vp__px {
  font-variant-numeric: tabular-nums;
}
.jlds-vp__opt:hover[aria-checked='false'] {
  color: var(--vp-c-text-1);
}
.jlds-vp__opt[aria-checked='true'] {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.jlds-vp__opt:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .jlds-vp__thumb {
    transition: none;
  }
}
</style>
