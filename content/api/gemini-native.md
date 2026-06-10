适合已有 Gemini 原生代码、要保留 `generateContent` 调用方式的场景。只适用于 Gemini 模型。

> 新项目建议优先走 [OpenAI 兼容接入](/api/openai-compatible)。

## 基础规则

| 项目 | 值 |
| --- | --- |
| Base URL | `https://realmrouter.cn` |
| 非流式 | `POST /v1beta/models/{model}:generateContent` |
| 流式 SSE | `POST /v1beta/models/{model}:streamGenerateContent?alt=sse` |
| 鉴权头 | `x-goog-api-key: <API_KEY>` |

> 和 OpenAI 不同：头是 `x-goog-api-key`，请求体用 `contents` + `parts`，不是 `messages`。

## 非流式示例

```bash
curl --request POST \
  --url "https://realmrouter.cn/v1beta/models/gemini-2.5-flash:generateContent" \
  --header "Content-Type: application/json" \
  --header "x-goog-api-key: $ERGOUZI_API_KEY" \
  --data '{
    "contents": [
      {
        "role": "user",
        "parts": [{"text": "请用一句话介绍 RealmeRouter API。"}]
      }
    ]
  }'
```

## 流式 SSE 示例

```bash
curl --request POST \
  --url "https://realmrouter.cn/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse" \
  --header "Content-Type: application/json" \
  --header "x-goog-api-key: $ERGOUZI_API_KEY" \
  --data '{
    "contents": [
      {
        "role": "user",
        "parts": [{"text": "给我一个 3 条的集成建议清单。"}]
      }
    ]
  }'
```

## 排错

-   **用这条路调非 Gemini 模型** → 这条线只适用于 Gemini 模型
-   **用了 Bearer 头** → 这里用 `x-goog-api-key`，不是 `Authorization: Bearer`
-   **请求体写成 OpenAI 格式** → 用 `contents` + `parts`，不是 `messages`
