用官方 OpenAI SDK 接入 RealmeRouter，只需改 `apiKey` 和 `baseURL`，代码结构不用动。

> 还没验证过接口？先跑 [OpenAI 兼容最小示例](/examples/openai-compatible)。

RealmeRouter 根域名已兼容 OpenAI SDK 的路径拼接，`baseURL` / `base_url` 填 `https://realmrouter.cn` 即可，不要手动拼 `/chat/completions`。

## 准备环境变量

```bash
export OPENAI_API_KEY="your_api_key_here"
```

## Node.js

```bash
npm install openai
```

```js
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://realmrouter.cn",
});

const response = await client.chat.completions.create({
  model: "gpt-5.4",
  messages: [{ role: "user", content: "请输出一句欢迎语。" }],
});

console.log(response.choices[0].message.content);
```

## Python

```bash
pip install openai
```

```python
from openai import OpenAI
import os

client = OpenAI(
    api_key=os.environ["OPENAI_API_KEY"],
    base_url="https://realmrouter.cn",
)

response = client.chat.completions.create(
    model="gpt-5.4",
    messages=[
        {"role": "user", "content": "请输出一句欢迎语。"}
    ],
)

print(response.choices[0].message.content)
```

## 排错

-   **`baseURL` 写错** → 用 `https://realmrouter.cn`，不要自己拼额外路径
-   **请求失败** → 先检查分组是否支持该模型，不是先怀疑 SDK
-   **Key 写死在代码里** → 本地用环境变量，部署时由环境注入
