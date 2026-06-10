## 1\. 充Z比例如何？额度显示的$是什么意思？

> $是刀乐，站点一切以刀乐计算，只在充Z时，有一个汇率转换，7.3R兑换1刀，这是你实际的花费。

## 2\. 怎么收费，有哪些套餐，余额会清零吗

> 目前有按量计费、三天套餐、七天套餐、一月套餐，套餐从开通后开始计时。按量计费不用不会清零，套餐时间到了会过期。

## 3\. 0.2折分组是什么意思，应该选哪个

> 多个分组是历史遗留，直接选折扣最低的即可，在选择分组时也有对应的说明。

站长一直在降价，于是过去折扣高的分组就留存下来了，不用管，选当前最低的 **0.2折** 分组就行。

除了常规折扣分组之外，还有几种特殊分组：

-   **0.2折分组**：只能使用 GPT 模型（不包括 `gpt-image-2`），额度扣除 = 实际消耗 x 0.02
-   **0.3折快速组**：相比 0.2折组拥有更快的响应速度，其它的不变，额度扣除 = 实际消耗 x 0.03
-   **国产六折分组**：使用国产模型时需要用这个分组，额度扣除 = 实际消耗 x 0.06
-   **0.5折分组**：使用 Claude 模型时需要用这个分组，额度扣除 = 实际消耗 x 0.05
-   **订阅分组**：使用订阅套餐时，需要选择对应的订阅分组，可以在钱包-订阅，查看套餐消耗情况
-   **0.15折限时大酬宾**：不定时开放，开放时会在频道通知
-   **0.1折限时大酬宾**：不定时开放，开放时会在频道通知

如果还有其他分组疑问，可以直接去模型广场查看各模型具体支持哪些分组。

## 4\. 使用限时优惠分组，需要创建新令牌吗？

> 不需要。但是要手动在原令牌上修改分组，正在运行的任务会无感切换，不用停止任务，也不用重启软件。优惠到期后，也要手动改回能用的分组。

## 5\. 要登陆 GPT 或者 Claude 账号吗？有账号想共用怎么切换？

> 不用登陆账号，API 配置好就可以直接用，也不用担心封号，没有号可以封。

> 如果有 GPT 账号想和第三方 API 共用，用 CC Switch 切换配置即可：登录官方账号时切换到 **OpenAI Official** 配置，要使用第三方 API 时切换到已配置好的第三方 API。

## 6\. 排查网络和配置问题

> 配好了如果不能用，请先怀疑自己的网络，或者没配好，按如下顺序排查。

**第一步：测试账号**

去RealmeRouter网站控制台的操练场，直接做一轮对话测试。

-   操练场能用 → 问题在**本地配置或网络**
-   操练场也不能用 → 检查账号或令牌本身 → 记得要选择正确的分组和模型

**第二步：排查网络**

-   换一个 VPN 节点再测
-   优先使用虚拟网卡模式，不要使用系统代理模式
-   `client_gone`、流式中断、偶发超时这类问题，通常和网络有关

**第三步：排查配置**

1.  检查令牌是否创建在了正确分组
2.  不要修改 CC Switch 里原有配置，应该点击 `+` 新增
3.  Codex 额外检查 `base_url = "https://realmrouter.cn/v1"` 是否写在 `[model_providers.custom]` 块里
4.  启用配置后无法对话 → 退出 Codex 重新打开，不行就删除C盘 `~/.codex/config.toml` ，重新添加配置
5.  以上都不通 → 检查 CC Switch 版本，更新到最新版或回退到稳定版

很多"测试通了但正式使用不正常"的问题，本质是旧配置污染，没有清干净，多尝试以上解决办法，重启电脑后再试。

## 7\. 错误:无权创建或编辑 三天 分组令牌？

> 需要退出账号，重新登陆。

## 8\. Codex 如何汉化，或者如何改成中文界面？

> 直接在 Codex 里对话，让它把 UI 改成中文就行。然后重启软件，若不生效，重启电脑。前提是要科学上网，不生效就换节点。

## 9\. 遇到报错或不能用时的万能排查清单

> 遇到各种奇奇怪怪的报错，按这个顺序试一遍，通常能解决大部分问题。

1.  **确保开了虚拟网卡模式**：不要用系统代理模式，优先用虚拟网卡（TUN 模式）
2.  **换一个 VPN 节点**：很多玄学问题换个节点就好了
3.  **重开会话**：退出当前对话，新建一个会话再试
4.  **重启软件**：关掉 Codex / Claude Code / IDE，重新打开
5.  **删了配置重新配**：删掉 `.codex/config.toml` 或 CC Switch 里的配置，从头新建
6.  **重启电脑**：走到这一步还没好？重启试试，别笑，真的管用

以上步骤从轻到重，建议按顺序来，不要上来就重启电脑。

## 10\. 什么是焚决

> 得到了 Codex，就得到了“焚决”。Codex 几乎可以做任何事情，请尽情鞭笞它。

Codex 不仅能帮你写代码、调试、重构，还能：

-   帮你配置其他工具和环境
-   解答各种技术问题
-   做代码审查和优化建议
-   处理各种开发中的琐事

## 11\. 常见错误码和流式报错

> 大多数不是账号没了，而是配置不干净或网络链路中断。

**unexpected status 401 Unauthorized**

-   这是配置污染，和旧配置混淆了，不要改旧配置，而要新建配置
-   退出 Codex 后再重新启用配置
-   必要时删除 `.codex/config.toml` 后重建

**stream disconnected before completion**

-   `stream closed before response.completed`
-   `idle timeout waiting for SSE`

重点检查网络节点。

**client\_gone**

请求链路中断，优先判断网络或代理是否有波动。

**Reconnecting... 1/5，反复重连**

网络不稳定，先切换 VPN 节点。如果持续出现，需要手动配置代理，详见[第 27 条](#27-codex-%E4%B8%80%E7%9B%B4-reconnecting-15--55%E6%80%8E%E4%B9%88%E5%8A%9E)。

**503 No available channel for model ... under group ...**

当前令牌分组不支持这个模型。去模型广场确认该模型支持哪些分组，然后换个模型或换分组。详见[《令牌、分组与计费》](/guides/token-billing)。

## 12\. Trae CN 接入不成功怎么办

> 先看两件事：是不是最新版，以及是不是已经切到 IDE 模式。

-   先确认 Trae CN 已更新到较新版本
-   先确认已经切到 **IDE 模式**
-   只有在 IDE 模式下，"模型"里才会出现自定义模型相关入口
-   自定义请求地址填写 `https://realmrouter.cn/v1` 即可，不要再手动补 `/chat/completions`

如果第一次配置 Trae，可以直接去看[《Trae CN 接入》](/apps/trae-cn)，按图一步步填。

## 13\. Claude Code 中可以使用 GPT 模型吗？

> 可以，用 CC Switch 做模型名字映射。

原因是 Claude Code 会校验模型名，只接受 Claude 自家风格的模型名称，必须做模型名字映射。 如果你想实际调用 gpt-5.4、gpt-5.5 这类第三方模型，最稳的做法是用 [《CC Switch 配置 Claude Code》](/apps/cc-switch-claude) 里的模型名字映射功能。

> Claude Code 桌面端也支持名字映射，更新 CC Switch 到最新的版本，配置好Claude Desktop，打开顶部左侧本地路由开关。

## 14\. VS Code 里可以使用 Claude Code / Codex 扩展吗

> 可以。

-   **VS Code 里的 Codex 扩展**：配置是通的，可以直接使用，而且无需另外安装 codex
-   **Claude Code CLI 和 Claude Code 插件**：两者配置是通的，VS Code 插件和 CLI 共享配置
-   **Claude Code CLI / 插件** 和 **Claude 桌面端**：配置不通，要分别配置

## 15\. Codex 配置好，plugins 插件功能用不了？

> 下载安装 [Codex++](/ai-guides/codex-plus-plus)。

它是一个给 Codex App 做增强的外部启动器，不改原安装文件，主要作用就是解锁插件入口、会话同步，并补一些原生没有的管理功能。

## 16\. 模型焦虑？应该使用哪些模型？

> 首先 `gpt-5.4` 就足够覆盖绝大部分场景。国外模型，几乎可以言出法随，国内模型，隔着代差，可能还处于去年国外模型的代码水平。

**核心原则：`gpt-5.4` 能解决的就用 `gpt-5.4`，搞不定的再升级**

`gpt-5.5` 能力更强，但思考推理耗时更长一点，会主动迭代测试，建议复杂的开发场景使用。

**模型特点：**

-   `gpt-5.4`：代码能力强，执行稳定，性价比高，首选
-   `gpt-5.5`：复杂重构、长链路调试、跨文件联动
-   `opus 4.6` / `opus 4.7`：规划、文档、设计、流程说明
-   国内模型（`deepseek v4 pro`、`kimi 2.6`、`mimo 2.5 pro`）：基础代码、常规改写够用，但复杂任务明显无法胜任

## 17\. 1M 上下文是什么意思，怎么设置？

> 上下文（Context Window）是模型单次对话中能"看到"的内容总量，包括你的提问、历史对话和代码文件等。上下文越大，模型能参考的信息越多，适合大型项目和长对话。

各模型的上下文大小不同：

-   `gpt-5.4`：支持 **1M**（100 万 token）上下文
-   `gpt-5.5`：支持 **258K**（约 25.8 万 token）上下文

在 `~/.codex/config.toml` 中配置：

```toml
model_context_window = 1000000
model_auto_compact_token_limit = 900000
```

-   `model_context_window`：模型的上下文窗口大小
-   `model_auto_compact_token_limit`：当对话达到这个 token 数时，自动压缩历史消息，避免超出上限

## 18\. 如何提高 Claude Code 使用第三方 API 时的缓存命中？

> 在 `~/.claude/settings.json` 的 `env` 字段里加上：`"CLAUDE_CODE_ATTRIBUTION_HEADER": "0"`。

```json
{
  "env": {
    "CLAUDE_CODE_ATTRIBUTION_HEADER": "0"
  }
}
```

这个配置会关闭 Claude Code 默认附加的归属头，减少请求特征差异，从而提升 prompt cache 的命中率，降低调用成本。

## 19\. Error handling model response，剩余额度不足？

> 大概率是令牌分组选错了。

## 20\. Codex CLI 报错 Automatic approval review denied

> Codex CLI 的自动审批模式触发了 agent review，但当前中转站没有这个模型。

报错信息类似：

```
Automatic approval review denied (risk: high, authorization: unknown):
Automatic approval review failed: unexpected status 503 Service Unavailable:
No available channel for model codex-auto-review under group 0.2折组...
```

**解决方法**：在 `~/.codex/config.toml` 中把审批策略改成手动审批：

```toml
approval_policy = "suggest"
```

## 21\. We're currently experiencing high demand...

> OpenAI 算力波动，换一个 VPN 节点、新开会话、或等几分钟再试。

报错信息类似：

```
We're currently experiencing high demand, which may cause temporary errors.
```

## 22\. exceeded retry limit, last status: 429 Too Many Requests

> 如果在使用限时优惠分组，说明该优惠已结束，请更换分组。

## 23\. gpt-image-2 怎么用，如何生图？

> Codex 不支持接入图片模型，但是自带生图能力，不需要单独配置 `gpt-image-2`

-   直接在 Codex 里用普通的 `gpt-5.4`、`gpt-5.5` 模型对话：“调用 Image Gen 技能帮我画xxx图片”
-   Codex 内置了 Image Gen 技能，会自动调用 `gpt-image-2` 完成生图，不需要任何配置image模型

## 24\. GPT 官方订阅的 Codex 额度是多少？

> 以下为 2026.2.27 实测数据，官方可能随时调整。

| 订阅方案 | 5 小时额度 | 周额度 | 说明 |
| --- | --- | --- | --- |
| **Plus** | $22.67 | $85.23 | 大约 4 个 5 小时周期 |
| **Team** | $18.36 | $138.43 | 大约 9 个 5 小时周期，额度比 Plus 更高 |
| **Pro 5x** | $152.23 | $507.43 | 官方现已翻倍变为 10x |

额度机制是 **5 小时滑动窗口 + 周上限叠加**：5 小时内用完额度后需要等刷新，同时受周额度上限约束。Team 虽然单周期额度略低于 Plus，但周额度明显更高，整体可用量更大。

## 25\. 实际用下来大概花多少钱？

> Codex 中缓存命中率通常在90%多，以下是实际使用统计。

| 模型 | 每亿 Token | RMB |
| --- | --- | --- |
| `gpt-5.4` | ≈ $1 | ≈ ¥7.3 |
| `gpt-5.5` | ≈ $2 | ≈ ¥14.6 |

日常编码用 `gpt-5.4`，绝大多数场景够用，性价比最高。

## 26\. Computer Use 不能用怎么办？

> 先切换 VPN 节点试试，不行的话把 Codex 安装到 C 盘。

## 27\. Codex 一直 Reconnecting 1/5 ... 5/5，怎么办？

> 切换 VPN 节点无效时，Windows 用户可以在 `.codex` 目录下创建 `.env` 文件，手动配置代理。

在 `~/.codex/.env`（即 `C:\Users\你的用户名\.codex\.env`）中写入：

```text
HTTP_PROXY="http://127.0.0.1:7897"
HTTPS_PROXY="http://127.0.0.1:7897"
```

端口号改成你自己的 VPN 端口，配置完成后重启 Codex。
