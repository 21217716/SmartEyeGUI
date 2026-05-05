<script setup lang="ts">
import { useDevicesStore } from '../../stores/devices'
import DeviceTreeNode from './DeviceTreeNode.vue'

const devicesStore = useDevicesStore()
</script>

<template>
  <div>
    <DeviceTreeNode
      v-for="node in devicesStore.deviceTree"
      :key="node.id"
      :node="node"
      :depth="0"
    />
  </div>
</template>
