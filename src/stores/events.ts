import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AlarmEvent } from '../types'
import { mockEvents } from '../mock/data'

export const useEventsStore = defineStore('events', () => {
  const events = ref<AlarmEvent[]>(mockEvents)
  const selectedEvent = ref<AlarmEvent | null>(null)
  const filterDate = ref('')
  const filterSource = ref<string>('all')

  const filteredEvents = computed(() => {
    return events.value.filter(e => {
      if (filterSource.value !== 'all' && e.source !== filterSource.value) return false
      if (filterDate.value && !e.timestamp.startsWith(filterDate.value)) return false
      return true
    })
  })

  function setFilters(date: string, source: string) {
    filterDate.value = date
    filterSource.value = source
  }

  function selectEvent(event: AlarmEvent | null) {
    selectedEvent.value = event
  }

  return { events, selectedEvent, filterDate, filterSource, filteredEvents, setFilters, selectEvent }
})
