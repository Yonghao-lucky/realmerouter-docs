适合已有 `messages` 结构代码的场景，迁移成本最低。

> 新项目建议看 [Responses 示例](/examples/responses)。

手写 HTTP 请求时可以直接请求 `https://realmrouter.cn/chat/completions`；如果你的工具要求 OpenAI API base，则按工具说明填写到 `https://realmrouter.cn/v1`，不要把完整 endpoint 填进 Base URL 字段。

## 最小文本请求

```bash
curl --request POST \
  --url https://realmrouter.cn/chat/completions \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "gpt-5.4",
    "messages": [
      {"role": "user", "content": "写一句简短的欢迎语。"}
    ]
  }'
```

## 多模态输入

```bash
curl --request POST \
  --url https://realmrouter.cn/chat/completions \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "gpt-5.4",
    "messages": [
      {
        "role": "user",
        "content": [
          {"type": "text", "text": "请描述这张图片。"},
          {
            "type": "image_url",
            "image_url": {
              "url": "https://images.unsplash.com/photo-1518717758536-85ae29035b6d"
            }
          }
        ]
      }
    ]
  }'
```

## Tools 调用

```json
{
  "model": "gpt-5.4",
  "messages": [
    { "role": "user", "content": "查询上海当前天气" }
  ],
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "get_current_weather",
        "description": "获取给定城市的天气",
        "parameters": {
          "type": "object",
          "properties": {
            "city": { "type": "string" }
          },
          "required": ["city"]
        }
      }
    }
  ],
  "tool_choice": "auto"
}
```

## 排错

-   **分组不支持模型** → 结构没问题但失败，先查分组
-   **和 Responses 混写** → 这条线用 `messages`，不要套 `input`
-   **建议顺序**：先跑文本 → 再加图片 → 最后引入 tools
