<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    /** Text after the row's content. Use the slot for a Badge or a control. */
    trailing?: string | number;
    align?: "center" | "start";
    /** For a wide control in `trailing`: it moves below the text on phones. */
    stack?: boolean;
    /** Makes the whole row a link. */
    href?: string;
    /** Only applies when the row is a link or a button. */
    disabled?: boolean;
  }>(),
  {
    title: undefined,
    description: undefined,
    trailing: undefined,
    align: "center",
    stack: false,
    href: undefined,
    disabled: false,
  }
);

// Capture phase, so a disabled link's click never reaches the listeners passed as attrs.
function onClickCapture(e: MouseEvent) {
  if (!props.disabled || !props.href) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}
</script>

<template>
  <component
    :is="href ? 'a' : $attrs.onClick ? 'button' : 'div'"
    :type="!href && $attrs.onClick ? 'button' : undefined"
    :href="disabled ? undefined : href"
    :disabled="(!href && $attrs.onClick && disabled) || undefined"
    :aria-disabled="((href || $attrs.onClick) && disabled) || undefined"
    :class="[
      'jl-item',
      {
        'jl-item--interactive': href || $attrs.onClick,
        'jl-item--start': align === 'start',
        'jl-item--stack': stack,
      },
    ]"
    @click.capture="onClickCapture"
  >
    <span v-if="$slots.media" class="jl-item__media"><slot name="media" /></span>
    <span class="jl-item__body">
      <span v-if="title != null || $slots.title" class="jl-item__title"><slot name="title">{{ title }}</slot></span>
      <span v-if="description != null || $slots.description" class="jl-item__desc"><slot name="description">{{ description }}</slot></span>
      <slot />
    </span>
    <span v-if="trailing != null || $slots.trailing" class="jl-item__trailing"><slot name="trailing">{{ trailing }}</slot></span>
  </component>
</template>

<style src="./item.css"></style>
