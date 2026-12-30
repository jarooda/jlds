<script setup lang="ts">
import { ref, computed, watch, nextTick, provide } from "vue";
import { useAnchoredPopup } from "../anchored-popup";
import { onMenuKey } from "./menuKeys";

const props = withDefaults(
  defineProps<{ align?: "start" | "end"; side?: "bottom" | "top" }>(),
  { align: "start", side: "bottom" }
);

const open = ref(false);

// The menu is teleported to <body> so a clipping ancestor (a Card's overflow: hidden,
// a scrolling table wrapper) can't crop it, and anchored to the trigger instead.
const { anchorRef, popupRef: panel } = useAnchoredPopup({
  open,
  side: props.side,
  align: props.align,
  gap: 8,
  onDismiss: () => close(),
});
const close = () => (open.value = false);
const toggle = () => (open.value = !open.value);
provide("jlMenu", { close });

watch(open, (v) => {
  if (!v) return;
  nextTick(() => {
    const first = panel.value?.querySelector<HTMLElement>(
      '[role^="menuitem"]:not([aria-disabled="true"])'
    );
    first?.focus();
  });
});

const origin = computed(
  () => `${props.side === "top" ? "bottom" : "top"} ${props.align === "end" ? "right" : "left"}`
);
</script>

<template>
  <span ref="anchorRef" class="jl-menu">
    <span :aria-haspopup="'menu'" :aria-expanded="open" @click="toggle">
      <slot name="trigger" />
    </span>
    <Teleport to="body">
      <div
        v-if="open"
        ref="panel"
        class="jl-menu__pop"
        role="menu"
        :data-side="side"
        :data-align="align"
        :style="{ '--_origin': origin }"
        @keydown="onMenuKey($event, panel)"
      >
        <slot />
      </div>
    </Teleport>
  </span>
</template>

<style src="./dropdown-menu.css"></style>
