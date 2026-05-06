import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ViewTab } from '../types'

export type Theme = 'dark' | 'light'

function getInitialTheme(): Theme {
  const stored = localStorage.getItem('theme') as Theme | null
  if (stored === 'dark' || stored === 'light') return stored
  return 'dark'
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('light', theme === 'light')
}

export const useAppStore = defineStore('app', () => {
  const activeTab = ref<ViewTab>('live')
  const sidebarCollapsed = ref(false)
  const alarmCount = ref(5)
  const theme = ref<Theme>(getInitialTheme())

  applyTheme(theme.value)

  function setActiveTab(tab: ViewTab) {
    activeTab.value = tab
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(theme.value)
    localStorage.setItem('theme', theme.value)
  }

  return { activeTab, sidebarCollapsed, alarmCount, theme, setActiveTab, toggleSidebar, toggleTheme }
})
