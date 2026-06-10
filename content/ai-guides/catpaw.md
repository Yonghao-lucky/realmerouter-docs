> 项目地址：[https://github.com/shiqkuangsan/catpaw](https://github.com/shiqkuangsan/catpaw) ｜ MIT 开源协议 ｜ 早期阶段

## 这是什么

CatPaw 是一个 **AI 编程协作的工作流运行时**（runtime）。它不是 IDE、不是模型提供商、不是 prompt 包、也不是任务管理器——它是一个**协调层**，介于用户、AI Agent 和项目持久化工作记录之间。

用了几个月 AI 编程工具后，你大概率遇到过这些问题：

-   开了一个新会话，上次讨论的方案和决策全丢了
-   Agent 说"做完了"，但 plan、review、test 状态没有同步
-   跨模块任务没有明确流程，Agent 按自己理解乱改
-   commit、push、deploy 这类破坏性操作缺少明确的 gate

CatPaw 把这些协作约定变成可复用的 runtime，让 AI Agent 的行为变得**可见、可追溯、可验证**。

## 核心设计

```
CatPaw         — 决定跑什么工作流（任务路由 + artifact 管理）
superpowers    — 定义怎么执行好（执行方法论，独立项目，不捆绑）
Expert Council — 提供判断（只咨询，不自动授权）
Providers      — 执行实际工作（Claude Code、Codex、Cursor 等）
```

CatPaw 借鉴了 gstack 和 Superpowers 的设计思路，但与它们完全独立，不需要安装任何依赖。

## 四级任务路由

CatPaw 最核心的设计：根据任务描述**自动分类**，不同等级走不同流程。

| 等级 | 适用场景 | 是否落盘 |
| --- | --- | --- |
| **L0** | typo、小文档、明确的局部修复 | 不写任何文件，直接执行、验证、报告 |
| **L1** | 普通单模块任务 | 默认不落盘，轻量 plan + inline 验证 |
| **L2** | 跨模块、不确定、架构/API/持久化/性能/复杂 UI | 写 req + plan + verification record |
| **L3** | 安全、迁移、发版、CI/CD、破坏性操作、大重构、事故 | 写 req + plan + test matrix + formal review，需显式 gate |

当你给 Agent 描述任务时，CatPaw 会自动输出路由结果：

```
CatPaw dispatch: L2 — cross-module behavior change.
Artifacts: req+plan. Roles: Architecture Reviewer.
Verification: record. Next: inspect current flow.
```

**只有 L2+ 的任务才会长期留痕**，L0/L1 做完即走，不污染项目工作板。

## 安装方式

### 方式一：让 AI Agent 自动安装（推荐）

直接对你的 coding agent 说：

```
Install CatPaw from https://github.com/shiqkuangsan/catpaw and enable it in this project.
```

Agent 会自动完成 clone、build、安装到 `~/.catpaw/`、初始化项目 `.catpaw/`。

### 方式二：手动安装

```bash
# 克隆仓库
git clone https://github.com/shiqkuangsan/catpaw.git
cd catpaw

# 构建 runtime 包
node scripts/build-runtime.mjs

# 验证构建
node scripts/verify-runtime.mjs
```

构建完成后，将 `dist/runtime/` 中的文件复制到 `~/.catpaw/`，再对 Agent 说"在这个项目中启用 CatPaw"来初始化项目工作板。

### 安装后的目录结构

安装分两层，全局只装一次，每个项目单独初始化：

**全局 runtime**（所有项目共享一份）：

```
~/.catpaw/
├── VERSION
├── runtime-manifest.json
├── runtime-policy.md     ← 核心：工作流路由策略
├── commands/             ← 命令定义
├── specs/                ← 协议规格
├── templates/            ← artifact 模板
├── roles/                ← Expert Council 角色
└── guides/               ← 各 provider 使用指南
```

**项目工作板**（每个项目独立）：

```
<project>/.catpaw/
├── index.md              ← 活跃工作仪表盘
├── reqs/                 ← 需求记录
├── plans/active/         ← 当前计划
├── plans/archive/        ← 归档计划
├── reviews/              ← 审查记录
├── tests/matrices/       ← 测试矩阵
├── research/misc/        ← 调研笔记
└── lessons.md            ← 经验教训
```

### Provider 适配（可选）

安装完成后，可以在 Agent 的全局配置中引用 CatPaw：

```markdown
# CatPaw Protocol
Default to `~/.catpaw/runtime-policy.md` for project workflow routing.
Full specs, commands, templates, roles live under `~/.catpaw/`.
Project-local artifacts belong in `<project>/.catpaw/`.
```

支持 Claude Code (`~/.claude/CLAUDE.md`)、Codex (`~/.codex/AGENTS.md`) 等。

## 跨会话能力：文件系统而非上下文窗口

这是 CatPaw 最关键的设计决策：**跨会话记忆靠文件系统，不靠模型上下文窗口。**

| 问题 | 传统 AI 编程 | CatPaw |
| --- | --- | --- |
| 跨会话决策 | 全部丢失 | 写在 `.catpaw/reqs/` 和 `plans/` 里 |
| 计划漂移 | 无从察觉 | req frontmatter 追踪状态 |
| 需求完成度 | Agent 自己说 | verification record + 显式 gate |
| 经验教训 | 每次重踩 | 写在 `lessons.md` |

新会话启动时，Agent 读 `index.md` 了解当前有哪些活跃需求，按需深入读具体的 req/plan 文件。每个需求文件的 frontmatter 是生命周期的真相来源：

```yaml
status: active    # active / done / cancelled
updated: 2026-06-01
```

## Artifact 生命周期：不会无限膨胀

很多人担心长期使用后文件会越来越多。CatPaw 有明确的生命周期管理机制：

### close 命令（关闭单个需求）

执行 `catpaw:close <REQ-ID>` 时：

| artifact | 默认行为 |
| --- | --- |
| `index.md` 活跃项 | **移除** — index 只保留进行中的 |
| req 文件 | **保留**，frontmatter 改为 `status: done` |
| plan | **有价值则归档**到 `plans/archive/`，纯 checklist 则删除 |
| review | **有风险判断或发布证据则保留**，轻量审查则跳过 |
| test matrix | **L3 或有复用价值则保留**，inline 验证则跳过 |
| lessons | **只记可复用的经验**，一次性笔记不写 |

核心原则：**index 保持精简（只显示活跃），历史真相留在 req 文件的 frontmatter 里。**

### reconcile 命令（批量清理）

定期执行 `catpaw:reconcile`：

-   移除已完成需求在 `index.md` 中的残留引用
-   把过期的 active plan 移到 archive
-   更新 plan/review/test 中的状态字段
-   清理 stale wording（`pending`、`in progress` 等）
-   **不会自动重写实质内容**，需要判断的事项标注为 findings 让你决定

### 这两个命令都不会做的事

-   不会自动标记需求完成（需要验证证据或你明确确认）
-   不会自动 commit / push / PR / deploy
-   不会删除你没说要删的文件
-   不会重写 req/plan/review 里的实质叙述内容

## 运行时命令

CatPaw 的"命令"不是 CLI 子命令，也不是 skill 或插件——它们是**写给 Agent 看的协议文件**，存放在 `~/.catpaw/commands/` 下。当你说出意图（如"帮我看看这个项目的 CatPaw 状态"），Agent 会自动读取对应的命令文件来执行。

你可以直接用自然语言描述意图，不需要记命令名。

### 流程路由

| 命令 | 作用 |
| --- | --- |
| `classify` | **任务分类入口**。在动手之前先判断意图类型（回答/执行/规划/审查/发布等）和工作等级（L0-L3），决定走什么流程、用什么角色、沉淀什么产物 |
| `plan` | **为 L2/L3 创建 req + plan**。生成需求记录和执行计划，包含风险门控、验收标准、合约/不变量；L3 还会生成测试矩阵 |

### 项目工作板

| 命令 | 作用 |
| --- | --- |
| `status` | **项目状态快照**。读取所有 artifact，输出当前活跃工作、阻塞项、过期状态，并推荐一个下一步操作 |
| `doctor` | **一致性诊断**。检查 req 生命周期是否完整、链接是否断裂、index 中是否有残留引用、frontmatter 是否缺失 |
| `close` | **关闭单个需求**。将 req 标记为 done/cancelled，归档有价值的 plan，从 index 中移除，默认 dry-run |
| `reconcile` | **批量修复低风险漂移**。清理 index 中的过期引用、更新 plan/review/test 中的状态字段、移除 stale wording，默认 dry-run |
| `review` | **Expert Council 评审**。根据任务阶段自动选角色（架构师、QA、安全、性能、设计等）进行评审，L2 用 1-2 个角色，L3 可能用多个 |

### 项目初始化与迁移

| 命令 | 作用 |
| --- | --- |
| `init-project` | **初始化项目工作板**。在当前项目创建 `.catpaw/` 目录结构（index、reqs、plans、reviews、tests、lessons），创建前会先展示目标树让你确认 |
| `migrate-project` | **迁移旧版布局**。从旧的 CatPaw 布局（如 `todos/`）迁移到当前 `.catpaw/` 格式，默认非破坏性，不删除旧文件 |

### Runtime 生命周期

| 命令 | 作用 |
| --- | --- |
| `upgrade-runtime` | **安装/升级全局 runtime**。同步 `~/.catpaw/`、验证文件完整性，并可选 survey 所有已注册项目的升级需求 |
| `upgrade-project` | **升级项目工作板**。将某个项目的 `.catpaw/` artifact 格式升级到当前 runtime 版本的期望结构 |
| `release-runtime` | **runtime 发版管理**。分类变更类型（docs/command/policy/schema/adapter/layout），更新版本号和 changelog，但不会自动 push |
| `registry-doctor` | **全局 registry 健康检查**。检查 `~/.catpaw/state/projects.json` 中的条目——查找已消失的工作板、过期的 stamp、缺失的 index frontmatter |
| `unregister-project` | **从 registry 移除项目条目**。只修改全局 registry 文件，不删除项目 `.catpaw/` 目录或任何项目文件 |

### 外部 Agent 调用

| 命令 | 作用 |
| --- | --- |
| `provider` | **调用外部 Provider**。让主 Agent 通过 CLI 或子 Agent 机制请求其他 Agent（Claude Code、Codex、Gemini 等）协助架构讨论、代码审查、bug 诊断或技术对话。支持 ask（单轮问答）、review（评审）、dialogue（多轮讨论）三种模式。Provider 的输出是证据和视角，不拥有决策权 |

## 设计边界

几个值得注意的限制：

-   **Expert Council 只是顾问**：Architecture Reviewer、QA、Security 等角色只提供咨询意见，不会自动帮你 commit、push、发 PR、deploy
-   **全局规范只存一份**：`~/.catpaw/` 存放协议，不往里塞项目产物
-   **项目只存工作记录**：`<project>/.catpaw/` 只放 req/plan/review，不拷 specs/roles/commands
-   **不捆绑 gstack / Superpowers**：受它们启发，但完全独立
-   **不自动改 `.gitignore`**：普通应用仓库通常忽略 `.catpaw/`，需要你自行决定

## 使用建议

**日常使用几乎零侵入**：你正常跟 Agent 说话，CatPaw 自动分类、路由、落盘。你需要操心的只有首次安装、初始化项目、和偶尔跑一下 `doctor` 检查健康。

**适合的场景**：

-   跨多天的中大型功能开发（L2/L3 任务，天然需要跨会话记忆）
-   多人协作中需要 Agent 记住上下文的项目
-   对 AI 编程有质量要求，需要 req → plan → review → verify 闭环

**不太需要的场景**：

-   纯一次性小脚本、小修复（L0/L1 本就不落盘）
-   项目本身已有完善的 task tracker 和 review 流程

**注意项目成熟度**：CatPaw 目前处于早期阶段，协议仍在演进。建议保持关注上游更新，升级时跑一下 `node scripts/verify-runtime.mjs` 确认兼容性。
