import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ViewTab } from '../types'

export const useAppStore = defineStore('app', () => {
  const activeTab = ref<ViewTab>('live')
  const sidebarCollapsed = ref(false)
  const alarmCount = ref(5)

  function setActiveTab(tab: ViewTab) {
    activeTab.value = tab
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return { activeTab, sidebarCollapsed, alarmCount, setActiveTab, toggleSidebar }
})
