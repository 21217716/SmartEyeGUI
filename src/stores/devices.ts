import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { DeviceNode, DeviceCardInfo } from '../types'
import { mockDeviceTree } from '../mock/data'

function flattenCameras(nodes: DeviceNode[]): DeviceNode[] {
  const result: DeviceNode[] = []
  for (const node of nodes) {
    if (node.type === 'camera') result.push(node)
    if (node.children) result.push(...flattenCameras(node.children))
  }
  return result
}

export const useDevicesStore = defineStore('devices', () => {
  const deviceTree = ref<DeviceNode[]>(mockDeviceTree)
  const expandedNodes = ref<Set<string>>(new Set(['org-1']))
  const selectedCamera = ref<DeviceNode | null>(null)
  const selectedStoreNode = ref<DeviceNode | null>(null)

  const allCameras = computed(() => flattenCameras(deviceTree.value))
  const onlineCount = computed(() => allCameras.value.filter(c => c.status === 'online').length)
  const offlineCount = computed(() => allCameras.value.filter(c => c.status === 'offline').length)
  const totalCount = computed(() => allCameras.value.length)

  function toggleNode(id: string) {
    if (expandedNodes.value.has(id)) {
      expandedNodes.value.delete(id)
    } else {
      expandedNodes.value.add(id)
    }
  }

  function isExpanded(id: string): boolean {
    return expandedNodes.value.has(id)
  }

  function selectCamera(camera: DeviceNode) {
    selectedCamera.value = camera
  }

  function getNodeCounts(node: DeviceNode): { online: number; offline: number } {
    if (node.type === 'camera') {
      return { online: node.status === 'online' ? 1 : 0, offline: node.status === 'offline' ? 1 : 0 }
    }
    let online = 0
    let offline = 0
    if (node.children) {
      for (const child of node.children) {
        const c = getNodeCounts(child)
        online += c.online
        offline += c.offline
      }
    }
    return { online, offline }
  }

  function getDevicesUnderNode(node: DeviceNode): DeviceCardInfo[] {
    const results: DeviceCardInfo[] = []

    function walk(current: DeviceNode, orgName: string, storeName: string, groupName: string) {
      if (current.type === 'camera') {
        results.push({
          id: current.id,
          name: current.name,
          status: current.status ?? 'offline',
          orgName,
          storeName,
          groupName,
          recordingCount: current.recordingCount ?? 0,
          earliestRecording: current.earliestRecording ?? '-',
          latestRecording: current.latestRecording ?? '-',
        })
        return
      }
      if (!current.children) return
      for (const child of current.children) {
        const org = current.type === 'org' ? current.name : orgName
        const store = current.type === 'store' ? current.name : storeName
        const group = current.type === 'group' ? current.name : groupName
        walk(child, org, store, group)
      }
    }

    if (node.type === 'camera') {
      return []
    }
    walk(node, '', '', '')
    return results
  }

  return { deviceTree, expandedNodes, selectedCamera, selectedStoreNode, allCameras, onlineCount, offlineCount, totalCount, toggleNode, isExpanded, selectCamera, getNodeCounts, getDevicesUnderNode }
})
