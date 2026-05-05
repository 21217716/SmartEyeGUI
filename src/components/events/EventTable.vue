<script setup lang="ts">
import { useEventsStore } from '../../stores/events'
import Badge from '../common/Badge.vue'

const eventsStore = useEventsStore()

function getSourceBadge(source: string) {
  return source === 'ai' ? 'info' : 'success'
}

function getSourceLabel(source: string) {
  return source === 'ai' ? 'AI' : '人工'
}

function getSeverityBadge(severity: string) {
  return severity === 'danger' ? 'danger' : 'warning'
}
</script>

<template>
  <div class="overflow-auto rounded-lg border border-border-glass">
    <table class="w-full text-sm">
      <thead class="sticky top-0 z-10">
        <tr class="bg-bg-component/80 backdrop-blur-sm text-text-muted text-left">
          <th class="px-4 py-3 font-medium">事件ID</th>
          <th class="px-4 py-3 font-medium">触发时间</th>
          <th class="px-4 py-3 font-medium">所在防区</th>
          <th class="px-4 py-3 font-medium">异常标签</th>
          <th class="px-4 py-3 font-medium">研判来源</th>
          <th class="px-4 py-3 font-medium">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="event in eventsStore.filteredEvents"
          :key="event.eventId"
          class="border-t border-border-glass hover:bg-white/[0.02] transition-colors"
        >
          <td class="px-4 py-3 font-mono text-xs text-text-muted">{{ event.eventId }}</td>
          <td class="px-4 py-3 font-mono text-xs">{{ event.timestamp }}</td>
          <td class="px-4 py-3">{{ event.location }}</td>
          <td class="px-4 py-3">
            <Badge :variant="getSeverityBadge(event.severity)" :text="event.eventType" />
          </td>
          <td class="px-4 py-3">
            <Badge :variant="getSourceBadge(event.source)" :text="getSourceLabel(event.source)" />
          </td>
          <td class="px-4 py-3">
            <button
              class="text-accent-cyan hover:underline text-xs"
              @click="eventsStore.selectEvent(event)"
            >
              查看详情
            </button>
          </td>
        </tr>
        <tr v-if="eventsStore.filteredEvents.length === 0">
          <td colspan="6" class="px-4 py-8 text-center text-text-muted/50">暂无数据</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
