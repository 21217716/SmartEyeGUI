<script setup lang="ts">
import { useEventsStore } from '../stores/events'
import GlassPanel from '../components/common/GlassPanel.vue'
import EventFilter from '../components/events/EventFilter.vue'
import EventTable from '../components/events/EventTable.vue'
import EventDetailModal from '../components/events/EventDetailModal.vue'

const eventsStore = useEventsStore()

function handleFilter(date: string, source: string) {
  eventsStore.setFilters(date, source)
}
</script>

<template>
  <div class="flex flex-col h-full p-3 gap-3">
    <GlassPanel padding="p-3" class="shrink-0">
      <EventFilter @filter="handleFilter" />
    </GlassPanel>

    <EventTable />

    <EventDetailModal />
  </div>
</template>
