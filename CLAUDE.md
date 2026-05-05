# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在本仓库中工作时提供指导。

## 项目概述

SmartEyeGUI 是一个跨平台视频监控桌面应用，使用 **Tauri v2**（Rust 后端）+ **Vue 3** + **TypeScript** + **Vite** 构建，目标平台为 Windows、Linux 和 macOS。

- **产品名称**: SmartEyes
- **包标识符**: `com.smarteye.gui`

## 常用命令

```bash
# 开发模式（启动 Vite 开发服务器 + Tauri 窗口，支持热更新）
npx tauri dev

# 仅对前端进行类型检查
npx vue-tsc -b

# 构建生产应用（类型检查 + Vite 构建 + Rust 编译 + 打包）
npx tauri build

# 仅构建前端（不包含 Rust/Tauri）
npm run build
```

构建产物输出到 `src-tauri/target/release/bundle/`（macOS: `.app` + `.dmg`）。

## 架构

采用 Tauri 的双进程架构：

- **前端**（`src/`）：Vue 3 SPA，使用 `<script setup>` SFC，由 Vite 打包。通过 `@tauri-apps/api` 与 Rust 后端通信。
- **后端**（`src-tauri/`）：Rust 进程。入口为 `src-tauri/src/main.rs`，调用 `src-tauri/src/lib.rs` 中定义的 `app_lib::run()`。Tauri 命令（可从 JS 调用的 Rust 函数）在 `lib.rs` 的 builder 中注册。

IPC 权限由 `src-tauri/capabilities/default.json` 控制——新增 Tauri 命令或插件访问权限需要在该文件中声明。

## 关键配置文件

| 文件 | 用途 |
|------|------|
| `src-tauri/tauri.conf.json` | 应用元数据、窗口配置、构建路径、打包设置 |
| `src-tauri/Cargo.toml` | Rust 依赖（crate 名称: `app_lib`） |
| `package.json` | 前端依赖和脚本 |
| `vite.config.ts` | Vite 打包配置 |
| `tsconfig.app.json` | 应用代码 TypeScript 配置 |

## 注意事项

- 尚未配置代码检查、格式化或测试工具。
- `index.html` 标题仍为 "smarteye-tmp"，需更新为 "SmartEyes"。
- `package.json` name 为 "smarteye-tmp"，需更新为项目名。
- `tauri.conf.json` 中 CSP 已禁用（`"csp": null`），生产环境需收紧。
