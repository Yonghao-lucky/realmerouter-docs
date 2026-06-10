> 本文基于对 12 个热门 AI 编程开源仓库的逐一分析，帮你理解它们各自在"AI 辅助开发"这条光谱上的精确位置，避免盲目跟风安装。

## 为什么需要这篇文章

2026 年的 AI 编程工具生态已经极度碎片化。GitHub 上每天都有新的 "awesome" 仓库冲上 Trending，星数动辄几万到十几万。但大多数项目做的事情完全不同——有的是 prompt 角色库，有的是可执行工具链，有的是代码基础设施，有的是跨会话协作协议。**星数不等于深度，定位不等于价值。**

这篇文章把 12 个仓库按技术层次拆开，让你看清每一层解决什么问题，然后按自己的需求组合。

* * *

## 生态全景：五层架构

```
┌─────────────────────────────────────────────────────────┐
│                    成本优化层                            │
│  rtk（命令输出压缩，-80% token）                        │
├─────────────────────────────────────────────────────────┤
│                    基础设施层                            │
│  CodeGraph（代码知识图谱 / MCP Server）                 │
├─────────────────────────────────────────────────────────┤
│                    工作流引擎层                          │
│  gstack（工程工作站）  OpenSpec（spec 框架）             │
│  CatPaw（跨会话协作协议）                               │
├─────────────────────────────────────────────────────────┤
│                    方法论层                              │
│  Superpowers（强制 TDD + 双阶段 review，214K）          │
│  mattpocock/skills（工程纪律）  taste-skill（UI 品质）   │
├─────────────────────────────────────────────────────────┤
│                    角色 / Agent 层                       │
│  awesome-subagents（154+ subagent）                     │
│  agency-agents（100+ 通用角色库）                       │
└─────────────────────────────────────────────────────────┘
```

下面逐层介绍。

* * *

## 第一层：成本优化——rtk

> 项目地址：[https://github.com/rtk-ai/rtk](https://github.com/rtk-ai/rtk) ｜ ⭐ 56K+

**一句话：** 给 AI agent 装上"输出压缩器"，命令输出到达 LLM 之前砍掉 80% 噪音。

rtk 是一个 Rust 编写的 CLI 代理。通过 Claude Code 的 PreToolUse hook，自动把 `git status` 改写为 `rtk git status`，agent 完全无感。100+ 命令支持，覆盖 git、测试、lint、Docker、AWS 等场景。

**核心数据：**

| 命令 | 原始 token | rtk token | 节省 |
| --- | --- | --- | --- |
| `git push` | ~200 | ~10 | \-95% |
| `cargo test` | ~5000 | ~500 | \-90% |
| `ls -la` | ~800 | ~150 | \-81% |

**和 CodeGraph 的关系：** 同层但不同方向。rtk 压缩命令输出，CodeGraph 减少探索调用。两者叠加后 token 节省可达 85-90%。

**适合谁：** 所有使用 AI 编程工具的人。这是最容易安装、收益最直接的工具——装完就生效，零学习成本。

> 详细安装和使用指南见 [RTK Token 优化工具](/ai-guides/rtk)。

* * *

## 第二层：代码理解——CodeGraph

> 项目地址：[https://github.com/colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) ｜ ⭐ 33K+

**一句话：** 预索引的代码知识图谱，让 AI agent 探索代码库时少烧 50% token。

CodeGraph 把代码库解析成知识图谱（符号关系、调用图、代码结构），存到本地 SQLite，通过 MCP 协议让 agent 一次查询拿到完整上下文。以前 agent 探索代码像蒙眼摸索（grep、glob、read 反复试），现在有了地图直接导航。

**核心能力：**

-   **语义查询：** `codegraph_context("Widget")` 一次调用返回入口点、相关符号、代码片段、调用链
-   **影响分析：** 编辑前查看符号的调用者和被调用者，评估影响范围
-   **跨语言桥接：** Swift↔ObjC、React Native bridge/TurboModules/Fabric、Expo Modules
-   **框架感知：** 14 个 Web 框架的路由解析（Django、Express、NestJS、Laravel、Spring...）
-   **自动同步：** 原生文件系统 watcher + 防抖自动同步，编辑后 2 秒内索引更新

**Benchmark（v0.9.7, Opus 4.8, 7 个真实代码库）：**

| 指标 | 平均改善 |
| --- | --- |
| Token 消耗 | 少 51% |
| 工具调用 | 少 57% |
| 响应时间 | 快 16% |
| 成本 | 便宜 18%（大仓库高达 40%） |

**和 gbrain 的关系：** gstack 自带的 gbrain 做语义搜索（向量相似度），CodeGraph 做结构查询（精确调用链）。两者互补——"认证逻辑在哪里"用 gbrain，"Widget 的调用链是什么"用 CodeGraph。

**适合谁：** 大型代码库的日常开发者。小仓库（<500 文件）收益有限，大仓库（>3000 文件）收益显著。

* * *

## 第三层：工作流引擎——gstack、OpenSpec 与 CatPaw

### gstack

> 项目地址：[https://github.com/garrytan/gstack](https://github.com/garrytan/gstack) ｜ ⭐ 103K+

**一句话：** 从想法到生产部署的全栈 AI 工程工作站。

gstack 是 YC CEO Garry Tan 开源的 Claude Code 工作流工具包，51+ 个 skill 覆盖完整开发周期：

| 阶段 | Skill | 能力 |
| --- | --- | --- |
| 构思 | `/office-hours` | YC 风格创业诊断 |
| 规划 | `/spec`、`/plan-ceo-review` | 5 阶段 spec、CEO 视角审查 |
| 设计 | `/design-review`、`/design-consultation` | UI 审计、设计系统搭建 |
| 开发 | `/investigate`、`/browse` | 系统化 debug、Playwright 浏览器 |
| 审查 | `/review`、`/cso` | PR 审查、OWASP 安全审计 |
| 测试 | `/qa`、`/benchmark` | 浏览器 QA、性能回归检测 |
| 部署 | `/ship`、`/land-and-deploy`、`/canary` | PR 创建、合并、部署、canary 监控 |

**独特价值：** 唯一一个有可执行闭环的工具——不只是 prompt，背后有 Playwright 浏览器、编译二进制、E2E 测试体系、6 层 prompt injection 防护。

> 详细安装和使用指南见 [gstack 全面指南](/ai-guides/gstack)。

### OpenSpec

> 项目地址：[https://github.com/Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) ｜ ⭐ 51K+

**一句话：** Spec-Driven Development 框架——先写规格，再写代码。

OpenSpec 的工作流：

```
/opsx:propose "add dark mode"  →  proposal + specs + design + tasks
/opsx:apply                     →  AI 按 tasks 逐条实现
/opsx:archive                   →  归档变更
```

**和 gstack 的关键区别：** gstack 的 `/spec` 是一个 5 阶段 prompt 流程，OpenSpec 是一个有 CLI、schema、模板系统的完整框架。OpenSpec 的规划层更精细、更可定制；gstack 在规划之后还有测试、审查、部署、监控的完整执行链。

**两者可以叠加：** 用 OpenSpec 做结构化 spec 规划，用 gstack 做实现后的验证和部署。

### CatPaw

> 项目地址：[https://github.com/shiqkuangsan/catpaw](https://github.com/shiqkuangsan/catpaw) ｜ MIT 开源协议

**一句话：** 用文件系统实现跨会话记忆，给 AI 编程加上轻量级协作协议。

CatPaw 和 gstack/OpenSpec 处于同一层，但解决的是完全不同的问题：**gstack 管"怎么执行"，OpenSpec 管"怎么规划"，CatPaw 管"怎么跨会话协作"。**

核心机制：根据任务描述自动分类为 L0-L3 四个等级，只有 L2+ 的跨模块/复杂任务才落盘记录，L0/L1 做完即走。所有决策、计划、验证记录写入项目本地的 `.catpaw/` 目录，下次开会话时 Agent 自动读取恢复上下文。

| 等级 | 适用场景 | 是否落盘 |
| --- | --- | --- |
| L0 | typo、小修复 | 不写任何文件 |
| L1 | 单模块任务 | 默认不落盘 |
| L2 | 跨模块、架构、API | 写 req + plan + verification |
| L3 | 安全、迁移、发版 | 写 req + plan + test matrix + formal review |

**和 gstack 的关系：** gstack 有完整的执行链（Playwright 浏览器、E2E 测试、部署脚本），CatPaw 没有执行层——它是纯协调协议，管理的是需求文件、计划归档、验证记录和生命周期（close/reconcile）。两者可以叠加：用 CatPaw 管跨会话状态和任务路由，用 gstack 做具体执行。

**和 mattpocock/skills 的区别：** `/grill-with-docs` 做的是单次会话内的需求对齐（追问你到底要什么），CatPaw 做的是跨会话的持久化（上次讨论的方案、计划、review 结果在新会话里自动可用）。

**独特价值：** 唯一一个专注解决"AI 编程跨会话失忆"问题的工具。Expert Council（产品、架构、QA、安全等角色）只提供咨询，不自动授权 commit/push/deploy——破坏性操作需要你显式确认。

**适合谁：** 跨多天的中大型功能开发、对 AI 编程有质量要求的团队。一次性小脚本用不上。

> 详细安装和使用指南见 [CatPaw 工作流运行时](/ai-guides/catpaw)。

* * *

## 第四层：方法论——Superpowers、mattpocock/skills 与 taste-skill

### Superpowers

> 项目地址：[https://github.com/obra/superpowers](https://github.com/obra/superpowers) ｜ ⭐ 214K+

**一句话：** 214K Star 的方法论框架，自动触发结构化开发流程——brainstorming → TDD → subagent 双阶段 review → git worktree 隔离。

Superpowers 是目前 Star 数最高的 AI 编程方法论项目，但它的能力远超"方法论"这个标签。它通过可组合的 skill 实现了一个完整的自动执行链：

| 阶段 | Skill | 行为 |
| --- | --- | --- |
| 设计 | brainstorming | HARD-GATE：不写代码先问你到底要什么，保存 spec |
| 隔离 | using-git-worktrees | 自动开新分支 + 隔离工作区 |
| 规划 | writing-plans | 拆成 2-5 分钟任务，精确到文件路径，禁止模糊描述 |
| 执行 | subagent-driven-development | 每个任务派独立 subagent，完成后双阶段 review（spec 合规 → 代码质量） |
| 质量 | test-driven-development | 强制 RED-GREEN-REFACTOR，测试前写的代码直接删 |
| 收尾 | finishing-a-development-branch | 验证测试，选择 merge/PR/保留/丢弃 |

**和 mattpocock/skills 的关键区别：** mattpocock 的 `/tdd` 和 `/grill-with-docs` 是**单个 skill**，你手动触发、按需使用。Superpowers 的 skill 是**自动串联**的——brainstorming 完了自动进 writing-plans，plan 完了自动进 subagent 执行，不需要你手动调度。而且 Superpowers 的 subagent-driven-development 有三个独立角色（Implementer → Spec Reviewer → Code Quality Reviewer），每个任务都走完整的双阶段 review 循环。

**和 gstack 的关键区别：** gstack 的 `/spec`、`/review`、`/ship` 是**斜杠命令**，你按需调用。Superpowers 的整个流程是**自动触发**的——Agent 开始工作前检查是否有匹配的 skill，是强制流程不是建议。但 gstack 有 Playwright 浏览器、E2E 测试、部署脚本等可执行基础设施，Superpowers 没有——它管的是"怎么做"的质量纪律，不是"用什么工具"。

**和 CatPaw 的关键区别：** CatPaw 用 L0-L3 等级路由决定**哪些任务进入正式流程**（L0 跳过，L2+ 落盘）。Superpowers 没有等级划分——每个任务都走完整流程，但简单任务每步被压缩到极简。CatPaw 管跨会话记忆，Superpowers 不管。

**独特价值：** 唯一一个把 brainstorming → TDD → subagent review 串成自动流水线的项目。支持 8 个 Agent 平台（Claude Code、Codex、Gemini CLI、Cursor、OpenCode 等），skill 必须跨平台可用。

**适合谁：** 希望 AI 编程有严格质量纪律的开发者——TDD、review、不跳步。对 token 消耗不敏感（subagent 调度和双阶段 review 有固定开销）。

> 详细安装和使用指南见 [Superpowers 编程方法论](/ai-guides/superpowers)。

### mattpocock/skills

> 项目地址：[https://github.com/mattpocock/skills](https://github.com/mattpocock/skills) ｜ ⭐ 111K+

**一句话：** TypeScript 大神 Matt Pocock 的工程纪律 skill 集——把好的软件工程实践教给 AI。

只有 ~20 个 skill，但每个都直击要害：

| Skill | 解决的问题 |
| --- | --- |
| `/grill-with-docs` | 需求对齐——AI 追问你到底要什么，同时构建共享术语表（CONTEXT.md）和 ADR |
| `/tdd` | 红绿重构——先写失败测试，再实现 |
| `/diagnose` | 系统化 debug：复现→最小化→假设→插桩→修复→回归测试 |
| `/improve-codebase-architecture` | 定期清理泥球代码库 |
| `/caveman` | 超压缩通信模式，砍掉 75% token 消耗 |

**最亮的点是 `/grill-with-docs`：** 不只是问你要什么，它会挑战你的方案是否和现有领域模型一致，自动提炼共享术语写入 CONTEXT.md。这个"共享语言"让变量名、函数名保持一致，agent 每次会话都省 token。

### taste-skill

> 项目地址：[https://github.com/Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) ｜ ⭐ 26K+

**一句话：** 让 AI 写出好看前端的 prompt 配方。

解决一个具体问题：AI 生成的前端代码太"无聊"——默认居中布局、千篇一律的间距、没有动效。提供 10+ 个 skill 按视觉方向分（brutalist、minimalist、soft 等），核心是三个可调旋钮：

-   `DESIGN_VARIANCE`（布局实验度）
-   `MOTION_INTENSITY`（动效深度）
-   `VISUAL_DENSITY`（信息密度）

**和 gstack 的关系：** gstack 的 `/design-review` 能在浏览器里实际看 UI 结果，有可执行闭环；taste-skill 的风格预设更细、更即插即用。两者叠加使用效果最好。

* * *

## 第五层：角色 / Agent 库

### awesome-claude-code-subagents

> 项目地址：[https://github.com/VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) ｜ ⭐ 21K+

**一句话：** 最大的 Claude Code 原生 subagent 目录，154+ 个专用 agent。

10 个分类：核心开发（11）、语言专家（31）、基础设施（16）、质量与安全（17）、数据与 AI（13）、开发者体验（15）、专业领域（14）、商业与产品（16）、元编排（14）、研究与分析（11）。

**独特价值：**

-   Claude Code 原生格式（独立上下文窗口、精确工具权限控制）
-   模型分级路由（opus/sonnet/haiku，复杂任务用强模型，简单任务省钱）
-   有编排 agent（agent-organizer、multi-agent-coordinator）

**弱点：** 154 个 agent 质量参差不齐，没有测试验证，没有执行层。

### agency-agents

> 项目地址：[https://github.com/msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) ｜ ⭐ 106K+

**一句话：** 社区最大的通用 AI 角色库，100+ 个精心编写的 agent 人格定义。

覆盖面极广——从工程到设计到营销到销售到法务，每个 agent 有独立的沟通风格、专业领域和工作流定义。

**和 awesome-subagents 的区别：** agency-agents 是通用 `.md` 角色定义，不绑定 Claude Code 的 subagent 机制（没有独立上下文窗口、没有工具权限控制）。awesome-subagents 是 Claude Code 原生格式，技术集成更深。

* * *

## 选择指南：你该装什么

### 按需求场景

| 你的痛点 | 推荐组合 |
| --- | --- |
| AI 每次跑命令输出太长，token 烧得太快 | **rtk**（装完就生效，零学习成本） |
| AI 探索大代码库太慢、太多 grep/read 调用 | **CodeGraph**（一次 MCP 查询替代反复搜索） |
| AI 写的代码没人审查就直接提交 | **mattpocock/skills** 的 `/tdd` + `/grill-with-docs` |
| 需要从想法到部署的完整自动化 | **gstack**（全栈工程工作站） |
| 只想要更好的 spec 规划，不需要部署 | **OpenSpec** |
| 跨会话后决策丢失、计划漂移、上下文断掉 | **CatPaw**（跨会话协作协议） |
| 想要 AI 自动走 TDD + 双阶段 review，不跳步 | **Superpowers**（强制方法论框架） |
| AI 写的前端太丑 | **taste-skill** |
| 想让 AI 有特定领域角色（安全审计、数据分析等） | **awesome-subagents** 或 **agency-agents** |

### 按投入产出比

从最容易安装、收益最直接的开始：

1.  **rtk**（5 分钟安装，立即节省 80% token）——所有人的第一选择
2.  **CodeGraph**（10 分钟安装，大仓库省 50% token）——大项目必装
3.  **mattpocock/skills**（30 分钟配置，提升代码质量）——想写好代码的人
4.  **Superpowers**（30 分钟安装，自动 TDD + review）——追求代码质量纪律的人
5.  **CatPaw**（30 分钟安装，跨会话记忆）——多天开发项目必装
6.  **gstack**（1 小时熟悉，覆盖全流程）——想自动化整个工程流程的人

### 终极组合

如果全部装上：

```
rtk          → 压缩命令输出（-80% token）
CodeGraph    → 语义级代码理解（-50% 探索 token）
mattpocock   → 工程纪律（TDD、需求对齐、代码设计）
Superpowers  → 强制方法论（自动 brainstorming → TDD → subagent 双阶段 review）
CatPaw       → 跨会话协作（任务路由、需求持久化、验证记录）
gstack       → 完整工程闭环（审查、测试、部署、监控）
taste-skill  → UI 品质（可选，前端项目用）
```

这套组合覆盖了从"AI 怎么理解代码"到"AI 怎么保证质量"到"AI 怎么跨会话协作"再到"AI 怎么交付代码"的完整链路，同时在每一层都优化 token 消耗。

* * *

## 一张表看清全部

| 仓库 | Stars | 本质 | 技术层 | 有执行代码 | 安装难度 |
| --- | --- | --- | --- | --- | --- |
| rtk | 56K | 命令输出压缩器 | 成本优化 | 有（Rust 二进制） | 极低 |
| CodeGraph | 33K | 代码知识图谱 | 基础设施 | 有（SQLite + MCP） | 低 |
| gstack | 103K | 工程工作站 | 工作流引擎 | 有（Playwright + 二进制） | 中 |
| OpenSpec | 51K | Spec 框架 | 工作流引擎 | 有（Node CLI） | 低 |
| CatPaw | 早期 | 跨会话协作协议 | 工作流引擎 | 有（Node + 文件系统） | 低 |
| Superpowers | 214K | 强制方法论框架 | 方法论 | 有（Shell + subagent 调度） | 低 |
| mattpocock/skills | 111K | 工程纪律方法论 | 方法论 | 无（纯 prompt） | 低 |
| taste-skill | 26K | UI 品质配方 | 方法论 | 无（纯 prompt） | 极低 |
| awesome-subagents | 21K | Claude Code subagent 目录 | 角色库 | 无（纯 prompt） | 低 |
| agency-agents | 106K | 通用角色库 | 角色库 | 无（纯 prompt） | 极低 |

* * *

## 写在最后

这 12 个仓库不是竞争关系，而是占据"AI 辅助开发"光谱上的不同位置。星数最高的（agency-agents 106K、mattpocock/skills 111K）恰恰是最薄的——纯 prompt 文件，零执行层。而真正有技术深度的（CodeGraph、gstack、rtk）反而是最实在的。Superpowers 虽然被归类为方法论层，但它的 subagent 调度和双阶段 review 机制让它更接近工作流引擎——它是方法论和执行层之间的桥梁。CatPaw 虽然还很早期，但它填补了一个关键空白：跨会话的项目记忆和任务路由。

选择的原则很简单：**先解决你最痛的问题，再一层层往上加。** 大多数人从 rtk 开始就够了。大代码库再加 CodeGraph。想提升代码质量加 mattpocock/skills 或 Superpowers。跨多天开发加 CatPaw 管上下文。想自动化全流程加 gstack。

不需要一次全装。按需组合，逐步升级。
