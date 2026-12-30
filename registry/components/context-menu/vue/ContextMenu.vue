<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, provide, ref } from "vue";
import { useAnchoredPopup } from "../anchored-popup";
import { onMenuKey } from "../dropdown-menu";
import { isEditable, listenForMenuRequests, placePoint } from "./menuRequests";

defineProps<{
  /** Name of the menu for screen readers, such as "Actions for report.pdf". */
  label?: string;
}>();

const open = ref(false);
const region = ref<HTMLElement | null>(null);
let returnTo: HTMLElement | null = null;

const { anchorRef, popupRef: panel, update } = useAnchoredPopup({ open, gap: 0, onDismiss: () => close() });

function close() {
  // Not when an item already moved focus somewhere, such as to a rename field.
  if (panel.value?.contains(document.activeElement)) returnTo?.focus({ preventScroll: true });
  open.value = false;
}
provide("jlMenu", { close });

async function onContextMenu(e: MouseEvent) {
  if (e.defaultPrevented || isEditable(e.target)) return;
  e.preventDefault();
  if (!open.value) returnTo = document.activeElement as HTMLElement | null;
  placePoint(anchorRef.value!, region.value!, e.clientX, e.clientY);
  open.value = true;
  await nextTick();
  update();
  panel.value
    ?.querySelector<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])')
    ?.focus({ preventScroll: true });
}

function onPanelKey(e: KeyboardEvent) {
  if (e.key === "Tab") {
    e.preventDefault();
    close();
  } else onMenuKey(e, panel.value);
}

let stop = () => {};
onMounted(() => (stop = listenForMenuRequests(region.value!)));
onBeforeUnmount(() => stop());
</script>

<template>
  <div ref="region" class="jl-context-menu" @contextmenu="onContextMenu">
    <slot name="trigger" />
    <span ref="anchorRef" class="jl-context-menu__point" aria-hidden="true" />
    <Teleport to="body">
      <div
        v-if="open"
        ref="panel"
        class="jl-menu__pop"
        role="menu"
        :aria-label="label"
        @contextmenu.prevent
        @keydown="onPanelKey"
      >
        <slot />
      </div>
    </Teleport>
  </div>
</template>

<style src="./context-menu.css"></style>
