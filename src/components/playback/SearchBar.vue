<script setup lang="ts">
import { ref } from 'vue'
import { useDevicesStore } from '../../stores/devices'
import GlowButton from '../common/GlowButton.vue'

const devicesStore = useDevicesStore()

const selectedCamera = ref('')
const startTime = ref('')
const endTime = ref('')

const emit = defineEmits<{
  search: [cameraId: string, start: string, end: string]
}>()

function handleSearch() {
  emit('search', selectedCamera.value, startTime.value, endTime.value)
}
</script>

<template>
  <div class="flex items-center gap-3 flex-wrap">
    <select
      v-model="selectedCamera"
      class="bg-bg-component border border-border-glass rounded-lg px-3 py-2 text-sm text-text-main focus:outline-none focus:ring-1 focus:ring-accent-cyan/50"
    >
      <option value="" disabled>选择摄像头</option>
      <option v-for="cam in devicesStore.allCameras" :key="cam.id" :value="cam.id">
        {{ cam.name }}
      </option>
    </select>

    <input
      v-model="startTime"
      type="datetime-local"
      class="bg-bg-component border border-border-glass rounded-lg px-3 py-2 text-sm text-text-main focus:outline-none focus:ring-1 focus:ring-accent-cyan/50"
    />
    <span class="text-text-muted text-sm">至</span>
    <input
      v-model="endTime"
      type="datetime-local"
      class="bg-bg-component border border-border-glass rounded-lg px-3 py-2 text-sm text-text-main focus:outline-none focus:ring-1 focus:ring-accent-cyan/50"
    />

    <GlowButton text="检索录像" @click="handleSearch" />
  </div>
</template>
