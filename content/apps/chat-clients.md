> Cherry Studio 已单独整理，见 [Cherry Studio 接入](/apps/cherry-studio)。

这些客户端虽然字段名不完全一样，但本质上都是同一件事：

-   走 OpenAI Compatible 方式接入
-   API Key 填你的 RealmeRouter 令牌
-   地址填根域名 `https://realmrouter.cn`

> 不管字段叫"站点地址"、"Base URL"还是"API Host"，都先按根域名填最稳。

* * *

## Next Chat

支持一键导入，示例链接格式：

```text
https://app.nextchat.dev/#/?settings={"key":"<YOUR_API_KEY>","url":"https://realmrouter.cn"}
```

-   **API Key**：你的 RealmeRouter 令牌
-   **URL**：`https://realmrouter.cn`

## Lobe Chat

应用配置 → 语言模型 → OpenAI：

-   **API Key**：你的 RealmeRouter 令牌
-   **Base URL**：`https://realmrouter.cn`

填完后点击获取模型列表，手动启用需要的模型。

## Chatbox

-   **模型提供方**：`OpenAI API`
-   **API Key**：你的 RealmeRouter 令牌
-   **API Base URL**：`https://realmrouter.cn`
-   **模型名**：手动填一个确认可用的模型 ID（如 `gpt-5.4`）

> 模型列表看不到不代表不能用，先手动填模型名验证联通性。

## ChatWise

新增一个 `OpenAI Compatible` 提供商：

-   **提供商类型**：`OpenAI Compatible`
-   **API 地址**：`https://realmrouter.cn`
-   **API Key**：你的 RealmeRouter 令牌

保存后选择可用模型开始对话。

## uTools-ChatGPT 助手

-   **接入方式**：自定义 / OpenAI Compatible
-   **API Key**：你的 RealmeRouter 令牌
-   **API Base URL**：`https://realmrouter.cn`
-   **模型**：先填一个可用的聊天模型做联通测试

* * *

## 排错

-   **只让填"站点地址"** → 直接填 `https://realmrouter.cn`
-   **提示模型不存在** → 确认模型名和平台实际开放的一致
-   **能保存但无法请求** → 检查令牌权限、地址是否填错、客户端是否重复拼接了路径
