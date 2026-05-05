<script setup lang="ts">
defineProps<{
  padding?: string
}>()
</script>

<template>
  <div
    class="bg-bg-panel backdrop-blur-xl border border-border-glass rounded-lg"
    :class="padding ?? 'p-4'"
  >
    <slot />
  </div>
</template>
