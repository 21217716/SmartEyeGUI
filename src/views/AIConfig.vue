<script setup lang="ts">
import { ref } from 'vue'
import GlassPanel from '../components/common/GlassPanel.vue'
import GlowButton from '../components/common/GlowButton.vue'
import TargetSelector from '../components/ai/TargetSelector.vue'
import ModelCheckboxes from '../components/ai/ModelCheckboxes.vue'

const showSuccess = ref(false)

function handleSubmit() {
  showSuccess.value = true
  setTimeout(() => {
    showSuccess.value = false
  }, 2000)
}
</script>

<template>
  <div class="flex items-center justify-center h-full p-6">
    <GlassPanel padding="p-6" class="w-full max-w-xl">
      <h2 class="text-lg font-semibold text-text-main mb-6">AI 算法调度配置</h2>

      <div class="space-y-5">
        <TargetSelector />
        <ModelCheckboxes />

        <div class="pt-2">
          <GlowButton text="下发配置至边缘网关" @click="handleSubmit" />
        </div>
      </div>

      <!-- Success toast -->
      <transition name="fade">
        <div
          v-if="showSuccess"
          class="mt-4 flex items-center gap-2 px-4 py-3 rounded-lg bg-status-success/10 border border-status-success/30"
        >
          <span class="w-2 h-2 rounded-full bg-status-success" />
          <span class="text-sm text-status-success">配置已成功下发至边缘网关</span>
        </div>
      </transition>
    </GlassPanel>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
