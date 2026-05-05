# SmartEyes智能视频监控平台 (VMS) 核心前端 PRD & 设计规范

## 1. 产品定位与技术栈说明
* **产品目标**：构建一个单页应用（SPA）架构的专业视频监控中心，支持设备树管理、多宫格视频预览、录像检索以及报警事件处理。
* **目标用户**：安防监控人员、系统管理员。
* **推荐技术栈**： 
  * 样式：Tailwind CSS + CSS Modules (用于特殊的玻璃拟态效果)
  * 状态管理：Zustand (轻量级，适合处理跨组件的视频播放状态和弹窗)
  * 图标库：Lucide React / Phosphor Icons

---

## 2. UI/UX 设计规范 (Design System)
本系统采用**“现代暗黑科技风 (Cyber-Security)”**，要求界面极具专业感、数据可视化清晰，且长时间观看无视觉疲劳。

### 2.1 全局色彩系统 (Color Palette)
在 CSS 或 Tailwind 的 `theme` 中配置以下全局变量：
* **背景色 (Backgrounds)**
  * `bg-base`: `#0b1121` (深空蓝，用于全局 body 背景)
  * `bg-panel`: `rgba(17, 24, 39, 0.7)` (面板底色，配合 `backdrop-blur-md` 实现毛玻璃效果)
  * `bg-component`: `#1e293b` (输入框、下拉框等组件底色)
* **文本色 (Typography)**
  * `text-main`: `#f8fafc` (主标题、核心数据)
  * `text-muted`: `#94a3b8` (副标题、表头、设备树子节点)
* **强调色与状态色 (Accents & Status)**
  * `accent-cyan`: `#22d3ee` (科技青，用于当前选中状态、主操作按钮、光晕特效)
  * `status-success`: `#34d399` (翠绿，表示设备在线、运行平稳)
  * `status-warning`: `#fbbf24` (琥珀黄，表示预警、离岗、未戴口罩等)
  * `status-danger`: `#fb7185` (珊瑚红，表示严重报警、设备离线、陌生人闯入)

### 2.2 视觉特效与排版 (Visual Effects & Typography)
* **字体**：
  * 全局 UI 字体：`Inter, system-ui, sans-serif`
  * 数字与数据：采用等宽字体 `DIN Alternate` 或 `Roboto Mono`，确保对齐。
* **玻璃拟态 (Glassmorphism)**：所有侧边栏、卡片和弹窗使用边框 `border: 1px solid rgba(255, 255, 255, 0.08)` 加上背景模糊 `backdrop-filter: blur(12px)`。
* **发光与焦点 (Glows)**：对于重要告警和被选中的视频窗体，使用内阴影或外发光，例如：`box-shadow: 0 0 15px rgba(34, 211, 238, 0.3)`。

---

## 3. 核心布局与导航 (Layout)

页面采用全屏不滚动设计 (`100vh`, `overflow: hidden`)。

* **Top NavBar (顶部导航 64px)**
  * 左侧：Logo 与系统名称 (SmartEyes)。
  * 中部：四个核心视图切换 Tab（实时监控、录像回放、事件视图、AI配置）。Tab 选中时底部有 `accent-cyan` 的光条。
  * 右侧：时间组件 (实时跳动)、全局告警铃铛 (带红点计数)、用户头像。
* **Left Sidebar (左侧边栏 260px)**
  * **设备树 (Device Tree)**：按“地区-公司组-公司-设备组-设备”三级结构展示。支持展开/折叠。
* **Main Workspace (主工作区 Flex-1)**
  * 根据顶部 NavBar 的切换，动态挂载对应的业务组件。

---

## 4. 功能模块详细需求 (Modules)

### 4.1 模块一：实时监控网格 (Live View)
* **布局**：占据主工作区。顶部包含一个 Toolbar，下方是视频网格区。
* **Toolbar 功能**：
  * 显示当前在线设备数/总设备数。
  * 提供宫格切换按钮组（1宫格、4宫格、9宫格）。
* **视频网格区交互**：
  * 网格使用 CSS Grid 布局。
  * 用户点击设备树上的某个叶子节点（摄像头），将其分配到当前选中的（高亮的）视频格子中。
  * **卡片状态**：如果未分配流，显示“等待分配”；如果已分配，左上角显示通道名称，右上角显示“🟢 实时”状态。
  * **交互操作**：双击某个格子，使其绝对定位并满屏覆盖整个网格区（放大效果）；再次双击还原。鼠标悬停时，底部出现包含“📷 抓拍”按钮的覆盖层。

### 4.2 模块二：录像检索回放 (Playback)
* **布局**：顶部搜索栏，中间播放区，底部时间轴。
* **搜索栏 (Search Bar)**：
  * 下拉框选择目标摄像头。
  * 日期时间选择器（开始时间 ~ 结束时间）。
  * “检索录像”主按钮。
* **播放区 (Player Area)**：
  * 单个大视频占位框。模拟播放控制（由于纯前端，展示 Loading 后显示模拟画面或占位文本）。
  * 悬浮“手工截图取证”按钮。
* **时间轴 (Timeline)**：
  * 宽度 100%，高度 60px。
  * 用不同颜色的色块标识该时间段是否有录像（蓝色表示普通录像，红色表示报警录像）。

### 4.3 模块三：异常事件视图 (Event Center)
* **布局**：顶部过滤操作栏，下方为数据表格。
* **过滤条件**：日期选择器、事件来源（全部/AI/人工）。支持点击“查询”刷新表格。
* **数据表格 (Data Table)**：
  * 列定义：事件ID、触发时间、所在防区、异常标签、研判来源、操作。
  * 要求“异常标签”和“来源”使用 Badge 徽标组件渲染（根据状态映射颜色）。
  * “操作”列提供“查看详情”文字链接（点击可弹出一个模态框展示详情）。

### 4.4 模块四：AI 算法调度 (Config)
* **布局**：居中的表单卡片。
* **功能点**：
  * 目标选择：通过下拉树选择要配置的商户或特定通道。
  * 模型挂载：提供一组 Checkbox（如：陌生人闯入、跌倒、未戴口罩、明火烟雾）。
  * 提交按钮：“下发配置至边缘网关”。

---

## 5. Mock 数据结构 (TypeScript 接口定义)

向 AI 提供以下数据接口，让其在没有后端的情况下能跑通完整的界面逻辑和状态切换。

```typescript
// 1. 设备树节点数据模型
export interface DeviceNode {
  id: string;
  name: string;
  type: 'org' | 'store' | 'camera';
  status?: 'online' | 'offline';
  children?: DeviceNode[];
}

// 2. 报警事件数据模型
export interface AlarmEvent {
  eventId: string;
  timestamp: string;
  location: string;
  eventType: string; // e.g., '未戴口罩', '人员聚集'
  source: 'ai' | 'manual';
  severity: 'warning' | 'danger';
}

// 建议 AI 使用的 Mock 数据样例 (用于初始化 Zustand Store)
export const mockDeviceTree: DeviceNode[] = [
  {
    id: 'org-1', name: '星巴克大区', type: 'org',
    children: [
      {
        id: 'store-1', name: '高新旗舰店', type: 'store',
        children: [
          { id: 'cam-101', name: '大门入口全景', type: 'camera', status: 'online' },
          { id: 'cam-102', name: '收银台防损', type: 'camera', status: 'online' }
        ]
      }
    ]
  }
];

export const mockEvents: AlarmEvent[] = [
  { eventId: 'EVT-88231', timestamp: '2023-10-25 14:30', location: '星巴克-收银台', eventType: '未戴口罩', source: 'ai', severity: 'warning' },
  { eventId: 'EVT-88232', timestamp: '2023-10-25 15:00', location: '肯德基-后厨', eventType: '陌生人闯入', source: 'ai', severity: 'danger' }
];
```
