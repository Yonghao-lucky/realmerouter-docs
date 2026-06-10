这类工具底层大多走 OpenAI Compatible，地址统一填 `https://realmrouter.cn`。

## FluentRead

| 项目 | 填写 |
| --- | --- |
| 翻译服务 | `NewAPI` 或自定义服务名 |
| 访问令牌 | 你的 RealmeRouter 令牌 |
| NewAPI 接口 | `https://realmrouter.cn` |
| 模型 | 从列表选择或手动输入模型名 |

## Lunatranslator

1.  进入设置 → 翻译设置 → 大模型
2.  基于"大模型通用接口"模板新增接口
3.  API 地址填 `https://realmrouter.cn`，填入令牌
4.  **刷新模型列表**，选中模型并启用

> 很多人不是 Key 错了，而是加了接口但没刷新模型列表。

## LangBot

LangBot 是机器人开发平台，除了聊天模型还涉及 embedding、知识库和流水线。

| 项目 | 填写 |
| --- | --- |
| 模型供应商 | `NewAPI` 或自定义 OpenAI 兼容供应商 |
| API 地址 | `https://realmrouter.cn` |
| API Key | 你的 RealmeRouter 令牌 |

接入顺序：先加模型 → 挂流水线 → 会话调试或机器人对话验证。

**如果要做知识库**：还需要额外添加 embedding 模型，新建知识库时选中该向量模型。聊天模型接通不等于知识库能用。

## 排错

-   **地址填错** → 填根域名 `https://realmrouter.cn`，不要自己拼 `/v1/chat/completions`
-   **聊天能跑但知识库不能跑** → embedding 模型没配或没选
-   **接口加了但模型列表没刷新** → Lunatranslator 和 LangBot 需要显式刷新模型列表
