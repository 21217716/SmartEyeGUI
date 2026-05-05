<script setup lang="ts">
import { computed } from 'vue'
import { useDevicesStore } from '../../stores/devices'
import DeviceCard from './DeviceCard.vue'

const devicesStore = useDevicesStore()

const devices = computed(() => {
  const node = devicesStore.selectedStoreNode
  if (!node || node.type === 'camera') return []
  return devicesStore.getDevicesUnderNode(node)
})

const title = computed(() => {
  const node = devicesStore.selectedStoreNode
  if (!node) return ''
  const typeLabel: Record<string, string> = { org: '公司', store: '门店', group: '设备组' }
  return `${typeLabel[node.type] ?? ''}: ${node.name}`
})

const emit = defineEmits<{
  selectDevice: [deviceId: string]
}>()
</script>

<template>
  <div
    v-if="devices.length > 0"
    class="shrink-0 flex flex-col w-[320px] bg-bg-panel/40 backdrop-blur border-r border-border-glass"
  >
    <!-- Header -->
    <div class="shrink-0 px-3 py-2 border-b border-border-glass">
      <h3 class="text-sm font-semibold text-text-main truncate">{{ title }}</h3>
      <span class="text-[11px] text-text-muted">共 {{ devices.length }} 个设备</span>
    </div>

    <!-- Cards -->
    <div class="flex-1 overflow-y-auto p-2 space-y-2">
      <DeviceCard
        v-for="device in devices"
        :key="device.id"
        :device="device"
        @click="emit('selectDevice', $event)"
      />
    </div>
  </div>
</template>
