> 新项目建议走 [OpenAI 兼容接入](/api/openai-compatible)。只适用于 Gemini 模型。

## 非流式

```bash
curl --request POST \
  --url "https://realmrouter.cn/v1beta/models/gemini-2.5-flash:generateContent" \
  --header "Content-Type: application/json" \
  --header "x-goog-api-key: $ERGOUZI_API_KEY" \
  --data '{
    "contents": [
      {
        "role": "user",
        "parts": [{"text": "Why should I use RealmeRouter API?"}]
      }
    ]
  }'
```

## 流式 SSE

```bash
curl --request POST \
  --url "https://realmrouter.cn/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse" \
  --header "Content-Type: application/json" \
  --header "x-goog-api-key: $ERGOUZI_API_KEY" \
  --data '{
    "contents": [
      {
        "role": "user",
        "parts": [{"text": "给我一个 5 点的集成建议清单。"}]
      }
    ]
  }'
```

## Python SDK

```python
from google import genai
from google.genai import types

client = genai.Client(
    api_key="your_api_key_here",
    http_options=types.HttpOptions(base_url="https://realmrouter.cn"),
)

response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="hi~",
)

print(response.text)
```

## 排错

-   **用了 Bearer 头** → 这条线用 `x-goog-api-key`
-   **请求体写成 OpenAI 格式** → 用 `contents` + `parts`，不是 `messages`
-   **拿非 Gemini 模型测试** → 这条线只适用于 Gemini
