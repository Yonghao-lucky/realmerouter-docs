最通用的接入方式。学习成本低、迁移成本低，大多数客户端和 SDK 都能直接套用。

适用场景：文本对话、多模态输入、工具调用、Responses、Images、Audio。

## 开始前

-   已有 RealmeRouter 令牌，且分组支持你要用的模型
-   不清楚分组关系 → 先看 [令牌、分组与计费](/guides/token-billing)

## 基础规则

-   **Base URL**：`https://realmrouter.cn`
-   **鉴权**：`Authorization: Bearer <API_KEY>`

Base URL 是给客户端或 SDK 自动拼路径用的地址，不要在这个字段里手动补 `/chat/completions`。手写 curl 时可以直接请求具体 endpoint；当前 `https://realmrouter.cn/chat/completions` 和 `https://realmrouter.cn/v1/chat/completions` 都可用。

## 最小示例

```bash
curl --request POST \
  --url https://realmrouter.cn/chat/completions \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "gpt-5.4",
    "messages": [
      {"role": "user", "content": "用两句话介绍 RealmeRouter API。"}
    ]
  }'
```

## 排错

-   **有令牌但请求失败** → 检查分组是否支持该模型，不是先怀疑 curl 写法
-   **和 Claude/Gemini 原生格式混用** → 这条线只走 OpenAI 格式，原生格式见对应页面
-   **建议顺序**：先用 curl 验证 → 再接客户端或 SDK → 最后做复杂配置

## 跑通后

-   写项目代码 → [OpenAI SDK 接入](/sdk/openai)
-   聊天结构 → [Chat Completions 示例](/examples/chat-completions)
-   统一输入 → [Responses 示例](/examples/responses)
-   图像能力 → [Images 示例](/examples/images)
-   音频能力 → [Audio 示例](/examples/audio)
-   已有 Claude 原生代码 → [Claude 原生接入](/api/claude-native)
-   已有 Gemini 原生代码 → [Gemini 原生接入](/api/gemini-native)
