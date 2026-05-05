# SmartEyeGUI

跨平台视频监控桌面应用，基于 Tauri v2 + Vue 3 + TypeScript + Vite 构建。

## 环境要求

- Node.js >= 18
- Rust >= 1.77.2
- 系统依赖参见 [Tauri 官方文档](https://v2.tauri.app/start/prerequisites/)

## 项目结构

```
SmartEyeGUI/
├── src/                  ← 前端代码（Vue 3 + TypeScript）
│   ├── App.vue           ← 根组件
│   ├── main.ts           ← 前端入口文件
│   ├── components/       ← Vue 组件
│   └── assets/           ← 静态资源（图片、样式等）
│
├── src-tauri/            ← Rust 后端代码
│   ├── src/
│   │   ├── main.rs       ← Rust 程序入口
│   │   └── lib.rs        ← Tauri 命令定义（前后端通信桥梁）
│   ├── Cargo.toml        ← Rust 依赖管理
│   └── tauri.conf.json   ← 应用配置（窗口、打包设置等）
│
├── index.html            ← SPA 入口 HTML
├── package.json          ← 前端依赖和脚本
└── vite.config.ts        ← Vite 构建配置
```

## 前端 vs 后端

| | 前端（主要工作区域） | 后端（需要时才碰） |
|---|---|---|
| 语言 | Vue 3 + TypeScript | Rust |
| 目录 | `src/` | `src-tauri/src/` |
| 依赖管理 | `package.json` → `npm install` | `Cargo.toml` → 自动管理 |

## 快速开始

```bash
# 安装依赖（首次克隆后执行一次）
npm install

# 启动开发模式（热更新，改前端代码会自动刷新）
npx tauri dev
```

编辑 `src/` 下的文件，桌面窗口会实时更新。

## 开发说明

### 写前端代码

- 新建组件 → 在 `src/components/` 下创建 `.vue` 文件
- 修改主界面 → 编辑 `src/App.vue`
- 添加路由 → 需安装 `vue-router`（当前项目尚未配置）

### 前后端通信

前端不能直接访问系统 API（文件、网络等），需要通过 Tauri 命令与 Rust 后端通信：

```
Vue 组件 → invoke("命令名", { 参数 }) → Rust 函数 → 返回结果
```

新增后端能力：在 `src-tauri/src/lib.rs` 中写 Rust 函数，注册为 Tauri 命令。

## 常用命令

```bash
# 开发模式
npx tauri dev

# 仅检查前端类型
npx vue-tsc -b

# 仅构建前端
npm run build

# 打包成可执行程序
npx tauri build
```

打包产物位于 `src-tauri/target/release/bundle/`：
- macOS → `.app` + `.dmg`
- Windows → `.exe` + `.msi`
- Linux → `.deb` / `.AppImage`
