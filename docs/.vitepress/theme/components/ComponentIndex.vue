<script setup lang="ts">
import { data as components } from '../components.data'
</script>

<template>
  <ul class="component-index">
    <li v-for="c in components" :key="c.link">
      <a :href="c.link">{{ c.text }}</a>
    </li>
  </ul>
</template>

<style scoped>
.component-index {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 8px 16px;
  padding: 0;
  list-style: none;
}
.component-index li {
  margin: 0;
}
</style>
