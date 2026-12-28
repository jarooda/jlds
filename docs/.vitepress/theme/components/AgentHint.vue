<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { page } = useData()

// The build writes a plain-Markdown copy of each page beside its HTML
// (scripts/gen-llms.mjs --pages). Absolute URLs, so fetch tools can follow them.
const HOST = 'https://jlds.jaluwibowo.id'
const mdUrl = computed(() => `${HOST}/${page.value.relativePath}`)
</script>

<template>
  <p class="agent-hint">
    <a :href="mdUrl" target="_blank" rel="noopener">View as Markdown</a>
    <span aria-hidden="true"> · </span>
    AI agents: start with
    <a :href="`${HOST}/llms.txt`" target="_blank" rel="noopener">llms.txt</a>
    for all components and UI rules
  </p>
</template>

<style scoped>
.agent-hint {
  margin-bottom: 16px;
  font-size: 12px;
  line-height: 20px;
  color: var(--vp-c-text-2);
}
.agent-hint a {
  color: var(--vp-c-brand-1);
}
.agent-hint a:hover {
  text-decoration: underline;
}
</style>
