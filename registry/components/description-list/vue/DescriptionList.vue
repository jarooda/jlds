<script setup lang="ts">
withDefaults(
  defineProps<{
    /** `columns` lines values up beside the labels; `split` pushes them to the end of the row. */
    layout?: "columns" | "split";
  }>(),
  { layout: "columns" }
);
</script>

<template>
  <dl :class="['jl-dl', { 'jl-dl--split': layout === 'split' }]"><slot /></dl>
</template>

<style src="./description-list.css"></style>
