<script setup lang="ts">
import { List } from 'lucide-vue-next'
import DeviceTree from '../device/DeviceTree.vue'
</script>

<template>
  <aside class="shrink-0 flex flex-col w-[260px] bg-bg-panel backdrop-blur-xl border-r border-border-glass">
    <!-- Header -->
    <div class="h-12 flex items-center gap-2 px-4 shrink-0 border-b border-border-glass">
      <List :size="16" class="text-text-muted" />
      <span class="text-sm font-semibold text-text-muted">设备列表</span>
    </div>

    <!-- Device Tree -->
    <div class="flex-1 overflow-y-auto p-2">
      <DeviceTree />
    </div>
  </aside>
</template>
