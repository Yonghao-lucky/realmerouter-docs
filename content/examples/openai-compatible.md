> 不清楚令牌和分组关系，先看 [令牌、分组与计费](/guides/token-billing)。

客户端或 SDK 里的 Base URL 通常填 `https://realmrouter.cn`，由客户端自动拼请求路径。下面是手写 curl，所以直接请求完整 endpoint；`/chat/completions` 和 `/v1/chat/completions` 当前都可用。

## 最小示例

```bash
curl --request POST \
  --url https://realmrouter.cn/chat/completions \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "gpt-5.4",
    "messages": [
      { "role": "user", "content": "hi" }
    ]
  }'
```

验证三件事：地址是否正确、Bearer 鉴权是否通过、分组是否支持该模型。

## 跑通后

-   统一输入结构 → [Responses 示例](/examples/responses)
-   传统消息结构 → [Chat Completions 示例](/examples/chat-completions)
-   图像能力 → [Images 示例](/examples/images)
-   音频能力 → [Audio 示例](/examples/audio)
-   写进项目代码 → [OpenAI SDK 接入](/sdk/openai)
