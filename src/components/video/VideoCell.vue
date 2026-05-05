<script setup lang="ts">
import { computed, ref } from 'vue'
import { Camera, VideoOff, X } from 'lucide-vue-next'
import { useVideoStore } from '../../stores/video'

const props = defineProps<{
  cellIndex: number
}>()

const videoStore = useVideoStore()
const isHovered = ref(false)

const cell = computed(() => videoStore.cells.get(props.cellIndex))
const isActive = computed(() => videoStore.activeCellIndex === props.cellIndex)
const isFullscreen = computed(() => videoStore.fullscreenCell === props.cellIndex)
const isOnline = computed(() => cell.value?.status === 'online')

function handleClick() {
  videoStore.setActiveCell(props.cellIndex)
}

function handleDblClick() {
  if (cell.value && isOnline.value) {
    videoStore.toggleFullscreen(props.cellIndex)
  }
}

function closeFullscreen() {
  videoStore.toggleFullscreen(props.cellIndex)
}
</script>

<template>
  <div
    class="relative rounded-lg overflow-hidden transition-all duration-300 cursor-pointer"
    :class="[
      isActive ? 'ring-1 ring-accent-cyan/50 shadow-[0_0_12px_rgba(34,211,238,0.2)]' : 'ring-1 ring-border-glass',
    ]"
    @click="handleClick"
    @dblclick="handleDblClick"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Empty state -->
    <div v-if="!cell" class="w-full h-full flex flex-col items-center justify-center bg-bg-component/50 border border-dashed border-border-glass rounded-lg">
      <Camera :size="24" class="text-text-muted/40 mb-2" />
      <span class="text-xs text-text-muted/60">等待分配</span>
    </div>

    <!-- Online state -->
    <div v-else-if="isOnline" class="w-full h-full relative bg-bg-component rounded-lg">
      <div class="absolute inset-0 bg-gradient-to-br from-bg-component via-bg-base to-bg-component opacity-80" />
      <div class="absolute inset-0" style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34,211,238,0.03) 2px, rgba(34,211,238,0.03) 4px);" />

      <div class="absolute top-0 left-0 right-0 flex items-center justify-between px-3 py-2 bg-gradient-to-b from-black/40 to-transparent">
        <span class="text-xs font-medium text-text-main truncate">{{ cell.cameraName }}</span>
        <div class="flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
          <span class="text-[10px] text-status-success font-mono">LIVE</span>
        </div>
      </div>

      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span class="text-xs text-text-muted/30 font-mono">{{ cell.cameraId }}</span>
      </div>
    </div>

    <!-- Offline state -->
    <div v-else class="w-full h-full relative bg-bg-component/30 rounded-lg">
      <div class="absolute inset-0 bg-gradient-to-br from-bg-base/80 via-bg-component/40 to-bg-base/80" />

      <div class="absolute top-0 left-0 right-0 flex items-center justify-between px-3 py-2 bg-gradient-to-b from-black/30 to-transparent">
        <span class="text-xs font-medium text-text-muted truncate">{{ cell.cameraName }}</span>
        <div class="flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-status-danger" />
          <span class="text-[10px] text-status-danger font-mono">OFFLINE</span>
        </div>
      </div>

      <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <VideoOff :size="20" class="text-text-muted/30 mb-1" />
        <span class="text-[10px] text-text-muted/40">设备离线</span>
      </div>
    </div>

    <!-- Hover overlay -->
    <transition name="fade">
      <div
        v-if="isHovered && cell && isOnline"
        class="absolute bottom-0 left-0 right-0 flex items-center justify-center py-2.5 bg-gradient-to-t from-black/60 to-transparent"
      >
        <button
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent-cyan/20 text-accent-cyan text-xs font-medium hover:bg-accent-cyan/30 transition-colors"
          @click.stop
        >
          <Camera :size="14" />
          抓拍
        </button>
      </div>
    </transition>
  </div>

  <!-- Fullscreen popup via teleport -->
  <teleport to="body">
    <transition name="modal">
      <div
        v-if="isFullscreen && cell"
        class="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center"
        @click="closeFullscreen"
      >
        <div
          class="relative w-[90vw] h-[85vh] rounded-lg overflow-hidden border border-border-glass shadow-2xl"
          @click.stop
        >
          <div class="absolute inset-0 bg-gradient-to-br from-bg-component via-bg-base to-bg-component opacity-80" />
          <div class="absolute inset-0" style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34,211,238,0.03) 2px, rgba(34,211,238,0.03) 4px);" />

          <!-- Top bar -->
          <div class="absolute top-0 left-0 right-0 flex items-center justify-between px-5 py-3 bg-gradient-to-b from-black/50 to-transparent z-10">
            <div class="flex items-center gap-2">
              <template v-if="isOnline">
                <span class="w-2 h-2 rounded-full bg-status-success animate-pulse" />
                <span class="text-sm font-medium text-text-main">{{ cell.cameraName }}</span>
                <span class="text-xs text-status-success font-mono ml-2">LIVE</span>
              </template>
              <template v-else>
                <span class="w-2 h-2 rounded-full bg-status-danger" />
                <span class="text-sm font-medium text-text-muted">{{ cell.cameraName }}</span>
                <span class="text-xs text-status-danger font-mono ml-2">OFFLINE</span>
              </template>
            </div>
            <button
              class="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-black/60 border border-border-glass text-text-muted hover:text-text-main hover:bg-black/80 transition-colors"
              @click="closeFullscreen"
            >
              <X :size="14" />
              <span class="text-xs">关闭</span>
            </button>
          </div>

          <!-- Center: online watermark or offline notice -->
          <div v-if="isOnline" class="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span class="text-sm text-text-muted/30 font-mono">{{ cell.cameraId }}</span>
          </div>
          <div v-else class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <VideoOff :size="32" class="text-text-muted/30 mb-2" />
            <span class="text-sm text-text-muted/40">设备离线</span>
          </div>

          <!-- Bottom: snapshot button (online only) -->
          <div v-if="isOnline" class="absolute bottom-0 left-0 right-0 flex items-center justify-center py-3 bg-gradient-to-t from-black/60 to-transparent z-10">
            <button
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent-cyan/20 text-accent-cyan text-xs font-medium hover:bg-accent-cyan/30 transition-colors"
            >
              <Camera :size="14" />
              抓拍
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
