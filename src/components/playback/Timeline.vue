<script setup lang="ts">
import { ref } from 'vue'
import { mockTimelineSegments } from '../../mock/data'

const segments = mockTimelineSegments
const playheadPos = ref(30)

function handleClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  playheadPos.value = ((e.clientX - rect.left) / rect.width) * 100
}
</script>

<template>
  <div class="h-16 bg-bg-component/50 rounded-lg border border-border-glass relative overflow-hidden" @click="handleClick">
    <!-- Time segments -->
    <div class="absolute inset-x-0 top-0 bottom-5 flex">
      <template v-for="(seg, i) in segments" :key="i">
        <div
          class="h-full"
          :class="seg.type === 'normal' ? 'bg-accent-cyan/20' : 'bg-status-danger/30'"
          :style="{ width: `${seg.end - seg.start}%` }"
        />
      </template>
    </div>

    <!-- Playhead -->
    <div
      class="absolute top-0 bottom-5 w-0.5 bg-accent-cyan shadow-[0_0_6px_rgba(34,211,238,0.6)] z-10 transition-all duration-100"
      :style="{ left: `${playheadPos}%` }"
    >
      <div class="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent-cyan rounded-full" />
    </div>

    <!-- Time labels -->
    <div class="absolute bottom-0 inset-x-0 h-5 flex justify-between px-2 text-[10px] text-text-muted font-mono items-center">
      <span>00:00</span>
      <span>04:00</span>
      <span>08:00</span>
      <span>12:00</span>
      <span>16:00</span>
      <span>20:00</span>
      <span>24:00</span>
    </div>
  </div>
</template>
