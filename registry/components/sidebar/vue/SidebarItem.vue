<script setup lang="ts">
import { inject, computed, type Ref } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    active?: boolean;
    badge?: string | number;
    href?: string;
    disabled?: boolean;
    title?: string;
  }>(),
  {
    label: "",
    active: false,
    badge: undefined,
    href: undefined,
    disabled: false,
    title: undefined,
  }
);

const ctx = inject<{ collapsed: Ref<boolean> }>("jlSidebar", { collapsed: { value: false } as Ref<boolean> });

const resolvedTitle = computed(() =>
  props.title != null ? props.title : ctx.collapsed.value && props.label ? props.label : undefined
);

// Capture phase, so a disabled item's click never reaches the listeners passed as attrs.
function onClickCapture(e: MouseEvent) {
  if (!props.disabled) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :type="href ? undefined : 'button'"
    :href="disabled ? undefined : href"
    :disabled="(!href && disabled) || undefined"
    class="jl-sidebar__item"
    :data-active="active || undefined"
    :aria-disabled="disabled || undefined"
    :aria-current="active ? 'page' : undefined"
    :title="resolvedTitle"
    @click.capture="onClickCapture"
  >
    <span v-if="$slots.icon" class="jl-sidebar__item-icon"><slot name="icon" /></span>
    <span class="jl-sidebar__item-label"><slot>{{ label }}</slot></span>
    <span v-if="badge != null" class="jl-sidebar__item-badge">{{ badge }}</span>
    <span v-if="$slots.trailing" class="jl-sidebar__item-trail"><slot name="trailing" /></span>
  </component>
</template>
