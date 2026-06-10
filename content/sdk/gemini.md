适合已有 Google GenAI SDK 项目，只需改 `api_key` 和 `base_url`。只适用于 Gemini 模型。

> 新项目建议优先走 [OpenAI SDK 接入](/sdk/openai)。

## 准备环境变量

```bash
export GEMINI_API_KEY="your_api_key_here"
```

## Python

```bash
pip install -U google-genai
```

```python
from google import genai
from google.genai import types
import os

client = genai.Client(
    api_key=os.environ["GEMINI_API_KEY"],
    http_options=types.HttpOptions(base_url="https://realmrouter.cn"),
)

response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="请用一句话介绍 RealmeRouter API。",
)

print(response.text)
```

## Node.js

```bash
npm install @google/genai
```

```js
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    baseUrl: "https://realmrouter.cn",
  },
});

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: "请用一句话介绍 RealmeRouter API。",
});

console.log(response.text);
```

## 排错

-   **手动拼 `/gemini`** → 用根地址 `https://realmrouter.cn`，SDK 自己处理路径
-   **请求失败** → 检查分组是否支持该 Gemini 模型
-   **拿 Gemini SDK 调非 Gemini 模型** → 这条线只适用于 Gemini
