<script setup lang="ts">
defineProps<{
  variant: 'success' | 'warning' | 'danger' | 'info'
  text: string
}>()

const colorMap = {
  success: 'bg-status-success/20 text-status-success',
  warning: 'bg-status-warning/20 text-status-warning',
  danger: 'bg-status-danger/20 text-status-danger',
  info: 'bg-accent-cyan/20 text-accent-cyan',
}
</script>

<template>
  <span
    class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
    :class="colorMap[variant]"
  >
    {{ text }}
  </span>
</template>
