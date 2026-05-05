<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { useEventsStore } from '../../stores/events'
import Badge from '../common/Badge.vue'

const eventsStore = useEventsStore()

function getSeverityLabel(severity: string) {
  return severity === 'danger' ? '严重' : '警告'
}

function getSeverityBadge(severity: string) {
  return severity === 'danger' ? 'danger' : 'warning'
}

function getSourceLabel(source: string) {
  return source === 'ai' ? 'AI' : '人工'
}

function getSourceBadge(source: string) {
  return source === 'ai' ? 'info' : 'success'
}
</script>

<template>
  <teleport to="body">
    <transition name="modal">
      <div
        v-if="eventsStore.selectedEvent"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        @click.self="eventsStore.selectEvent(null)"
      >
        <div class="bg-bg-component border border-border-glass rounded-xl w-[520px] max-h-[80vh] overflow-y-auto shadow-2xl">
          <!-- Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-border-glass">
            <h3 class="text-base font-semibold text-text-main">事件详情</h3>
            <button
              class="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/5 text-text-muted hover:text-text-main transition-colors"
              @click="eventsStore.selectEvent(null)"
            >
              <X :size="16" />
            </button>
          </div>

          <!-- Body -->
          <div v-if="eventsStore.selectedEvent" class="px-6 py-4 space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <div class="text-xs text-text-muted mb-1">事件ID</div>
                <div class="font-mono text-sm">{{ eventsStore.selectedEvent.eventId }}</div>
              </div>
              <div>
                <div class="text-xs text-text-muted mb-1">触发时间</div>
                <div class="font-mono text-sm">{{ eventsStore.selectedEvent.timestamp }}</div>
              </div>
              <div>
                <div class="text-xs text-text-muted mb-1">所在防区</div>
                <div class="text-sm">{{ eventsStore.selectedEvent.location }}</div>
              </div>
              <div>
                <div class="text-xs text-text-muted mb-1">严重程度</div>
                <Badge :variant="getSeverityBadge(eventsStore.selectedEvent.severity)" :text="getSeverityLabel(eventsStore.selectedEvent.severity)" />
              </div>
              <div>
                <div class="text-xs text-text-muted mb-1">异常类型</div>
                <Badge :variant="getSeverityBadge(eventsStore.selectedEvent.severity)" :text="eventsStore.selectedEvent.eventType" />
              </div>
              <div>
                <div class="text-xs text-text-muted mb-1">研判来源</div>
                <Badge :variant="getSourceBadge(eventsStore.selectedEvent.source)" :text="getSourceLabel(eventsStore.selectedEvent.source)" />
              </div>
            </div>

            <!-- Evidence placeholder -->
            <div>
              <div class="text-xs text-text-muted mb-2">证据截图</div>
              <div class="h-40 rounded-lg bg-bg-base border border-border-glass flex items-center justify-center">
                <span class="text-xs text-text-muted/40">证据图片占位</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.95);
  opacity: 0;
}
</style>
