export interface DeviceNode {
  id: string
  name: string
  type: 'org' | 'store' | 'group' | 'camera'
  status?: 'online' | 'offline'
  children?: DeviceNode[]
  recordingCount?: number
  earliestRecording?: string
  latestRecording?: string
}

export interface DeviceCardInfo {
  id: string
  name: string
  status: 'online' | 'offline'
  orgName: string
  storeName: string
  groupName: string
  recordingCount: number
  earliestRecording: string
  latestRecording: string
}

export interface AlarmEvent {
  eventId: string
  timestamp: string
  location: string
  eventType: string
  source: 'ai' | 'manual'
  severity: 'warning' | 'danger'
}

export type ViewTab = 'live' | 'playback' | 'events' | 'ai-config'

export type GridMode = 4 | 6 | 9

export interface VideoCell {
  cameraId: string
  cameraName: string
  status: 'online' | 'offline'
}

export interface TimelineSegment {
  start: number
  end: number
  type: 'normal' | 'alarm'
}

export interface AIModel {
  id: string
  name: string
  enabled: boolean
}
