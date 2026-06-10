> 新项目建议走 [OpenAI 兼容接入](/api/openai-compatible)。

## curl 示例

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
      { "role": "user", "content": "Hello, Claude" }
    ]
  }'
```

## Python SDK

```python
import anthropic

client = anthropic.Anthropic(
    api_key="your_api_key_here",
    base_url="https://realmrouter.cn",
)

message = client.messages.create(
    model="claude-sonnet-4-20250514",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Hello, Claude"}
    ],
)

print(message.content)
```

## 排错

-   **用了 Bearer 头** → 这条线用 `x-api-key`
-   **和 OpenAI 格式混写** → 走 Claude 原生就用 Claude 字段
-   **格式对但失败** → 检查分组是否支持该 Claude 模型
