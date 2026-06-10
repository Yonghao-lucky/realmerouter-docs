适合已有 Anthropic Messages API 代码、不想改写成 OpenAI 风格的场景。

> 新项目建议优先走 [OpenAI 兼容接入](/api/openai-compatible)，成本更低。

## 基础规则

| 项目 | 值 |
| --- | --- |
| Base URL | `https://realmrouter.cn` |
| Endpoint | `POST /v1/messages` |
| 鉴权头 | `x-api-key: <API_KEY>` |
| 版本头 | `anthropic-version: 2023-06-01` |

> 和 OpenAI 不同，这里用 `x-api-key` 而不是 `Authorization: Bearer`。

## 最小示例

```bash
curl --request POST \
  --url https://realmrouter.cn/v1/messages \
  --header "content-type: application/json" \
  --header "x-api-key: $ERGOUZI_API_KEY" \
  --header "anthropic-version: 2023-06-01" \
  --data '{
    "model": "claude-sonnet-4-20250514",
    "max_tokens": 1024,
    "messages": [
      { "role": "user", "content": "请概括一下 RealmeRouter API 能做什么。" }
    ]
  }'
```

## 排错

-   **和 OpenAI 格式混写** → 走这条路就用 Claude 原生字段，不要混 Bearer 头
-   **忘了 `anthropic-version`** → 原生路线必须带版本头
-   **格式对但请求失败** → 检查分组是否支持该 Claude 模型
