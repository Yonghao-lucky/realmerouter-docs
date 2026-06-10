编辑器集成优先走 **OpenAI Compatible**，地址统一用 `https://realmrouter.cn`。

> 如果客户端明确要求填到 `/v1`，再按它的约定补。

## Cursor

Cursor 先区分两种情况：

-   **Cursor 本体**：只有在 Settings → Models 里能启用 `OpenAI API Key` 和 `Override OpenAI Base URL` 时，才适合直接接 RealmeRouter。这个能力受版本和订阅影响，且通常只覆盖标准聊天模型，Tab Completion、部分 Agent 能力可能仍走 Cursor 内置模型。
-   **Cursor 助手 / bridge**：如果当前 Cursor 版本或套餐没有自定义 Base URL 入口，就用开源 Cursor 助手 / bridge 类工具；接入后就是常规 BYOK 配置。

可填写的核心项：

| 项目 | 填写 |
| --- | --- |
| API Key | 你的 RealmeRouter 令牌 |
| Base URL | 优先 `https://realmrouter.cn`；工具明确要求 OpenAI API base 时用 `https://realmrouter.cn/v1` |
| 模型 | 先用一个稳定的通用模型验证 |

**注意**：确认请求真的发到了 RealmeRouter，而不是还在走官方端点。不要把完整 `/chat/completions` 填进 Base URL。

## Continue

Continue 把聊天模型和自动补全模型拆开了，分别配置：

```json
{
  "models": [
    {
      "model": "gpt-5.4",
      "provider": "openai",
      "apiKey": "your_api_key_here",
      "apiBase": "https://realmrouter.cn",
      "title": "GPT-5.4 RealmeRouter"
    }
  ],
  "tabAutocompleteModel": {
    "title": "Autocomplete",
    "provider": "openai",
    "model": "gpt-5.4",
    "apiKey": "your_api_key_here",
    "apiBase": "https://realmrouter.cn"
  }
}
```

-   `models`：聊天、编辑、Agent 交互
-   `tabAutocompleteModel`：代码自动补全

> 想控成本：聊天用强模型，自动补全单独换更便宜的小模型。

## 排错

-   **看不到模型** → 检查客户端是否自动拼了额外路径，令牌分组是否支持该模型
-   **聊天能用但补全不能用** → 给自动补全单独换一个更稳的模型
-   **界面显示已连接但请求没走对** → 先用 [最小 curl 示例](/examples/openai-compatible) 验证接口本身
