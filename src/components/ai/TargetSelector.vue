<script setup lang="ts">
import { ref, computed } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { useDevicesStore } from '../../stores/devices'

const devicesStore = useDevicesStore()
const selected = ref('')
const isOpen = ref(false)

const allTargets = computed(() => {
  const items: { id: string; name: string; depth: number }[] = []
  function walk(nodes: typeof devicesStore.deviceTree, depth: number) {
    for (const node of nodes) {
      items.push({ id: node.id, name: node.name, depth })
      if (node.children) walk(node.children, depth + 1)
    }
  }
  walk(devicesStore.deviceTree, 0)
  return items
})

function select(id: string) {
  selected.value = id
  isOpen.value = false
}
</script>

<template>
  <div class="relative">
    <label class="block text-xs text-text-muted mb-1.5">目标选择</label>
    <button
      class="w-full flex items-center justify-between bg-bg-component border border-border-glass rounded-lg px-3 py-2.5 text-sm text-text-main focus:outline-none focus:ring-1 focus:ring-accent-cyan/50"
      @click="isOpen = !isOpen"
    >
      <span :class="selected ? '' : 'text-text-muted/50'">
        {{ selected ? allTargets.find(t => t.id === selected)?.name : '请选择商户或通道' }}
      </span>
      <ChevronDown :size="16" class="text-text-muted" />
    </button>

    <transition name="dropdown">
      <div
        v-if="isOpen"
        class="absolute top-full left-0 right-0 mt-1 bg-bg-component border border-border-glass rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto"
      >
        <button
          v-for="item in allTargets"
          :key="item.id"
          class="w-full text-left px-3 py-2 text-sm hover:bg-accent-cyan/10 hover:text-accent-cyan transition-colors"
          :style="{ paddingLeft: `${item.depth * 16 + 12}px` }"
          @click="select(item.id)"
        >
          {{ item.name }}
        </button>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
