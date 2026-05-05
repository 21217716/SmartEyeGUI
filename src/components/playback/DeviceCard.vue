<script setup lang="ts">
import { computed } from 'vue'
import { Video, Calendar, Clock } from 'lucide-vue-next'
import type { DeviceCardInfo } from '../../types'

const props = defineProps<{
  device: DeviceCardInfo
}>()

defineEmits<{
  click: [deviceId: string]
}>()

const fullName = computed(() => {
  const parts = [props.device.storeName, props.device.orgName, props.device.groupName, props.device.name]
  return parts.filter(Boolean).join('-')
})
</script>

<template>
  <div
    class="bg-bg-panel/60 backdrop-blur border border-border-glass rounded-lg p-3 cursor-pointer
           hover:bg-accent-cyan/5 hover:border-accent-cyan/30 transition-all duration-200"
    @click="$emit('click', device.id)"
  >
    <!-- Header: name + status -->
    <div class="flex items-center justify-between mb-2">
      <div class="flex items-center gap-2 min-w-0" :title="fullName">
        <Video :size="14" class="shrink-0 text-accent-cyan/70" />
        <span class="text-sm font-medium text-text-main truncate">{{ fullName }}</span>
      </div>
      <span
        class="shrink-0 text-[10px] px-1.5 py-0.5 rounded-full"
        :class="device.status === 'online'
          ? 'bg-green-500/15 text-green-400'
          : 'bg-red-500/15 text-red-400'"
      >
        {{ device.status === 'online' ? '在线' : '离线' }}
      </span>
    </div>

    <!-- Divider -->
    <div class="border-t border-border-glass/50 my-2" />

    <!-- Recording stats -->
    <div class="grid grid-cols-3 gap-2 text-center">
      <div>
        <div class="text-xs font-semibold text-accent-cyan">{{ device.recordingCount }}</div>
        <div class="text-[10px] text-text-muted/60">录像数</div>
      </div>
      <div>
        <Clock :size="12" class="mx-auto mb-0.5 text-text-muted/50" />
        <div class="text-[10px] text-text-muted/60" :title="device.earliestRecording">
          {{ device.earliestRecording !== '-' ? device.earliestRecording.slice(5, 10) : '-' }}
        </div>
      </div>
      <div>
        <Calendar :size="12" class="mx-auto mb-0.5 text-text-muted/50" />
        <div class="text-[10px] text-text-muted/60" :title="device.latestRecording">
          {{ device.latestRecording !== '-' ? device.latestRecording.slice(5, 10) : '-' }}
        </div>
      </div>
    </div>
  </div>
</template>
