<script setup lang="ts">
import { ChevronRight, Globe, Building2, MonitorSmartphone } from 'lucide-vue-next'
import type { Component } from 'vue'
import type { DeviceNode } from '../../types'
import { useDevicesStore } from '../../stores/devices'
import { useVideoStore } from '../../stores/video'
import { computed } from 'vue'

const props = defineProps<{
  node: DeviceNode
  depth: number
}>()

const devicesStore = useDevicesStore()
const videoStore = useVideoStore()

const iconMap: Record<string, Component> = {
  org: Globe,
  store: Building2,
  group: MonitorSmartphone,
}

const nodeIcon = computed(() => iconMap[props.node.type])

const counts = computed(() => {
  return devicesStore.getNodeCounts(props.node)
})

const isSelected = computed(() => {
  return devicesStore.selectedStoreNode?.id === props.node.id
})

function flattenCameras(node: DeviceNode, prefix: string): DeviceNode[] {
  const result: DeviceNode[] = []
  if (node.type === 'camera') {
    result.push({ ...node, name: `${prefix}-${node.name}` })
    return result
  }
  if (node.children) {
    for (const child of node.children) {
      result.push(...flattenCameras(child, prefix))
    }
  }
  return result
}

function handleClick() {
  devicesStore.toggleNode(props.node.id)

  if (props.node.type === 'org' || props.node.type === 'group' || props.node.type === 'store') {
    devicesStore.selectedStoreNode = props.node
    const cameras = flattenCameras(props.node, props.node.name)
    if (cameras.length > 0) {
      videoStore.assignCamerasFromStore(cameras)
    }
  }
}
</script>

<template>
  <div>
    <div
      class="flex items-center gap-1.5 py-1.5 px-2 rounded-md cursor-pointer text-sm transition-colors duration-150"
      :style="{ paddingLeft: `${depth * 16 + 8}px` }"
      :class="[
        isSelected
          ? 'bg-accent-cyan/10 text-accent-cyan border-l-2 border-accent-cyan'
          : 'text-text-muted hover:bg-white/5 hover:text-text-main',
      ]"
      @click="handleClick"
    >
      <ChevronRight
        v-if="node.children?.length && node.type !== 'group'"
        :size="14"
        class="shrink-0 transition-transform duration-200"
        :class="devicesStore.isExpanded(props.node.id) ? 'rotate-90' : ''"
      />
      <span v-else class="w-3.5" />

      <component :is="nodeIcon" :size="14" class="shrink-0 opacity-70" />

      <span class="truncate">{{ props.node.name }}</span>
      <span v-if="counts" class="text-[10px] text-text-muted/70 whitespace-nowrap">
        (在线:{{ counts.online }}个/离线:{{ counts.offline }}个)
      </span>
    </div>

    <div v-if="node.children?.length && node.type !== 'group' && devicesStore.isExpanded(props.node.id)">
      <DeviceTreeNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :depth="depth + 1"
      />
    </div>
  </div>
</template>
