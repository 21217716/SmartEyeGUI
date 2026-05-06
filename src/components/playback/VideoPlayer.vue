<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Scissors, Camera, ZoomIn } from 'lucide-vue-next'

const props = defineProps<{
  cameraName: string
  currentTime: string
  isPlaying: boolean
}>()

const emit = defineEmits<{
  togglePlay: []
  snapshot: []
  clip: []
  zoom: []
}>()

const overlayVisible = ref(false)
let hideTimer: ReturnType<typeof setTimeout> | null = null

function showOverlay() {
  overlayVisible.value = true
  if (hideTimer) clearTimeout(hideTimer)
}

function hideOverlayDelayed() {
  hideTimer = setTimeout(() => {
    overlayVisible.value = false
  }, 300)
}

onMounted(() => {
  if (hideTimer) clearTimeout(hideTimer)
})
onUnmounted(() => {
  if (hideTimer) clearTimeout(hideTimer)
})
</script>

<template>
  <div
    class="relative flex-1 bg-black overflow-hidden select-none"
    @mouseenter="showOverlay"
    @mouseleave="hideOverlayDelayed"
  >
    <!-- Empty state -->
    <div v-if="!cameraName" class="absolute inset-0 flex flex-col items-center justify-center">
      <Camera :size="48" class="text-white/15 mb-3" />
      <span class="text-sm text-white/25">请选择设备并检索录像</span>
    </div>

    <!-- Simulated video feed -->
    <div v-else class="absolute inset-0">
      <div class="absolute inset-0 bg-gradient-to-br from-bg-video-from via-bg-video-via to-bg-video-to" />
      <div
        class="absolute inset-0 opacity-[0.03]"
        style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34,211,238,0.15) 2px, rgba(34,211,238,0.15) 4px);"
      />
    </div>

    <!-- OSD overlay -->
    <div v-if="cameraName" class="absolute top-4 left-4 z-20 pointer-events-none">
      <div class="text-white/80 text-sm font-mono font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {{ cameraName }}
      </div>
      <div class="text-accent-cyan/90 text-xs font-mono mt-0.5 tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {{ currentTime }}
      </div>
    </div>

    <!-- Play indicator -->
    <div v-if="isPlaying && cameraName" class="absolute top-4 right-4 z-20 pointer-events-none flex items-center gap-1.5">
      <span class="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
      <span class="text-xs text-white/60 font-mono">REC</span>
    </div>

    <!-- Interaction overlay -->
    <transition name="overlay-fade">
      <div
        v-if="overlayVisible && cameraName"
        class="absolute inset-0 z-10 flex items-center justify-center bg-black/40 transition-opacity duration-200"
      >
        <div class="flex items-center gap-3">
          <button
            class="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white/80 text-sm
                   hover:bg-accent-cyan/20 hover:text-accent-cyan transition-all duration-150 backdrop-blur-sm"
            @click="emit('clip')"
            @mouseenter="showOverlay"
          >
            <Scissors :size="14" />
            <span>区间剪辑</span>
          </button>
          <button
            class="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white/80 text-sm
                   hover:bg-accent-cyan/20 hover:text-accent-cyan transition-all duration-150 backdrop-blur-sm"
            @click="emit('snapshot')"
            @mouseenter="showOverlay"
          >
            <Camera :size="14" />
            <span>瞬间抓拍</span>
          </button>
          <button
            class="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white/80 text-sm
                   hover:bg-accent-cyan/20 hover:text-accent-cyan transition-all duration-150 backdrop-blur-sm"
            @click="emit('zoom')"
            @mouseenter="showOverlay"
          >
            <ZoomIn :size="14" />
            <span>局部放大</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: opacity 0.2s ease;
}
.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}
</style>
