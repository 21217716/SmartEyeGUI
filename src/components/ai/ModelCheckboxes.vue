<script setup lang="ts">
import { ref } from 'vue'
import { mockAIModels } from '../../mock/data'

const models = ref(mockAIModels.map(m => ({ ...m })))

function toggleAll(checked: boolean) {
  for (const m of models.value) {
    m.enabled = checked
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-3">
      <label class="text-xs text-text-muted">模型挂载</label>
      <div class="flex gap-2">
        <button
          class="text-xs text-accent-cyan hover:underline"
          @click="toggleAll(true)"
        >全选</button>
        <button
          class="text-xs text-text-muted hover:text-text-main"
          @click="toggleAll(false)"
        >取消全选</button>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-2">
      <label
        v-for="model in models"
        :key="model.id"
        class="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border cursor-pointer transition-all duration-200"
        :class="model.enabled
          ? 'bg-accent-cyan/10 border-accent-cyan/30 text-accent-cyan'
          : 'bg-bg-component/50 border-border-glass text-text-muted hover:border-border-glass/80'"
      >
        <div
          class="w-4 h-4 rounded border-2 flex items-center justify-center transition-colors"
          :class="model.enabled ? 'bg-accent-cyan border-accent-cyan' : 'border-text-muted/30'"
        >
          <svg v-if="model.enabled" class="w-2.5 h-2.5 text-bg-base" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <input
          type="checkbox"
          :checked="model.enabled"
          class="sr-only"
          @change="model.enabled = !model.enabled"
        />
        <span class="text-sm">{{ model.name }}</span>
      </label>
    </div>
  </div>
</template>
