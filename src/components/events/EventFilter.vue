<script setup lang="ts">
import { ref } from 'vue'
import GlowButton from '../common/GlowButton.vue'

const filterDate = ref('')
const filterSource = ref('all')

const emit = defineEmits<{
  filter: [date: string, source: string]
}>()

function handleFilter() {
  emit('filter', filterDate.value, filterSource.value)
}
</script>

<template>
  <div class="flex items-center gap-3 flex-wrap">
    <input
      v-model="filterDate"
      type="date"
      class="bg-bg-component border border-border-glass rounded-lg px-3 py-2 text-sm text-text-main focus:outline-none focus:ring-1 focus:ring-accent-cyan/50"
    />

    <select
      v-model="filterSource"
      class="bg-bg-component border border-border-glass rounded-lg px-3 py-2 text-sm text-text-main focus:outline-none focus:ring-1 focus:ring-accent-cyan/50"
    >
      <option value="all">全部来源</option>
      <option value="ai">AI</option>
      <option value="manual">人工</option>
    </select>

    <GlowButton text="查询" @click="handleFilter" />
  </div>
</template>
