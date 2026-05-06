<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { Bell, User, Shield, Monitor, Rewind, AlertTriangle, Sun, Moon } from 'lucide-vue-next'
import { useAppStore } from '../../stores/app'
import { useClock } from '../../composables/useClock'
import type { Component } from 'vue'
import type { ViewTab } from '../../types'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const { time, date } = useClock()

const tabs: { key: ViewTab; label: string; path: string; icon: Component }[] = [
  { key: 'live', label: '实时监控', path: '/live', icon: Monitor },
  { key: 'playback', label: '录像回放', path: '/playback', icon: Rewind },
  { key: 'events', label: '事件视图', path: '/events', icon: AlertTriangle },

]

function switchTab(tab: typeof tabs[number]) {
  appStore.setActiveTab(tab.key)
  router.push(tab.path)
}
</script>

<template>
  <header class="h-16 flex items-center justify-between px-4 bg-bg-panel backdrop-blur-xl border-b border-border-glass shrink-0">
    <!-- Left: Logo -->
    <div class="flex items-center gap-2.5">
      <div class="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
        <Shield :size="18" class="text-accent-cyan" />
      </div>
      <span class="text-lg font-bold text-accent-cyan tracking-wide">SmartEyes</span>
    </div>

    <!-- Center: Tabs -->
    <nav class="flex items-center gap-1">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="relative px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200"
        :class="route.path === tab.path
          ? 'text-accent-cyan bg-accent-cyan/10'
          : 'text-text-muted hover:text-text-main hover:bg-white/5'"
        @click="switchTab(tab)"
      >
        <component :is="tab.icon" :size="15" class="inline -mt-px mr-1.5" />
        {{ tab.label }}
        <span
          v-if="route.path === tab.path"
          class="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-accent-cyan rounded-full shadow-[0_0_8px_rgba(34,211,238,0.6)]"
        />
      </button>
    </nav>

    <!-- Right: Clock, Alarm, User -->
    <div class="flex items-center gap-4">
      <div class="text-right">
        <div class="text-sm font-mono text-text-main">{{ time }}</div>
        <div class="text-xs font-mono text-text-muted">{{ date }}</div>
      </div>
      <div class="relative">
        <button
          class="text-text-muted hover:text-text-main cursor-pointer transition-colors"
          @click="appStore.toggleTheme()"
        >
          <Sun v-if="appStore.theme === 'dark'" :size="18" />
          <Moon v-else :size="18" />
        </button>
      </div>
      <div class="relative">
        <Bell :size="18" class="text-text-muted hover:text-text-main cursor-pointer transition-colors" />
        <span
          v-if="appStore.alarmCount > 0"
          class="absolute -top-1.5 -right-1.5 w-4 h-4 bg-status-danger rounded-full text-[10px] font-bold flex items-center justify-center text-white"
        >
          {{ appStore.alarmCount }}
        </span>
      </div>
      <div class="w-8 h-8 rounded-full bg-bg-component flex items-center justify-center border border-border-glass">
        <User :size="16" class="text-text-muted" />
      </div>
    </div>
  </header>
</template>
