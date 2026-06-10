> 项目地址：[https://github.com/jlcodes99/cockpit-tools](https://github.com/jlcodes99/cockpit-tools)

## 这是什么

Cockpit Tools 是一款通用的 AI IDE 账号管理桌面工具，支持 **Codex、Cursor、GitHub Copilot、Windsurf、Kiro、Gemini CLI、CodeBuddy、Trae、Zed** 等 12+ 平台，实现多账号切换、配额监控和多开实例管理。

支持 macOS、Windows、Linux，界面支持 18 种语言（含简体中文）。

## 主要功能

-   **一键切号**：快速切换不同账号，无需手动登录登出
-   **多开实例**：同一平台多账号并行运行，各自绑定不同项目
-   **配额监控**：实时查看各模型剩余配额和重置时间
-   **唤醒任务**：定时唤醒 AI 模型，提前触发配额重置周期
-   **设备指纹**：生成和管理设备指纹，降低风控风险
-   **可视化仪表盘**：一站式查看所有平台账号状态

## 安装

### macOS（Homebrew）

```bash
brew tap jlcodes99/cockpit-tools https://github.com/jlcodes99/cockpit-tools
brew install --cask cockpit-tools
```

如果提示"应用已损坏"：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Cockpit Tools.app"
```

### 手动下载

前往 [GitHub Releases](https://github.com/jlcodes99/cockpit-tools/releases) 下载对应安装包：

-   macOS：`.dmg`（Apple Silicon / Intel）
-   Windows：`.msi`（推荐）或 `.exe`
-   Linux：`.deb` / `.rpm` / `.AppImage`

## 基本使用

1.  打开 Cockpit Tools，进入仪表盘查看各平台状态
2.  选择目标平台（如 Codex），导入账号（支持 OAuth、Token、本地导入）
3.  选择账号，点击切换，自动注入到对应 IDE
4.  需要多开时，在实例管理页面创建新实例，绑定不同账号

## Codex API 服务

Cockpit Tools 内置 CLIProxyAPI sidecar，切换 Codex 账号后可自动同步 API 服务配置。Base URL、API Key 和使用方式保持不变。

## 排错

-   **macOS 提示已损坏** → 终端执行：
    
    ```
    sudo xattr -rd com.apple.quarantine "/Applications/Cockpit Tools.app"
    ```
    
-   **配额刷新不及时** → 设置中缩短自动刷新间隔（推荐 5-10 分钟）
-   **WebSocket 端口冲突** → 设置中修改端口号，或关闭 WebSocket（不用插件联动时）
