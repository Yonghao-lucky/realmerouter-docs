Responses 用统一的 `input` 结构，适合新项目和需要混合文本、图片等多模态输入的场景。

> 已有 `messages` 代码？直接看 [Chat Completions 示例](/examples/chat-completions)。

手写 HTTP 请求时可以直接请求 `https://realmrouter.cn/responses`；`https://realmrouter.cn/v1/responses` 当前也可用。客户端或 SDK 的 Base URL 字段不要填写完整 endpoint，按客户端要求填根域名或 `/v1`。

## 最小文本请求

```bash
curl --request POST \
  --url https://realmrouter.cn/responses \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "gpt-5.4",
    "input": "请用三句话概括 RealmeRouter API 的定位。"
  }'
```

## 图像输入

```bash
curl --request POST \
  --url https://realmrouter.cn/responses \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "gpt-5.4",
    "input": [
      {
        "role": "user",
        "content": [
          { "type": "input_text", "text": "请描述图中的主要内容。" },
          {
            "type": "input_image",
            "image_url": "https://images.unsplash.com/photo-1518717758536-85ae29035b6d"
          }
        ]
      }
    ]
  }'
```

## 排错

-   **请求失败** → 先检查分组是否支持该模型
-   **和 Chat Completions 混写** → Responses 用 `input`，不要套 `messages`
-   **建议顺序**：先跑文本请求 → 成功后再加图片
