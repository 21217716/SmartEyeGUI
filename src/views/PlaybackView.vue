<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { useDevicesStore } from '../stores/devices'
import VideoPlayer from '../components/playback/VideoPlayer.vue'
import TimelineController from '../components/playback/TimelineController.vue'
import SideContextPanel from '../components/playback/SideContextPanel.vue'

const devicesStore = useDevicesStore()

const currentCameraId = ref('')
const currentCameraName = ref('')
const isPlaying = ref(false)
const currentTimeSec = ref(52200) // 14:30:00
const playbackSpeed = ref(1)
const timelineZoom = ref(1)
const timelineScrollOffset = ref(0)

let playbackTimer: ReturnType<typeof setInterval> | null = null

const formattedTime = computed(() => {
  const h = Math.floor(currentTimeSec.value / 3600)
  const m = Math.floor((currentTimeSec.value % 3600) / 60)
  const s = Math.floor(currentTimeSec.value % 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

function startPlayback() {
  stopPlayback()
  playbackTimer = setInterval(() => {
    currentTimeSec.value = Math.min(86399, currentTimeSec.value + playbackSpeed.value)
  }, 1000)
}

function stopPlayback() {
  if (playbackTimer) {
    clearInterval(playbackTimer)
    playbackTimer = null
  }
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    startPlayback()
  } else {
    stopPlayback()
  }
}

function handleSeek(time: number) {
  currentTimeSec.value = time
}

function handleSearch(deviceId: string, _date: string) {
  const cam = devicesStore.allCameras.find(c => c.id === deviceId)
  if (cam) {
    currentCameraId.value = deviceId
    currentCameraName.value = cam.name
    isPlaying.value = true
    startPlayback()
  }
}

function handleEventSelect(timestamp: string) {
  // Parse "2024-03-15 14:30:22" -> seconds since midnight
  const timePart = timestamp.split(' ')[1]
  if (timePart) {
    const [h, m, s] = timePart.split(':').map(Number)
    currentTimeSec.value = h * 3600 + m * 60 + (s || 0)
  }
}

function handleSlowDown() {
  playbackSpeed.value = Math.max(0.25, playbackSpeed.value / 2)
}

function handleSpeedUp() {
  playbackSpeed.value = Math.min(16, playbackSpeed.value * 2)
}

function handleNextFrame() {
  currentTimeSec.value = Math.min(86399, currentTimeSec.value + 1)
}

function handleZoomIn() {
  timelineZoom.value = Math.min(16, timelineZoom.value * 2)
}

function handleZoomOut() {
  timelineZoom.value = Math.max(0.5, timelineZoom.value / 2)
}

onUnmounted(() => {
  stopPlayback()
})
</script>

<template>
  <div class="flex h-full overflow-hidden">
    <!-- Left-center: video + timeline -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Video player -->
      <VideoPlayer
        :camera-name="currentCameraName"
        :current-time="formattedTime"
        :is-playing="isPlaying"
        @toggle-play="togglePlay"
        @snapshot="() => {}"
        @clip="() => {}"
        @zoom="() => {}"
      />

      <!-- Timeline controller -->
      <TimelineController
        :current-time="currentTimeSec"
        :is-playing="isPlaying"
        :zoom="timelineZoom"
        :scroll-offset="timelineScrollOffset"
        @seek="handleSeek"
        @toggle-play="togglePlay"
        @slow-down="handleSlowDown"
        @speed-up="handleSpeedUp"
        @next-frame="handleNextFrame"
        @zoom-in="handleZoomIn"
        @zoom-out="handleZoomOut"
        @export-clip="() => {}"
      />
    </div>

    <!-- Right: context panel -->
    <SideContextPanel
      :selected-device-id="currentCameraId"
      @search="handleSearch"
      @select-event="handleEventSelect"
    />
  </div>
</template>
