> 项目地址：[https://github.com/BigPizzaV3/CodexPlusPlus](https://github.com/BigPizzaV3/CodexPlusPlus)

## 这是什么

Codex++ 是面向 Codex App 的外部增强启动器和管理工具。它不修改 Codex 原始安装文件，通过外部 launcher 启动 Codex 并注入增强脚本。

## 主要功能

-   **插件入口解锁**：API Key 模式下原生插件入口不可用，Codex++ 直接解锁
-   **中转注入**：支持多个中转配置，把模型请求转到自定义兼容 API
-   **会话管理**：会话删除、Markdown 导出、项目移动
-   **会话同步**：切换官方账号和 API 模式，都不会丢失会话
-   **用户脚本**：独立管理，启动时注入自定义脚本
-   **Provider 同步**：切换供应商后旧会话仍可见
-   **自动更新**：通过 GitHub Release 检测更新

## 下载安装

从 [GitHub Releases](https://github.com/BigPizzaV3/CodexPlusPlus/releases) 下载：

-   Windows：`CodexPlusPlus-*-windows-x64-setup.exe`
-   macOS Intel：`CodexPlusPlus-*-macos-x64.dmg`
-   macOS Apple Silicon：`CodexPlusPlus-*-macos-arm64.dmg`

安装后有两个入口：

-   **Codex++**：静默启动，只负责启动 Codex 并注入增强功能
-   **Codex++ 管理工具**：控制面板，用于配置中转、管理增强功能和用户脚本

## 中转注入使用方法

适合已经在 Codex 中完成官方账号登录，同时想把模型请求转到自定义 API 的场景。

如果你是通过 RealmeRouter / RealmeRouter / BYOK 方式接入 Codex，并且遇到原版 Codex 看不到插件入口、plugins/tools 不可用、会话切换后丢失，这一页就是对应方案。

1.  打开管理工具的"中转注入"页面
2.  确认已检测到 ChatGPT 登录状态
3.  添加中转配置，`Base URL` 填 `https://realmrouter.cn/v1`
4.  `API Key` 填 RealmeRouter 令牌，模型选择令牌分组支持的模型
5.  选择配置并应用
6.  启动 Codex++

Codex++ 会自动在 `~/.codex/config.toml` 中写入对应 provider 配置。

想切回官方登录态，在"中转注入"页面点击清除 API 模式即可。

> 按 Codex++ 官方 README 的说明，启用中转注入模式后，插件入口解锁和强制安装开关会提示"中转注入模式下无需开启"。也就是说，这条路线的关键不是再找一个插件开关，而是应用中转注入配置并从 Codex++ 入口启动。

## 和 CC Switch 的关系

CC Switch 负责快速生成 Codex 的 RealmeRouter provider 配置；Codex++ 负责从增强入口启动 Codex，并提供中转注入、会话同步、用户脚本等能力。

只想让模型请求走 RealmeRouter，可以先用 [CC Switch 配置 Codex](/apps/cc-switch)。如果还需要 Codex App 里的插件入口或增强能力，就改从 Codex++ 入口启动。

## 常见问题

-   **Codex++ 菜单没出现** → 确认是从 Codex++ 入口启动，不是原版 Codex
-   **插件显示后端连不上** → 重启 Codex++，或在管理工具查看日志
-   **已经用 CC Switch 配好但插件不可用** → 配置可以继续用；启动入口换成 Codex++
-   **macOS 提示无法打开** → 系统设置 → 隐私与安全性 → 允许打开（未签名应用）
