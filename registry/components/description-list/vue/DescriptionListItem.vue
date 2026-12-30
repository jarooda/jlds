<script setup lang="ts">
defineProps<{ label?: string }>();
</script>

<template>
  <div class="jl-dl__row">
    <dt class="jl-dl__label"><slot name="label">{{ label }}</slot></dt>
    <dd class="jl-dl__value"><slot /></dd>
  </div>
</template>

<style src="./description-list.css"></style>
