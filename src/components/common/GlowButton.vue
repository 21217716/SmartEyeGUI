<script setup lang="ts">
defineProps<{
  text: string
}>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    class="bg-accent-cyan text-bg-base font-semibold rounded-lg px-4 py-2 text-sm
           hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-shadow duration-200
           active:scale-95 transition-transform"
    @click="$emit('click')"
  >
    {{ text }}
  </button>
</template>
