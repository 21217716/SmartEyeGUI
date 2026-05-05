<script setup lang="ts">
import { computed } from 'vue'
import { useDevicesStore } from '../stores/devices'
import { useVideoStore } from '../stores/video'
import { ChevronLeft, ChevronRight, Monitor, RefreshCw } from 'lucide-vue-next'
import VideoCell from '../components/video/VideoCell.vue'
import type { GridMode } from '../types'

const devicesStore = useDevicesStore()
const videoStore = useVideoStore()

const gridModes: GridMode[] = [4, 6, 9]

const gridCols = computed(() => {
  if (videoStore.gridMode === 4) return 2
  if (videoStore.gridMode === 6) return 3
  return 3
})

const gridRows = computed(() => {
  if (videoStore.gridMode === 4) return 2
  if (videoStore.gridMode === 6) return 2
  return 3
})

const cellCount = computed(() => videoStore.gridMode)

const offlineCount = computed(() => devicesStore.totalCount - devicesStore.onlineCount)
</script>

<template>
  <div class="flex flex-col h-full p-3 gap-3">
    <!-- Toolbar -->
    <div class="grid grid-cols-3 items-center shrink-0">
      <!-- Left: device stats -->
      <div class="flex items-center gap-3 text-sm">
        <div class="flex items-center gap-2">
          <Monitor :size="16" class="text-accent-cyan" />
          <span class="text-text-muted">设备总数:</span>
          <span class="font-mono text-text-main font-medium">{{ devicesStore.totalCount }}</span>
        </div>
        <div class="flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-status-success" />
          <span class="text-text-muted">在线:</span>
          <span class="font-mono text-status-success font-medium">{{ devicesStore.onlineCount }}</span>
        </div>
        <div class="flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-status-danger" />
          <span class="text-text-muted">离线:</span>
          <span class="font-mono text-status-danger font-medium">{{ offlineCount }}</span>
        </div>
      </div>

      <!-- Center: pagination + auto play -->
      <div class="flex justify-center">
        <div v-if="videoStore.pageInfo" class="flex items-center gap-2 text-sm">
          <RefreshCw :size="13" class="text-text-muted" />
          <span class="text-xs text-text-muted">翻页</span>
          <button
            class="w-6 h-6 flex items-center justify-center rounded-md text-text-muted hover:text-text-main hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            :disabled="videoStore.currentPage <= 1"
            @click="videoStore.prevPage()"
          >
            <ChevronLeft :size="16" />
          </button>
          <span class="font-mono text-xs text-text-muted">
            {{ videoStore.pageInfo.current }} / {{ videoStore.pageInfo.total }}
          </span>
          <button
            class="w-6 h-6 flex items-center justify-center rounded-md text-text-muted hover:text-text-main hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            :disabled="videoStore.currentPage >= videoStore.pageInfo.total"
            @click="videoStore.nextPage()"
          >
            <ChevronRight :size="16" />
          </button>
          <span class="text-[10px] text-text-muted/60">共 {{ videoStore.pageInfo.count }} 路</span>

          <!-- Auto play toggle -->
          <div class="flex items-center gap-2 ml-2 pl-3 border-l border-border-glass">
            <span class="text-xs text-text-muted">自动轮播</span>
            <button
              class="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none"
              :class="videoStore.autoPlay ? 'bg-accent-cyan' : 'bg-bg-component'"
              role="switch"
              :aria-checked="videoStore.autoPlay"
              @click="videoStore.toggleAutoPlay()"
            >
              <span
                class="pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200"
                :class="videoStore.autoPlay ? 'translate-x-4' : 'translate-x-0'"
              />
            </button>
          </div>
        </div>
      </div>

      <!-- Right: grid mode selector -->
      <div class="flex items-center justify-end gap-1.5">
        <span class="text-xs text-text-muted">宫格</span>
          <div class="flex items-center gap-1 bg-bg-component/50 rounded-lg p-1">
            <button
              v-for="mode in gridModes"
              :key="mode"
              class="w-9 h-8 rounded-md flex items-center justify-center gap-1 text-xs font-mono font-medium transition-all duration-200"
              :class="videoStore.gridMode === mode
                ? 'bg-accent-cyan text-bg-base shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                : 'text-text-muted hover:text-text-main hover:bg-white/5'"
              @click="videoStore.setGridMode(mode)"
            >
              <svg v-if="mode === 4" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <rect x="0" y="0" width="6" height="6" rx="1" />
                <rect x="8" y="0" width="6" height="6" rx="1" />
                <rect x="0" y="8" width="6" height="6" rx="1" />
                <rect x="8" y="8" width="6" height="6" rx="1" />
              </svg>
              <svg v-else-if="mode === 6" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <rect x="0" y="0" width="3.5" height="6" rx="0.5" />
                <rect x="5.25" y="0" width="3.5" height="6" rx="0.5" />
                <rect x="10.5" y="0" width="3.5" height="6" rx="0.5" />
                <rect x="0" y="8" width="3.5" height="6" rx="0.5" />
                <rect x="5.25" y="8" width="3.5" height="6" rx="0.5" />
                <rect x="10.5" y="8" width="3.5" height="6" rx="0.5" />
              </svg>
              <svg v-else width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <rect x="0" y="0" width="3.5" height="3.5" rx="0.5" />
                <rect x="5.25" y="0" width="3.5" height="3.5" rx="0.5" />
                <rect x="10.5" y="0" width="3.5" height="3.5" rx="0.5" />
                <rect x="0" y="5.25" width="3.5" height="3.5" rx="0.5" />
                <rect x="5.25" y="5.25" width="3.5" height="3.5" rx="0.5" />
                <rect x="10.5" y="5.25" width="3.5" height="3.5" rx="0.5" />
                <rect x="0" y="10.5" width="3.5" height="3.5" rx="0.5" />
                <rect x="5.25" y="10.5" width="3.5" height="3.5" rx="0.5" />
                <rect x="10.5" y="10.5" width="3.5" height="3.5" rx="0.5" />
              </svg>
              <span>{{ mode }}</span>
            </button>
          </div>
      </div>
    </div>

    <!-- Video Grid -->
    <div
      class="flex-1 grid gap-2"
      :style="{
        gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
        gridTemplateRows: `repeat(${gridRows}, 1fr)`,
      }"
    >
      <VideoCell
        v-for="i in cellCount"
        :key="i"
        :cell-index="i - 1"
      />
    </div>
  </div>
</template>
