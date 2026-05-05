<script setup lang="ts">
import { ref, computed } from 'vue'
import { useDevicesStore } from '../../stores/devices'
import { Search, AlertTriangle, ChevronDown } from 'lucide-vue-next'
import { mockEvents } from '../../mock/data'
import type { AlarmEvent } from '../../types'

const props = defineProps<{
  selectedDeviceId: string
}>()

const emit = defineEmits<{
  search: [deviceId: string, date: string]
  selectEvent: [timestamp: string]
}>()

const devicesStore = useDevicesStore()

const selectedDevice = ref(props.selectedDeviceId || '')
const selectedDate = ref('')

const cameraOptions = computed(() => devicesStore.allCameras)

const severityIcon = (severity: AlarmEvent['severity']) => severity === 'danger' ? 'text-red-400' : 'text-yellow-400'
const sourceLabel = (source: AlarmEvent['source']) => source === 'ai' ? 'AI' : '人工'

function handleSearch() {
  if (selectedDevice.value) {
    emit('search', selectedDevice.value, selectedDate.value)
  }
}

function handleEventClick(event: AlarmEvent) {
  emit('selectEvent', event.timestamp)
}
</script>

<template>
  <div class="shrink-0 w-[320px] flex flex-col h-full bg-bg-panel/60 backdrop-blur-xl border-l border-border-glass">
    <!-- Search form -->
    <div class="shrink-0 p-3 border-b border-border-glass/50 space-y-2">
      <h3 class="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">检索条件</h3>

      <!-- Device selector -->
      <div class="relative">
        <select
          v-model="selectedDevice"
          class="w-full appearance-none bg-bg-component/80 border border-border-glass rounded-lg px-3 py-2 pr-8 text-sm text-text-main
                 focus:outline-none focus:ring-1 focus:ring-accent-cyan/40 focus:border-accent-cyan/40 transition-colors"
        >
          <option value="" disabled>选择设备</option>
          <option v-for="cam in cameraOptions" :key="cam.id" :value="cam.id">
            {{ cam.name }}
          </option>
        </select>
        <ChevronDown :size="14" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted/50 pointer-events-none" />
      </div>

      <!-- Date picker -->
      <input
        v-model="selectedDate"
        type="date"
        class="w-full bg-bg-component/80 border border-border-glass rounded-lg px-3 py-2 text-sm text-text-main
               focus:outline-none focus:ring-1 focus:ring-accent-cyan/40 focus:border-accent-cyan/40 transition-colors"
      />

      <!-- Search button -->
      <button
        class="w-full flex items-center justify-center gap-1.5 bg-accent-cyan/15 text-accent-cyan text-sm font-medium
               rounded-lg py-2 hover:bg-accent-cyan/25 transition-colors"
        @click="handleSearch"
      >
        <Search :size="14" />
        <span>检索录像</span>
      </button>
    </div>

    <!-- Event list header -->
    <div class="shrink-0 px-3 py-2 flex items-center justify-between border-b border-border-glass/30">
      <h3 class="text-xs font-semibold text-text-muted uppercase tracking-wider">事件切片</h3>
      <span class="text-[10px] text-text-muted/50">{{ mockEvents.length }} 条</span>
    </div>

    <!-- Event list -->
    <div class="flex-1 overflow-y-auto">
      <div
        v-for="event in mockEvents"
        :key="event.eventId"
        class="px-3 py-2.5 border-b border-border-glass/20 cursor-pointer
               hover:bg-accent-cyan/5 transition-colors duration-150"
        @click="handleEventClick(event)"
      >
        <div class="flex items-start gap-2">
          <AlertTriangle :size="13" class="shrink-0 mt-0.5" :class="severityIcon(event.severity)" />
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-medium text-text-main truncate">{{ event.eventType }}</span>
              <span
                class="shrink-0 text-[10px] px-1.5 py-0.5 rounded"
                :class="event.source === 'ai'
                  ? 'bg-accent-cyan/10 text-accent-cyan'
                  : 'bg-white/10 text-text-muted'"
              >
                {{ sourceLabel(event.source) }}
              </span>
            </div>
            <div class="text-[11px] text-text-muted mt-0.5">{{ event.location }}</div>
            <div class="text-[10px] text-text-muted/50 font-mono mt-0.5 tabular-nums">{{ event.timestamp }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
