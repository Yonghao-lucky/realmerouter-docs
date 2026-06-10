适合已有 Anthropic SDK 项目，只需改 `apiKey` 和 `baseURL`，继续沿用 `messages.create`。

> 新项目建议优先走 [OpenAI SDK 接入](/sdk/openai)。

## 准备环境变量

```bash
export ANTHROPIC_API_KEY="your_api_key_here"
export ANTHROPIC_BASE_URL="https://realmrouter.cn"
```

## Node.js

```bash
npm install @anthropic-ai/sdk
```

```js
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
  baseURL: process.env.ANTHROPIC_BASE_URL || "https://realmrouter.cn",
});

const message = await anthropic.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 1000,
  messages: [
    {
      role: "user",
      content: [{ type: "text", text: "请简要说明你接入的是哪个网关。" }],
    },
  ],
});

console.log(message.content);
```

## Python

```bash
pip install anthropic
```

```python
import anthropic
import os

client = anthropic.Anthropic(
    api_key=os.environ["ANTHROPIC_API_KEY"],
    base_url=os.environ.get("ANTHROPIC_BASE_URL", "https://realmrouter.cn"),
)

message = client.messages.create(
    model="claude-sonnet-4-20250514",
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": [{"type": "text", "text": "请简要说明你接入的是哪个网关。"}]
        }
    ],
)

print(message.content)
```

## 排错

-   **手动拼 `/claude`** → 用根地址 `https://realmrouter.cn`，SDK 自己处理路径
-   **请求失败** → 检查分组是否支持该 Claude 模型
-   **误以为要手动补 `anthropic-version`** → 官方 SDK 会自动处理头部
