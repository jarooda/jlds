<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Underline on hover only. For links that stand alone, not inside a sentence. */
    quiet?: boolean;
    /** Opens in a new tab and shows an arrow. */
    external?: boolean;
    /** What screen readers hear for the arrow. */
    externalLabel?: string;
  }>(),
  { quiet: false, external: false, externalLabel: "(opens in a new tab)" }
);
</script>

<template>
  <a
    :class="['jl-link', { 'jl-link--quiet': quiet }]"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
  >
    <slot />
    <svg v-if="external" class="jl-link__icon" viewBox="0 0 24 24" fill="none" role="img" :aria-label="externalLabel"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
  </a>
</template>

<style src="./link.css"></style>
