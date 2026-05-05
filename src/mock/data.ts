import type { DeviceNode, AlarmEvent, TimelineSegment, AIModel } from '../types'

export const mockDeviceTree: DeviceNode[] = [
  {
    id: 'org-1', name: '星巴克大区', type: 'org',
    children: [
      {
        id: 'store-1', name: '高新旗舰店', type: 'store',
        children: [
          {
            id: 'grp-101', name: '大门区域', type: 'group',
            children: [
              { id: 'cam-101', name: '大门入口全景', type: 'camera', status: 'online', recordingCount: 128, earliestRecording: '2024-03-01 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-102', name: '大门外围通道', type: 'camera', status: 'online', recordingCount: 96, earliestRecording: '2024-03-05 08:00:00', latestRecording: '2024-03-15 22:30:00' },
            ]
          },
          {
            id: 'grp-102', name: '收银区域', type: 'group',
            children: [
              { id: 'cam-103', name: '收银台防损', type: 'camera', status: 'online', recordingCount: 215, earliestRecording: '2024-02-20 06:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-104', name: '自助点单区', type: 'camera', status: 'offline', recordingCount: 45, earliestRecording: '2024-03-10 09:00:00', latestRecording: '2024-03-12 18:00:00' },
            ]
          },
          {
            id: 'grp-103', name: '后厨区域', type: 'group',
            children: [
              { id: 'cam-105', name: '后厨操作区', type: 'camera', status: 'offline', recordingCount: 78, earliestRecording: '2024-03-01 07:00:00', latestRecording: '2024-03-14 20:00:00' },
              { id: 'cam-106', name: '仓储间', type: 'camera', status: 'online', recordingCount: 156, earliestRecording: '2024-02-15 00:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
        ]
      },
      {
        id: 'store-2', name: '天府软件园店', type: 'store',
        children: [
          {
            id: 'grp-201', name: '正门区域', type: 'group',
            children: [
              { id: 'cam-201', name: '正门通道', type: 'camera', status: 'online', recordingCount: 200, earliestRecording: '2024-01-15 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-202', name: '停车场入口', type: 'camera', status: 'online', recordingCount: 180, earliestRecording: '2024-02-01 00:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
          {
            id: 'grp-202', name: '二楼区域', type: 'group',
            children: [
              { id: 'cam-203', name: '二楼休息区', type: 'camera', status: 'online', recordingCount: 92, earliestRecording: '2024-03-01 08:00:00', latestRecording: '2024-03-15 22:00:00' },
              { id: 'cam-204', name: '电梯间', type: 'camera', status: 'online', recordingCount: 110, earliestRecording: '2024-02-20 06:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
        ]
      },
    ]
  },
  {
    id: 'org-2', name: '肯德基大区', type: 'org',
    children: [
      {
        id: 'store-3', name: '春熙路店', type: 'store',
        children: [
          {
            id: 'grp-301', name: '前厅区域', type: 'group',
            children: [
              { id: 'cam-301', name: '前厅全景', type: 'camera', status: 'online', recordingCount: 300, earliestRecording: '2024-01-01 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-302', name: '点餐台', type: 'camera', status: 'online', recordingCount: 250, earliestRecording: '2024-01-10 00:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
          {
            id: 'grp-302', name: '后厨区域', type: 'group',
            children: [
              { id: 'cam-303', name: '后厨监控', type: 'camera', status: 'online', recordingCount: 188, earliestRecording: '2024-02-05 07:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-304', name: '外卖取餐口', type: 'camera', status: 'online', recordingCount: 142, earliestRecording: '2024-02-15 10:00:00', latestRecording: '2024-03-15 22:00:00' },
            ]
          },
        ]
      },
      {
        id: 'store-4', name: '火车东站店', type: 'store',
        children: [
          {
            id: 'grp-401', name: '入口区域', type: 'group',
            children: [
              { id: 'cam-401', name: '入口检测', type: 'camera', status: 'offline', recordingCount: 60, earliestRecording: '2024-03-08 08:00:00', latestRecording: '2024-03-13 18:00:00' },
              { id: 'cam-402', name: '候餐区', type: 'camera', status: 'online', recordingCount: 175, earliestRecording: '2024-02-01 00:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
          {
            id: 'grp-402', name: '用餐区域', type: 'group',
            children: [
              { id: 'cam-403', name: '用餐区全景', type: 'camera', status: 'online', recordingCount: 220, earliestRecording: '2024-01-20 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-404', name: '洗手间通道', type: 'camera', status: 'online', recordingCount: 95, earliestRecording: '2024-02-28 08:00:00', latestRecording: '2024-03-15 22:00:00' },
            ]
          },
        ]
      },
    ]
  },
  {
    id: 'org-3', name: '盒马鲜生大区', type: 'org',
    children: [
      {
        id: 'store-5', name: '银泰城店', type: 'store',
        children: [
          {
            id: 'grp-501', name: '生鲜区域', type: 'group',
            children: [
              { id: 'cam-501', name: '生鲜区入口', type: 'camera', status: 'online', recordingCount: 310, earliestRecording: '2024-01-01 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-502', name: '海鲜区', type: 'camera', status: 'online', recordingCount: 268, earliestRecording: '2024-01-05 00:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
          {
            id: 'grp-502', name: '仓储区域', type: 'group',
            children: [
              { id: 'cam-503', name: '仓储区', type: 'camera', status: 'online', recordingCount: 190, earliestRecording: '2024-02-01 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-504', name: '收货区', type: 'camera', status: 'offline', recordingCount: 33, earliestRecording: '2024-03-12 06:00:00', latestRecording: '2024-03-14 10:00:00' },
            ]
          },
          {
            id: 'grp-503', name: '收银区域', type: 'group',
            children: [
              { id: 'cam-505', name: '收银区全景', type: 'camera', status: 'online', recordingCount: 245, earliestRecording: '2024-01-15 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-506', name: '出口通道', type: 'camera', status: 'online', recordingCount: 178, earliestRecording: '2024-02-10 00:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
        ]
      },
      {
        id: 'store-6', name: '万象城店', type: 'store',
        children: [
          {
            id: 'grp-601', name: '主入口区域', type: 'group',
            children: [
              { id: 'cam-601', name: '主入口', type: 'camera', status: 'online', recordingCount: 285, earliestRecording: '2024-01-08 00:00:00', latestRecording: '2024-03-15 23:59:59' },
              { id: 'cam-602', name: '停车场通道', type: 'camera', status: 'online', recordingCount: 198, earliestRecording: '2024-02-01 00:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
          {
            id: 'grp-602', name: '加工区域', type: 'group',
            children: [
              { id: 'cam-603', name: '海鲜加工区', type: 'camera', status: 'offline', recordingCount: 52, earliestRecording: '2024-03-05 07:00:00', latestRecording: '2024-03-11 19:00:00' },
              { id: 'cam-604', name: '烘焙区', type: 'camera', status: 'online', recordingCount: 165, earliestRecording: '2024-02-12 06:00:00', latestRecording: '2024-03-15 23:59:59' },
            ]
          },
        ]
      },
    ]
  },
]

export const mockEvents: AlarmEvent[] = [
  { eventId: 'EVT-88231', timestamp: '2024-03-15 14:30:22', location: '星巴克-收银台', eventType: '未戴口罩', source: 'ai', severity: 'warning' },
  { eventId: 'EVT-88232', timestamp: '2024-03-15 15:00:05', location: '肯德基-后厨', eventType: '陌生人闯入', source: 'ai', severity: 'danger' },
  { eventId: 'EVT-88233', timestamp: '2024-03-15 15:12:48', location: '盒马-仓储区', eventType: '人员聚集', source: 'ai', severity: 'warning' },
  { eventId: 'EVT-88234', timestamp: '2024-03-15 15:45:10', location: '星巴克-后厨', eventType: '明火烟雾', source: 'ai', severity: 'danger' },
  { eventId: 'EVT-88235', timestamp: '2024-03-15 16:00:33', location: '肯德基-用餐区', eventType: '离岗检测', source: 'manual', severity: 'warning' },
  { eventId: 'EVT-88236', timestamp: '2024-03-15 16:22:15', location: '盒马-停车场', eventType: '跌倒检测', source: 'ai', severity: 'danger' },
  { eventId: 'EVT-88237', timestamp: '2024-03-15 16:45:00', location: '星巴克-二楼', eventType: '未戴口罩', source: 'manual', severity: 'warning' },
  { eventId: 'EVT-88238', timestamp: '2024-03-15 17:10:28', location: '肯德基-外卖口', eventType: '陌生人闯入', source: 'ai', severity: 'danger' },
  { eventId: 'EVT-88239', timestamp: '2024-03-15 17:30:55', location: '盒马-生鲜区', eventType: '人员聚集', source: 'ai', severity: 'warning' },
  { eventId: 'EVT-88240', timestamp: '2024-03-15 18:05:12', location: '星巴克-高新店大门', eventType: '明火烟雾', source: 'manual', severity: 'danger' },
]

export const mockTimelineSegments: TimelineSegment[] = [
  { start: 0, end: 15, type: 'normal' },
  { start: 15, end: 18, type: 'alarm' },
  { start: 18, end: 45, type: 'normal' },
  { start: 45, end: 48, type: 'alarm' },
  { start: 48, end: 72, type: 'normal' },
  { start: 72, end: 75, type: 'alarm' },
  { start: 75, end: 100, type: 'normal' },
]

export const mockAIModels: AIModel[] = [
  { id: 'intrusion', name: '陌生人闯入检测', enabled: true },
  { id: 'fall', name: '跌倒检测', enabled: false },
  { id: 'mask', name: '未戴口罩检测', enabled: true },
  { id: 'fire', name: '明火烟雾检测', enabled: false },
  { id: 'crowd', name: '人员聚集检测', enabled: false },
  { id: 'leave', name: '离岗检测', enabled: false },
]
