<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import {
  Rewind, Play, Pause, FastForward, ChevronRight,
  ZoomIn, ZoomOut, Download
} from 'lucide-vue-next'
import { mockTimelineSegments } from '../../mock/data'
import type { TimelineSegment } from '../../types'

const props = defineProps<{
  currentTime: number
  isPlaying: boolean
  zoom: number
  scrollOffset: number
  segments?: TimelineSegment[]
}>()

const emit = defineEmits<{
  seek: [time: number]
  togglePlay: []
  speedUp: []
  slowDown: []
  nextFrame: []
  zoomIn: []
  zoomOut: []
  exportClip: []
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const segments = props.segments ?? mockTimelineSegments

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const displayTime = () => formatTime(props.currentTime)

const totalSeconds = 86400

function drawCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return

  const dpr = window.devicePixelRatio || 1
  const rect = canvas.getBoundingClientRect()
  canvas.width = rect.width * dpr
  canvas.height = rect.height * dpr

  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(dpr, dpr)

  const cs = getComputedStyle(document.documentElement)
  const accentCyan = cs.getPropertyValue('--color-accent-cyan').trim()
  const statusDanger = cs.getPropertyValue('--color-status-danger').trim()
  const textMain = cs.getPropertyValue('--color-text-main').trim()

  const w = rect.width
  const trackH = 28
  const trackY = 4

  ctx.clearRect(0, 0, w, rect.height)

  const visibleWidth = totalSeconds / props.zoom
  const startSec = props.scrollOffset
  const pxPerSec = w / visibleWidth

  // Draw segments
  for (const seg of segments) {
    const segStart = seg.start * (totalSeconds / 100)
    const segEnd = seg.end * (totalSeconds / 100)
    const x1 = (segStart - startSec) * pxPerSec
    const x2 = (segEnd - startSec) * pxPerSec

    if (x2 < 0 || x1 > w) continue

    ctx.fillStyle = seg.type === 'normal' ? `${accentCyan}59` : `${statusDanger}73`
    ctx.beginPath()
    const radius = 3
    const sx = Math.max(0, x1)
    const ex = Math.min(w, x2)
    const sw = ex - sx
    if (sw <= 0) continue
    ctx.roundRect(sx, trackY, sw, trackH, radius)
    ctx.fill()
  }

  // Draw ruler ticks
  const rulerY = trackY + trackH + 4
  ctx.fillStyle = `${textMain}4d`
  ctx.font = '10px ui-monospace, monospace'
  ctx.textAlign = 'center'

  let tickInterval = 3600 // 1 hour
  if (props.zoom >= 4) tickInterval = 1800
  if (props.zoom >= 8) tickInterval = 900
  if (props.zoom < 1) tickInterval = 7200

  const firstTick = Math.floor(startSec / tickInterval) * tickInterval
  for (let t = firstTick; t < startSec + visibleWidth; t += tickInterval) {
    const x = (t - startSec) * pxPerSec
    if (x < -20 || x > w + 20) continue

    ctx.strokeStyle = `${textMain}1f`
    ctx.beginPath()
    ctx.moveTo(x, rulerY)
    ctx.lineTo(x, rulerY + 6)
    ctx.stroke()

    const label = formatTime(t)
    ctx.fillText(label, x, rulerY + 16)
  }

  // Draw cursor
  const cursorX = (props.currentTime - startSec) * pxPerSec
  if (cursorX >= 0 && cursorX <= w) {
    ctx.shadowColor = `${textMain}99`
    ctx.shadowBlur = 8
    ctx.strokeStyle = textMain
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(cursorX, 0)
    ctx.lineTo(cursorX, trackY + trackH)
    ctx.stroke()
    ctx.shadowBlur = 0

    // Cursor top diamond
    ctx.fillStyle = textMain
    ctx.beginPath()
    ctx.moveTo(cursorX, trackY - 2)
    ctx.lineTo(cursorX + 4, trackY + 3)
    ctx.lineTo(cursorX, trackY + 8)
    ctx.lineTo(cursorX - 4, trackY + 3)
    ctx.closePath()
    ctx.fill()
  }
}

function handleCanvasClick(e: MouseEvent) {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const visibleWidth = totalSeconds / props.zoom
  const sec = props.scrollOffset + (x / rect.width) * visibleWidth
  emit('seek', Math.max(0, Math.min(totalSeconds, sec)))
}

let animFrame: number | null = null

function scheduleRedraw() {
  if (animFrame) cancelAnimationFrame(animFrame)
  animFrame = requestAnimationFrame(drawCanvas)
}

watch(() => [props.currentTime, props.zoom, props.scrollOffset], scheduleRedraw)

function handleResize() {
  scheduleRedraw()
}

onMounted(() => {
  nextTick(drawCanvas)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (animFrame) cancelAnimationFrame(animFrame)
})
</script>

<template>
  <div class="shrink-0 h-[120px] flex flex-col bg-bg-timeline border-t border-border-glass/30">
    <!-- Control bar -->
    <div class="shrink-0 h-10 flex items-center px-3 gap-2 border-b border-white/5">
      <!-- Left: play controls -->
      <div class="flex items-center gap-1">
        <button
          class="w-7 h-7 flex items-center justify-center rounded text-white/50 hover:text-white/80 hover:bg-white/5 transition-colors"
          title="慢放"
          @click="emit('slowDown')"
        >
          <Rewind :size="14" />
        </button>
        <button
          class="w-9 h-7 flex items-center justify-center rounded text-white/80 hover:text-accent-cyan hover:bg-accent-cyan/10 transition-colors"
          @click="emit('togglePlay')"
        >
          <Pause v-if="isPlaying" :size="16" />
          <Play v-else :size="16" />
        </button>
        <button
          class="w-7 h-7 flex items-center justify-center rounded text-white/50 hover:text-white/80 hover:bg-white/5 transition-colors"
          title="快进"
          @click="emit('speedUp')"
        >
          <FastForward :size="14" />
        </button>
        <button
          class="w-7 h-7 flex items-center justify-center rounded text-white/50 hover:text-white/80 hover:bg-white/5 transition-colors"
          title="下一帧"
          @click="emit('nextFrame')"
        >
          <ChevronRight :size="14" />
        </button>
      </div>

      <!-- Center: current time -->
      <div class="flex-1 text-center">
        <span class="text-sm font-mono text-accent-cyan tabular-nums tracking-wider">{{ displayTime() }}</span>
      </div>

      <!-- Right: zoom + export -->
      <div class="flex items-center gap-1">
        <button
          class="w-7 h-7 flex items-center justify-center rounded text-white/50 hover:text-white/80 hover:bg-white/5 transition-colors"
          title="缩小"
          @click="emit('zoomOut')"
        >
          <ZoomOut :size="14" />
        </button>
        <span class="text-[10px] text-white/30 font-mono w-8 text-center">{{ zoom?.toFixed(1) ?? '1.0' }}x</span>
        <button
          class="w-7 h-7 flex items-center justify-center rounded text-white/50 hover:text-white/80 hover:bg-white/5 transition-colors"
          title="放大"
          @click="emit('zoomIn')"
        >
          <ZoomIn :size="14" />
        </button>
        <div class="w-px h-4 bg-white/10 mx-1" />
        <button
          class="flex items-center gap-1 px-2.5 h-7 rounded text-[11px] text-white/50 hover:text-accent-cyan hover:bg-accent-cyan/10 transition-colors"
          @click="emit('exportClip')"
        >
          <Download :size="12" />
          <span>导出</span>
        </button>
      </div>
    </div>

    <!-- Timeline track + ruler -->
    <div ref="containerRef" class="flex-1 relative cursor-crosshair" @click="handleCanvasClick">
      <canvas ref="canvasRef" class="absolute inset-0 w-full h-full" />
    </div>
  </div>
</template>
