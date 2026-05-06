# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

SmartEyeGUI 是一个跨平台视频监控桌面应用（产品名 SmartEyes），使用 **Tauri v2**（Rust 后端）+ **Vue 3** + **TypeScript** + **Vite** 构建。前端是纯客户端 SPA，当前所有数据来自 mock，无后端 API 集成。

- **包标识符**: `com.smarteye.gui`
- **Rust crate**: `app_lib`（`src-tauri/Cargo.toml` 中 name 为 `app`）

## 常用命令

```bash
# 开发模式（Vite 热更新 + Tauri 窗口）
npx tauri dev

# 前端类型检查
npx vue-tsc -b

# 生产构建（类型检查 + Vite + Rust 编译 + 打包）
npx tauri build

# 仅前端构建
npm run build
```

构建产物输出到 `src-tauri/target/release/bundle/`。

## 架构

### Tauri 双进程模型

- **前端**（`src/`）：Vue 3 SPA，`<script setup>` SFC + Composition API，Vite 打包。通过 `@tauri-apps/api` 的 `invoke()` 与 Rust 通信。
- **后端**（`src-tauri/`）：当前为 Tauri 脚手架，**零自定义 IPC 命令**。入口 `main.rs` → `lib.rs` 的 `app_lib::run()`。仅在 debug 模式注册 `tauri-plugin-log`。

新增 Rust 后端能力时：在 `lib.rs` 写命令函数 → `.invoke_handler()` 注册 → `src-tauri/capabilities/default.json` 声明权限。当前权限仅 `core:default`。

### 前端架构

**路由**（`src/router/index.ts`，3 条路由，全部 lazy-load）：

| 路径 | 视图 | 功能 |
|------|------|------|
| `/live` | `LiveView.vue` | 实时监控网格（4/6/9 宫格） |
| `/playback` | `PlaybackView.vue` | 历史视频回放 + 时间轴 |
| `/events` | `EventCenter.vue` | 告警事件列表与详情 |

**全局布局**：`App.vue` = `NavBar`（顶部 64px）+ `Sidebar`（左侧 260px，可折叠）+ `<router-view>`。所有页面共享同一 Shell。

**状态管理**（Pinia Composition API stores）：

| Store | 文件 | 职责 |
|-------|------|------|
| `useAppStore` | `stores/app.ts` | 活跃标签页、侧边栏折叠、告警计数、主题切换（`theme` + `toggleTheme()`，通过 `html.light` class 和 `localStorage` 持久化） |
| `useDevicesStore` | `stores/devices.ts` | 设备树（组织→门店→分组→摄像头）、选中状态、在线/离线统计 |
| `useVideoStore` | `stores/video.ts` | 监控网格模式、摄像头分配、分页、自动轮播 |
| `useEventsStore` | `stores/events.ts` | 告警事件列表、筛选、选中事件 |

**组件组织**（`src/components/`）：

- `common/` — `GlassPanel`、`GlowButton`、`Badge` 等可复用 UI 基础组件
- `layout/` — `NavBar`、`Sidebar`（应用壳）
- `device/` — `DeviceTree`、`DeviceTreeNode`（递归渲染设备树）
- `video/` — `VideoCell`（监控网格单元格，支持全屏 teleport）
- `playback/` — `VideoPlayer`、`TimelineController`（Canvas 绘制时间轴）、`SideContextPanel`
- `events/` — `EventFilter`、`EventTable`、`EventDetailModal`

**其他目录**：
- `src/composables/useClock.ts` — 响应式时钟（秒级更新）
- `src/types/index.ts` — 所有 TypeScript 接口定义
- `src/mock/data.ts` — 模拟数据（设备树、告警事件、时间轴片段）
- `src/style.css` — Tailwind v4 `@theme` 自定义设计令牌

### 设计系统

支持明暗双主题，通过 Tailwind v4 的 `@theme` 在 `src/style.css` 定义，`html.light` 选择器覆盖为浅色值。用户可通过导航栏按钮切换，偏好持久化到 `localStorage`。

**暗色主题**（默认，深色玻璃拟态）：

- 背景色：`bg-base`（`#0b1121`）、`bg-panel`（半透明深蓝 + `backdrop-blur-xl`）、`bg-component`（`#1e293b`）
- 强调色：`accent-cyan`（`#22d3ee`），用于按钮、活跃状态、发光效果
- 状态色：`success`（绿）、`warning`（琥珀）、`danger`（红）
- 字体：Inter（正文）、Roboto Mono（等宽/时间戳）

**浅色主题**（`html.light` 覆盖）：

- 背景色：`bg-base`（`#f1f5f9`）、`bg-panel`（半透明白 + `backdrop-blur-xl`）、`bg-component`（`#e2e8f0`）
- 强调色：`accent-cyan`（`#0891b2`），更深色调保证对比度
- 主题切换机制：`useAppStore.toggleTheme()` → 切换 `html.light` class → CSS 变量自动切换

**新增主题相关变量**（用于替换硬编码颜色）：`bg-timeline`、`bg-video-from`/`via`/`to`，均支持明暗双值。Canvas 绘制（`TimelineController`）通过 `getComputedStyle` 读取 CSS 变量以适配主题。

### 已知遗留问题

- `SearchBar.vue`、`DevicePanel.vue`、`Timeline.vue` 三个组件未被任何视图引用（被替代的旧版组件）
- `tauri.conf.json` 中 CSP 已禁用（`"csp": null`），生产环境需收紧
- 无代码检查、格式化或测试配置
