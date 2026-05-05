import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/live' },
  { path: '/live', name: 'live', component: () => import('../views/LiveView.vue') },
  { path: '/playback', name: 'playback', component: () => import('../views/PlaybackView.vue') },
  { path: '/events', name: 'events', component: () => import('../views/EventCenter.vue') },
  { path: '/ai-config', name: 'ai-config', component: () => import('../views/AIConfig.vue') },
]
