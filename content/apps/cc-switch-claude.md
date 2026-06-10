> 建议配置过程中关掉 Claude Code 终端。

## 开始前先准备好

-   下载 [CC Switch](https://github.com/farion1231/cc-switch/releases)
-   RealmeRouter 令牌（如果还没有，先去看 [创建令牌](/guides/token)）
-   已安装 Claude Code CLI（[下载地址](https://claude.com/product/claude-code)）

不清楚分组和模型支持的关系，先看 [令牌、分组与计费](/guides/token-billing)。

**关键地址：** `https://realmrouter.cn`（不需要加 `/v1`）

![CC Switch 下载页与主界面入口](/assets/cc-switch/download-release.png)

## 配置流程

1.  进入 Claude 页面，添加供应商
2.  填写 API Key 和请求地址
3.  配置模型名字映射（如果要用 GPT 模型）
4.  测试通过后启用
5.  在设置页开启 Claude Code 相关开关

## 第一步：添加供应商

切到 **Claude** 标签页，点击右上角 **+**，选择 **自定义配置**，填写一个本地识别用的名称。

![CC Switch 主界面中的 Claude 标签与添加按钮](/assets/cc-switch/claude-1.png)

## 第二步：填写 API Key 和请求地址

最关键的三项：

-   **供应商名称**：本地识别用，不影响请求
-   **API Key**：你的 RealmeRouter 令牌
-   **请求地址**：`https://realmrouter.cn`

> 地址不要加 `/v1`，和 Codex 路线不同。

![Claude 供应商自定义配置中的名称、API Key 与请求地址](/assets/cc-switch/claude-2.png)

## 第三步：配置模型名字映射

**如果要在 Claude Code 里用 GPT 模型，这一步必须做。**

Claude Code 只接受 Claude 风格的模型名，CC Switch 会把你选的模型"翻译"过去：

1.  展开 **高级选项**
2.  点击 **获取模型列表**
3.  选择你实际想用的模型，比如 `gpt-5.4`
4.  点击 **一键设置生效**
5.  点击 **保存**

![Claude 供应商高级选项中的模型映射设置](/assets/cc-switch/modle-alias.png)

## 第四步：测试并启用

点击 **测试**，看到运行正常提示后再点击 **启用**。

![Claude 供应商列表中的测试与启用按钮](/assets/cc-switch/claude-3.png)

## 第五步：开启 Claude Code 设置

点击左上角齿轮进入设置页，确认以下开关已打开：

-   **应用到 Claude Code 插件**：同步供应商切换到 Claude Code 插件
-   **跳过 Claude Code 初次安装确认**：跳过默认登录确认流程

![设置页中的 Claude Code 插件同步与跳过初次安装确认开关](/assets/cc-switch/claude-5.png)

## 第六步：验证

打开终端，输入 `claude`，发一条消息，确认能正常回复。

![Claude Code 终端中的启动与对话验证](/assets/cc-switch/claude-6.png)

## 排错

-   测试失败 → 检查 API Key 是否完整，地址是否为 `https://realmrouter.cn`
-   第三方模型报模型名错误 → 回到供应商编辑页，展开高级选项重新做模型映射
-   测试通过但 Claude Code 不能用 → 去掉本地附加配置，只保留最小配置
-   切换后走旧配置 → 彻底关闭终端，重新添加配置
-   模型返回 503 → 模型广场确认当前令牌分组是否支持该模型

更多问题看 [常见问题](/faq)。
