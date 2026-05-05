import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GridMode, VideoCell, DeviceNode } from '../types'

export const useVideoStore = defineStore('video', () => {
  const gridMode = ref<GridMode>(4)
  const activeCellIndex = ref<number>(0)
  const fullscreenCell = ref<number | null>(null)
  const cells = ref<Map<number, VideoCell>>(new Map())

  // Pagination state
  const allAssignedCameras = ref<DeviceNode[]>([])
  const currentPage = ref(1)

  // Auto carousel state
  const autoPlay = ref(true)
  let autoPlayTimer: ReturnType<typeof setInterval> | null = null

  const totalPages = computed(() => Math.max(1, Math.ceil(allAssignedCameras.value.length / gridMode.value)))
  const pageInfo = computed(() => {
    if (allAssignedCameras.value.length === 0) return null
    return {
      current: currentPage.value,
      total: totalPages.value,
      count: allAssignedCameras.value.length,
    }
  })

  function setGridMode(mode: GridMode) {
    gridMode.value = mode
    fullscreenCell.value = null
    activeCellIndex.value = 0
    // Re-paginate with existing cameras
    if (allAssignedCameras.value.length > 0) {
      if (currentPage.value > totalPages.value) {
        currentPage.value = totalPages.value
      }
      renderPage()
    } else {
      cells.value.clear()
    }
  }

  function assignCamerasFromStore(cameras: DeviceNode[]) {
    allAssignedCameras.value = cameras
    currentPage.value = 1
    renderPage()
  }

  function renderPage() {
    cells.value.clear()
    const mode = gridMode.value
    const start = (currentPage.value - 1) * mode
    const pageCameras = allAssignedCameras.value.slice(start, start + mode)
    pageCameras.forEach((cam, i) => {
      cells.value.set(i, { cameraId: cam.id, cameraName: cam.name, status: cam.status === 'online' ? 'online' : 'offline' })
    })
  }

  function nextPage() {
    if (currentPage.value < totalPages.value) {
      currentPage.value++
    } else {
      currentPage.value = 1
    }
    renderPage()
  }

  function prevPage() {
    if (currentPage.value > 1) {
      currentPage.value--
      renderPage()
    }
  }

  function assignCamera(cellIndex: number, camera: DeviceNode) {
    cells.value.set(cellIndex, { cameraId: camera.id, cameraName: camera.name, status: camera.status === 'online' ? 'online' : 'offline' })
  }

  function setActiveCell(index: number) {
    activeCellIndex.value = index
  }

  function toggleFullscreen(cellIndex: number) {
    fullscreenCell.value = fullscreenCell.value === cellIndex ? null : cellIndex
  }

  function clearCell(cellIndex: number) {
    cells.value.delete(cellIndex)
  }

  function toggleAutoPlay() {
    autoPlay.value = !autoPlay.value
    if (autoPlay.value) {
      startAutoPlayTimer()
    } else {
      stopAutoPlayTimer()
    }
  }

  function startAutoPlayTimer() {
    stopAutoPlayTimer()
    autoPlayTimer = setInterval(() => {
      nextPage()
    }, 30000)
  }

  function stopAutoPlayTimer() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer)
      autoPlayTimer = null
    }
  }

  return {
    gridMode, activeCellIndex, fullscreenCell, cells,
    allAssignedCameras, currentPage, totalPages, pageInfo,
    autoPlay,
    setGridMode, assignCamerasFromStore, renderPage, nextPage, prevPage,
    assignCamera, setActiveCell, toggleFullscreen, clearCell,
    toggleAutoPlay, startAutoPlayTimer, stopAutoPlayTimer,
  }
})
