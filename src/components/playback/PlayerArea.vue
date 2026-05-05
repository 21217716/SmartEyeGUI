<script setup lang="ts">
import { Camera, Play, Pause, SkipBack, SkipForward } from 'lucide-vue-next'

defineProps<{
  cameraName: string
  isPlaying: boolean
}>()

const emit = defineEmits<{
  togglePlay: []
  snapshot: []
}>()
</script>

<template>
  <div class="flex-1 relative rounded-lg overflow-hidden bg-bg-component border border-border-glass">
    <!-- Empty state -->
    <div v-if="!cameraName" class="w-full h-full flex flex-col items-center justify-center">
      <Camera :size="40" class="text-text-muted/30 mb-3" />
      <span class="text-sm text-text-muted/50">请选择摄像头并检索录像</span>
    </div>

    <!-- Playing state -->
    <div v-else class="w-full h-full relative">
      <!-- Simulated video background -->
      <div class="absolute inset-0 bg-gradient-to-br from-bg-component via-bg-base/80 to-bg-component" />
      <div class="absolute inset-0" style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34,211,238,0.03) 2px, rgba(34,211,238,0.03) 4px);" />

      <!-- Center: camera name + play indicator -->
      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <span class="text-sm text-text-muted/40 font-mono mb-2">{{ cameraName }}</span>
        <div v-if="isPlaying" class="flex items-center gap-1">
          <span class="w-2 h-2 rounded-full bg-status-success animate-pulse" />
          <span class="text-xs text-status-success font-mono">播放中</span>
        </div>
      </div>

      <!-- Snapshot button -->
      <button
        class="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-md bg-black/40 text-text-muted hover:text-accent-cyan transition-colors"
        @click="$emit('snapshot')"
      >
        <Camera :size="16" />
      </button>

      <!-- Playback controls -->
      <div class="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-4 py-3 bg-gradient-to-t from-black/60 to-transparent">
        <button class="w-8 h-8 flex items-center justify-center rounded-full text-text-muted hover:text-text-main transition-colors" @click="$emit('togglePlay')">
          <SkipBack :size="16" />
        </button>
        <button
          class="w-10 h-10 flex items-center justify-center rounded-full bg-accent-cyan/20 text-accent-cyan hover:bg-accent-cyan/30 transition-colors"
          @click="$emit('togglePlay')"
        >
          <Pause v-if="isPlaying" :size="18" />
          <Play v-else :size="18" />
        </button>
        <button class="w-8 h-8 flex items-center justify-center rounded-full text-text-muted hover:text-text-main transition-colors" @click="$emit('togglePlay')">
          <SkipForward :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>
