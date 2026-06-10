> 建议配置过程中关掉 Codex 软件。

> 配置方式本质上相通，很多别的应用也都可以借鉴 Codex 这条配置思路。建议先把 Codex 配好，拿到这本"焚决"，再让 Codex 帮你继续配其他应用。

## 开始前先准备好

-   下载 [CC Switch](https://github.com/farion1231/cc-switch/releases)
-   RealmeRouter 令牌（如果还没有，先去看 [创建令牌](/guides/token)）
-   安装 Codex ，微软商店搜索下载或（[GitHub 镜像](https://github.com/Wangnov/codex-app-mirror/releases) 下载）

不清楚分组和模型支持的关系，先看 [令牌、分组与计费](/guides/token-billing)。

**关键地址：** `https://realmrouter.cn/v1`（注意要加 `/v1`）

![CC Switch 下载页与主界面入口](/assets/cc-switch/download-release.png)

## 配置流程

1.  进入 Codex 页面，添加供应商
2.  填写 API Key、请求地址和模型
3.  测试通过后启用

## 第一步：添加供应商

在 CC Switch 顶部切换到 **Codex**，点击右上角 **+**，选择 **自定义配置**，填写一个本地识别用的名称。

![CC Switch 主界面中的 Codex 标签与添加按钮](/assets/cc-switch/openai-1.png)

 

![Codex 供应商页面中的自定义配置与名称填写](/assets/cc-switch/openai-2.png)

## 第二步：填写 API Key、请求地址和模型

最关键的三项：

-   **API Key**：你的 RealmeRouter 令牌
-   **API 请求地址**：`https://realmrouter.cn/v1`
-   **模型名称**：建议先用 `gpt-5.4`

> 地址必须加 `/v1`，只写根域名测试会失败。

![Codex 供应商表单中的 API Key、地址与模型](/assets/cc-switch/openai-3.png)

## 第三步：确认配置文件自动生成

CC Switch 会自动生成 `auth.json` 和 `config.toml`。

建议用 **+** 新增配置，不要修改已有配置，避免互相覆盖。

确认以下几点：

-   `base_url = "https://realmrouter.cn/v1"` 写在 `[model_providers.custom]` 块里
-   使用 `gpt-5.4` 时可勾选 **1M 上下文窗口**

![CC Switch 自动生成的 auth.json 与 config.toml](/assets/cc-switch/openai-4.png)

## 第四步：测试并启用

点击 **测试**，看到运行正常提示后再点击 **启用**。

![Codex 供应商列表中的测试与启用按钮](/assets/cc-switch/openai-5.png)

## 插件入口怎么办

CC Switch 负责把 Codex 的模型请求切到 RealmeRouter，也就是常说的 BYOK / 自定义 API 配置。插件入口不是 RealmeRouter 后台开关，而是 Codex 客户端侧能力。

如果你从原版 Codex 启动后看不到插件入口，或者 API Key 模式下插件、tools、外部增强能力不可用，请改用 [Codex++](/ai-guides/codex-plus-plus) 启动 Codex：

-   在 RealmeRouter 控制台创建令牌
-   在 Codex++ 管理工具里添加中转配置
-   `Base URL` 填 `https://realmrouter.cn/v1`
-   `API Key` 填 RealmeRouter 令牌
-   模型选择当前令牌分组支持的模型
-   之后从 **Codex++** 入口启动，不要直接打开原版 Codex

在 Codex++ 的中转注入模式下，不需要额外开启"插件入口解锁"或"强制安装"开关；关键是应用中转注入配置后从 Codex++ 入口启动。

## 排错

-   测试失败 → 检查地址是否写了 `/v1`
-   模型不可用 → 换成当前分组支持的模型，如 `gpt-5.4`
-   切换后 Codex 无法使用 → 退出 Codex 重新打开，若不行删除 `config.toml` 重新添加
-   配置RealmeRouter后插件入口没有了 → 用 [Codex++](/ai-guides/codex-plus-plus) 启动 Codex

更多问题看 [常见问题](/faq)。
