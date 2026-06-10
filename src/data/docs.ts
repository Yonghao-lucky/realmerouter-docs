import type { DocMeta, SectionMeta } from '../types';

export const sections = [
  {
    "id": "guides",
    "title": "充值教程",
    "path": "/guides",
    "description": "直接充值余额，了解订阅套餐、令牌、分组和计费关系。",
    "tone": "buy",
    "recommendedTitle": "推荐阅读顺序",
    "recommendedDescription": "第一次接入时，先把充值、计费、令牌和分组关系看明白。",
    "recommendedCount": 3
  },
  {
    "id": "apps",
    "title": "客户端接入",
    "path": "/apps",
    "description": "面向客户端、编码助手、编辑器插件、CLI、翻译工具和机器人平台的接入教程。",
    "tone": "apps",
    "recommendedTitle": "优先接入路线",
    "recommendedDescription": "第一次配置时优先看 CC Switch，再按实际客户端进入对应教程。",
    "recommendedCount": 1,
    "secondaryGroups": [
      {
        "id": "fast-path",
        "title": "最快路线",
        "description": "适合先把 Codex、Claude Code 和 Claude Desktop 跑通。"
      },
      {
        "id": "desktop-apps",
        "title": "桌面应用",
        "description": "面向常见桌面客户端，重点是提供商、模型和会话验证。"
      },
      {
        "id": "chat-clients",
        "title": "聊天客户端",
        "description": "面向通用聊天客户端，重点是根地址、令牌和模型列表。"
      },
      {
        "id": "editor-tools",
        "title": "编辑器与插件",
        "description": "面向 IDE、补全插件和编辑器内的 AI 工作流。"
      },
      {
        "id": "developer-tools",
        "title": "终端与编码助手",
        "description": "面向 CLI、编码代理和开发工作流，更偏工程接入和模型切换。"
      },
      {
        "id": "translator-bots",
        "title": "翻译与机器人",
        "description": "面向翻译插件、翻译器和机器人平台，重点是根地址、模型列表和 embedding。"
      }
    ]
  },
  {
    "id": "api",
    "title": "API 接入",
    "path": "/api",
    "description": "三种接入入口：OpenAI Compatible（通用）、Claude 原生、Gemini 原生。大多数场景优先走 OpenAI Compatible。",
    "tone": "api",
    "recommendedTitle": "从这里开始",
    "recommendedDescription": "没有历史代码包袱时，直接走 OpenAI Compatible，一条 curl 就能验证接口是否通了。",
    "recommendedCount": 1
  },
  {
    "id": "sdk",
    "title": "SDK 接入",
    "path": "/sdk",
    "description": "OpenAI SDK、Claude SDK、Gemini SDK 三条路线。大多数项目优先走 OpenAI SDK。",
    "tone": "sdk",
    "recommendedTitle": "从这里开始",
    "recommendedDescription": "没有历史代码包袱时，直接走 OpenAI SDK；已绑定 Anthropic 或 Google 生态时，走对应原生 SDK。",
    "recommendedCount": 1
  },
  {
    "id": "examples",
    "title": "调用示例",
    "path": "/examples",
    "description": "最小请求、Responses、Chat Completions、图片、音频、Claude 和 Gemini 原生入口。",
    "tone": "examples",
    "recommendedTitle": "从这里开始",
    "recommendedDescription": "先跑 OpenAI 兼容最小示例验证 Key 和地址，再按需进入 Responses、Chat Completions 或媒体能力。",
    "recommendedCount": 1,
    "secondaryGroups": [
      {
        "id": "core-requests",
        "title": "核心请求",
        "description": "适合先验证 Key、地址、模型和基本对话链路。"
      },
      {
        "id": "media-capabilities",
        "title": "媒体能力",
        "description": "适合图片与音频场景，通常建立在基础请求已跑通的前提上。"
      },
      {
        "id": "native-apis",
        "title": "原生接口",
        "description": "适合明确不走 OpenAI Compatible，而要继续沿用提供商原生请求结构的场景。"
      }
    ]
  },
  {
    "id": "ai-guides",
    "title": "AI使用指南",
    "path": "/ai-guides",
    "description": "教程分享与干货整理。",
    "tone": "tools",
    "recommendedTitle": "推荐阅读",
    "recommendedDescription": "先把官方账号登录链路和第三方 Provider 分工理顺，再继续扩展自己的 Codex 工作流。想搭建本地知识库，可以看 Obsidian 入门教程。",
    "recommendedCount": 1,
    "secondaryGroups": [
      {
        "id": "tutorials",
        "title": "教程",
        "description": "从零开始的学习路线和实战场景，覆盖具体任务的端到端流程。"
      },
      {
        "id": "tools",
        "title": "工具",
        "description": "AI 工具、IDE 增强、终端和效率工具的接入与使用。"
      }
    ],
    "sidebarSubGroups": true
  }
] satisfies SectionMeta[];

export const docs = [
  {
    "sourceKey": "../../content/guides/token-billing.md",
    "title": "令牌、分组与计费",
    "slug": "/guides/token-billing",
    "group": "guides",
    "summary": "先看懂令牌、分组和付费方式之间的关系，再去创建令牌。",
    "order": 30,
    "markdownPath": "content/guides/token-billing.md"
  },
  {
    "sourceKey": "../../content/guides/token.md",
    "title": "创建令牌",
    "slug": "/guides/token",
    "group": "guides",
    "summary": "在控制台创建令牌，并正确选择分组与倍率。",
    "order": 40,
    "markdownPath": "content/guides/token.md"
  },
  {
    "sourceKey": "../../content/guides/subscription.md",
    "title": "充值订阅套餐",
    "slug": "/guides/subscription",
    "group": "guides",
    "summary": "推荐优先使用订阅套餐，按月规划额度更适合长期调用。",
    "order": 20,
    "markdownPath": "content/guides/subscription.md"
  },
  {
    "sourceKey": "../../content/apps/cc-switch.md",
    "title": "CC Switch 配置 Codex",
    "slug": "/apps/cc-switch",
    "group": "apps",
    "summary": "用 CC Switch 配置 Codex，最短接入路线。",
    "order": 10,
    "bucket": "fast-path",
    "markdownPath": "content/apps/cc-switch.md"
  },
  {
    "sourceKey": "../../content/apps/cc-switch-claude.md",
    "title": "CC Switch 配置 Claude Code",
    "slug": "/apps/cc-switch-claude",
    "group": "apps",
    "summary": "用 CC Switch 配置 Claude Code Cli，支持模型名字映射。",
    "order": 15,
    "bucket": "fast-path",
    "markdownPath": "content/apps/cc-switch-claude.md"
  },
  {
    "sourceKey": "../../content/apps/cc-switch-claude-desktop.md",
    "title": "CC Switch 配置 Claude Desktop",
    "slug": "/apps/cc-switch-claude-desktop",
    "group": "apps",
    "summary": "用 CC Switch 配置 Claude Desktop 接入第三方 API，支持模型名字映射。",
    "order": 16,
    "bucket": "fast-path",
    "markdownPath": "content/apps/cc-switch-claude-desktop.md"
  },
  {
    "sourceKey": "../../content/apps/cherry-studio.md",
    "title": "Cherry Studio 接入",
    "slug": "/apps/cherry-studio",
    "group": "apps",
    "summary": "在 Cherry Studio 中添加 RealmeRouter 提供商、填写令牌和地址、拉取模型并完成对话测试。",
    "order": 20,
    "bucket": "desktop-apps",
    "markdownPath": "content/apps/cherry-studio.md"
  },
  {
    "sourceKey": "../../content/apps/trae-cn.md",
    "title": "Trae CN 接入",
    "slug": "/apps/trae-cn",
    "group": "apps",
    "summary": "在 Trae CN / SOLO Coder 中添加自定义模型，填写模型 ID、API Key 和自定义请求地址。",
    "order": 30,
    "bucket": "desktop-apps",
    "markdownPath": "content/apps/trae-cn.md"
  },
  {
    "sourceKey": "../../content/apps/chat-clients.md",
    "title": "聊天客户端接入",
    "slug": "/apps/chat-clients",
    "group": "apps",
    "summary": "Next Chat、Lobe Chat、Chatbox、ChatWise、uTools 等聊天客户端的接入方式速查。",
    "order": 40,
    "bucket": "chat-clients",
    "markdownPath": "content/apps/chat-clients.md"
  },
  {
    "sourceKey": "../../content/apps/editor-tools.md",
    "title": "编辑器与插件接入",
    "slug": "/apps/editor-tools",
    "group": "apps",
    "summary": "在 Cursor、Continue 这类编辑器或插件里接入 RealmeRouter，重点看 OpenAI Compatible 地址、模型选择和自动补全配置。",
    "order": 45,
    "bucket": "editor-tools",
    "markdownPath": "content/apps/editor-tools.md"
  },
  {
    "sourceKey": "../../content/apps/cli-tools.md",
    "title": "CLI 与编码助手接入",
    "slug": "/apps/cli-tools",
    "group": "apps",
    "summary": "Claude Code、Codex CLI、Gemini CLI、OpenCode 等终端工具的接入方式合集。",
    "order": 50,
    "bucket": "developer-tools",
    "markdownPath": "content/apps/cli-tools.md"
  },
  {
    "sourceKey": "../../content/apps/translator-bots.md",
    "title": "翻译工具与机器人接入",
    "slug": "/apps/translator-bots",
    "group": "apps",
    "summary": "FluentRead、LunaTranslator、LangBot 这类翻译工具与机器人平台的接入方式，重点看根地址、模型拉取和 embedding 配置。",
    "order": 60,
    "bucket": "translator-bots",
    "markdownPath": "content/apps/translator-bots.md"
  },
  {
    "sourceKey": "../../content/api/openai-compatible.md",
    "title": "OpenAI 兼容接入",
    "slug": "/api/openai-compatible",
    "group": "api",
    "summary": "用统一的 OpenAI Compatible 入口接入大多数文本、多模态、图片和音频场景。",
    "order": 10,
    "markdownPath": "content/api/openai-compatible.md"
  },
  {
    "sourceKey": "../../content/api/claude-native.md",
    "title": "Claude 原生接入",
    "slug": "/api/claude-native",
    "group": "api",
    "summary": "按 Anthropic Messages API 的原生请求结构接入 Claude，重点看鉴权头、版本头和适用边界。",
    "order": 20,
    "markdownPath": "content/api/claude-native.md"
  },
  {
    "sourceKey": "../../content/api/gemini-native.md",
    "title": "Gemini 原生接入",
    "slug": "/api/gemini-native",
    "group": "api",
    "summary": "按 Google Gemini 的原生请求格式接入，重点看 generateContent、streamGenerateContent 和 x-goog-api-key。",
    "order": 30,
    "markdownPath": "content/api/gemini-native.md"
  },
  {
    "sourceKey": "../../content/sdk/openai.md",
    "title": "OpenAI SDK 接入",
    "slug": "/sdk/openai",
    "group": "sdk",
    "summary": "在真实项目里继续使用 OpenAI 官方 SDK，对接 RealmeRouter 的 OpenAI Compatible 入口。",
    "order": 10,
    "markdownPath": "content/sdk/openai.md"
  },
  {
    "sourceKey": "../../content/sdk/claude.md",
    "title": "Claude SDK 接入",
    "slug": "/sdk/claude",
    "group": "sdk",
    "summary": "使用 Anthropic 官方 SDK 连接 RealmeRouter 的 Claude 原生入口。",
    "order": 20,
    "markdownPath": "content/sdk/claude.md"
  },
  {
    "sourceKey": "../../content/sdk/gemini.md",
    "title": "Gemini SDK 接入",
    "slug": "/sdk/gemini",
    "group": "sdk",
    "summary": "使用 Google GenAI 官方 SDK 连接 RealmeRouter 的 Gemini 原生入口。",
    "order": 30,
    "markdownPath": "content/sdk/gemini.md"
  },
  {
    "sourceKey": "../../content/ai-guides/chatgpt-remote-codex.md",
    "title": "ChatGPT 手机远程控制 Codex App",
    "slug": "/ai-guides/chatgpt-remote-codex",
    "group": "ai-guides",
    "summary": "目标：用手机 ChatGPT App 远程控制 Mac 上的 Codex Desktop App；同时让桌面 Codex 的模型请求走第三方 Provider。",
    "order": 10,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/chatgpt-remote-codex.md"
  },
  {
    "sourceKey": "../../content/ai-guides/codex-app-tutorial.md",
    "title": "Codex App 从0到1完整入门教程",
    "slug": "/ai-guides/codex-app-tutorial",
    "group": "ai-guides",
    "summary": "把 Codex App 的每一个细节抽丝剥茧讲清楚，从安装、界面布局、设置页到权限管理的完整入门路线。",
    "order": 20,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/codex-app-tutorial.md"
  },
  {
    "sourceKey": "../../content/ai-guides/codex-pro-tips.md",
    "title": "如何把 Codex 用到极致",
    "slug": "/ai-guides/codex-pro-tips",
    "group": "ai-guides",
    "summary": "Codex 官方团队的进阶用法：持久对话流、任务干预与排队、对话流自动化、目标驱动、侧边栏审查和共享记忆。",
    "order": 25,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/codex-pro-tips.md"
  },
  {
    "sourceKey": "../../content/ai-guides/codex-masterclass.md",
    "title": "Codex 最强实战课速览",
    "slug": "/ai-guides/codex-masterclass",
    "group": "ai-guides",
    "summary": "一套不到2小时的 Codex + GPT-5.5 免费中文实战教程，从插件配置到自动化工作流搭建，全程手把手演示。",
    "order": 26,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/codex-masterclass.md"
  },
  {
    "sourceKey": "../../content/ai-guides/claude-multi-agent-team.md",
    "title": "构建 Claude 多代理团队",
    "slug": "/ai-guides/claude-multi-agent-team",
    "group": "ai-guides",
    "summary": "10 步教你用 Claude Managed Agents 构建多代理协作团队，实现并行处理、专业分工和成本优化。",
    "order": 28,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/claude-multi-agent-team.md"
  },
  {
    "sourceKey": "../../content/ai-guides/obsidian-kb-guide.md",
    "title": "Obsidian 本地知识库完整入门教程",
    "slug": "/ai-guides/obsidian-kb-guide",
    "group": "ai-guides",
    "summary": "从安装到插件、模板、数据导入、AI 集成的 Obsidian 全流程入门，帮你搭建真正属于自己的「第二大脑」。",
    "order": 30,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/obsidian-kb-guide.md"
  },
  {
    "sourceKey": "../../content/ai-guides/backend-to-ai.md",
    "title": "后端转 AI 应用开发：一线实战转型指南",
    "slug": "/ai-guides/backend-to-ai",
    "group": "ai-guides",
    "summary": "一个 35 岁后端工程师裸辞转 AI 的真实经历，覆盖转型路径、常见误区、面试技巧和踩坑教训。",
    "order": 35,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/backend-to-ai.md"
  },
  {
    "sourceKey": "../../content/ai-guides/ai-shortfilm-prompts.md",
    "title": "AI 短片提示词方法论：从零做出被好莱坞导演认可的 AI 视频",
    "slug": "/ai-guides/ai-shortfilm-prompts",
    "group": "ai-guides",
    "summary": "拆解《丧尸清道夫》作者 Mx-Shell 的 5 段式提示词框架，教你用结构化思维写出能让 AI 生成高质量短片的提示词。含完整工具链、前置条件和最低启动方案。",
    "order": 38,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/ai-shortfilm-prompts.md"
  },
  {
    "sourceKey": "../../content/ai-guides/paper-research.md",
    "title": "用 MCP 搜索学术论文",
    "slug": "/ai-guides/paper-research",
    "group": "ai-guides",
    "summary": "通过 paper-research MCP 服务器，在 Codex 或 Claude Code 中直接搜索和阅读学术论文。",
    "order": 40,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/paper-research.md"
  },
  {
    "sourceKey": "../../content/ai-guides/git-worktree-parallel.md",
    "title": "让 Codex 并行开发",
    "slug": "/ai-guides/git-worktree-parallel",
    "group": "ai-guides",
    "summary": "Git Worktree + Squash + Codex 并行开发实战，用 Git Worktree 隔离多个并行任务，每个任务独立用 Codex 开发，完成后 Squash 成干净提交再合并。一套让 AI 编程真正跑得起来的工作流。",
    "order": 42,
    "bucket": "tutorials",
    "markdownPath": "content/ai-guides/git-worktree-parallel.md"
  },
  {
    "sourceKey": "../../content/ai-guides/codex-plus-plus.md",
    "title": "Codex++ 增强工具",
    "slug": "/ai-guides/codex-plus-plus",
    "group": "ai-guides",
    "summary": "Codex App 的外部增强启动器，解锁插件入口、支持中转注入、会话管理等功能。",
    "order": 45,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/codex-plus-plus.md"
  },
  {
    "sourceKey": "../../content/ai-guides/windows-mcp.md",
    "title": "Windows-MCP 让 Codex 操控电脑",
    "slug": "/ai-guides/windows-mcp",
    "group": "ai-guides",
    "summary": "通过 Windows-MCP 服务器，让 Codex 或 Claude Code 在 Windows 上实现 Computer Use。",
    "order": 50,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/windows-mcp.md"
  },
  {
    "sourceKey": "../../content/ai-guides/claude-desktop-zh-cn.md",
    "title": "Claude Desktop 中文补丁",
    "slug": "/ai-guides/claude-desktop-zh-cn",
    "group": "ai-guides",
    "summary": "一键给 Claude Desktop 添加中文界面，支持简体和繁体中文。",
    "order": 55,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/claude-desktop-zh-cn.md"
  },
  {
    "sourceKey": "../../content/ai-guides/cockpit-tools.md",
    "title": "Cockpit Tools 多账号管理",
    "slug": "/ai-guides/cockpit-tools",
    "group": "ai-guides",
    "summary": "通用 AI IDE 账号管理工具，支持 Codex、Cursor、Copilot 等多平台多账号切换与配额监控。",
    "order": 60,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/cockpit-tools.md"
  },
  {
    "sourceKey": "../../content/ai-guides/cheat-on-content.md",
    "title": "视频选题预测与复盘 Skill",
    "slug": "/ai-guides/cheat-on-content",
    "group": "ai-guides",
    "summary": "面向内容创作者的 Claude Code skill——盲预测播放量、T+3d 复盘对账、评分公式自动进化，把直觉变成可校准的预测循环。",
    "order": 66,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/cheat-on-content.md"
  },
  {
    "sourceKey": "../../content/ai-guides/gstack.md",
    "title": "gstack - AI 虚拟工程团队",
    "slug": "/ai-guides/gstack",
    "group": "ai-guides",
    "summary": "YC CEO Garry Tan 开源的 Claude Code 工作流工具包，20+ 个专家角色覆盖从构思到发布的全流程，支持 10+ AI 编码工具。",
    "order": 65,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/gstack.md"
  },
  {
    "sourceKey": "../../content/ai-guides/superpowers.md",
    "title": "Superpowers：强制 TDD 和双阶段 Review 的 AI 编程方法论",
    "slug": "/ai-guides/superpowers",
    "group": "ai-guides",
    "summary": "214K Star 的 AI 编程方法论框架，自动触发结构化开发流程——brainstorming、TDD、subagent 双阶段 review、git worktree 隔离，支持 8 个主流 Agent 平台。",
    "order": 68,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/superpowers.md"
  },
  {
    "sourceKey": "../../content/ai-guides/gsap-skills.md",
    "title": "GSAP AI Skills 动画技能",
    "slug": "/ai-guides/gsap-skills",
    "group": "ai-guides",
    "summary": "GSAP 官方 AI 技能包，教 AI 编码助手正确使用 GSAP 动画库。",
    "order": 70,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/gsap-skills.md"
  },
  {
    "sourceKey": "../../content/ai-guides/warp.md",
    "title": "Warp AI 终端",
    "slug": "/ai-guides/warp",
    "group": "ai-guides",
    "summary": "AI 驱动的开发终端，内置编码代理，支持 Claude Code、Codex 等外部代理。",
    "order": 75,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/warp.md"
  },
  {
    "sourceKey": "../../content/ai-guides/rtk.md",
    "title": "RTK Token 优化工具",
    "slug": "/ai-guides/rtk",
    "group": "ai-guides",
    "summary": "CLI 代理工具，在 AI 编程工具执行 Shell 命令时自动压缩输出，降低 60-90% 的 Token 消耗。",
    "order": 80,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/rtk.md"
  },
  {
    "sourceKey": "../../content/ai-guides/reasonix.md",
    "title": "Reasonix：DeepSeek 原生终端 AI 编程 Agent",
    "slug": "/ai-guides/reasonix",
    "group": "ai-guides",
    "summary": "围绕 DeepSeek prefix cache 设计的终端 AI 编程 Agent，1M 上下文窗口，单日 99.82% cache 命中，双模型协作，MCP 插件系统，MIT 开源。",
    "order": 82,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/reasonix.md"
  },
  {
    "sourceKey": "../../content/ai-guides/catpaw.md",
    "title": "CatPaw：AI 编程跨会话工作流",
    "slug": "/ai-guides/catpaw",
    "group": "ai-guides",
    "summary": "AI 编程协作的工作流运行时，用文件系统实现跨会话记忆，四级任务路由自动管理需求、计划和验证记录。",
    "order": 87,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/catpaw.md"
  },
  {
    "sourceKey": "../../content/ai-guides/lobehub.md",
    "title": "LobeHub：AI Agent 运营平台完全指南",
    "slug": "/ai-guides/lobehub",
    "group": "ai-guides",
    "summary": "78K Star 的开源 AI Agent 运营平台——前后端架构解析、运行原理、使用场景、与 Dify/Coze 对比，以及它和编码工具的本质区别。",
    "order": 88,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/lobehub.md"
  },
  {
    "sourceKey": "../../content/ai-guides/agent-ops-kit.md",
    "title": "agent-ops-kit 个人 AI 能力仓库",
    "slug": "/ai-guides/agent-ops-kit",
    "group": "ai-guides",
    "summary": "把散落在各处的 AI 技能、MCP 服务器、提示词和工作流统一到一个 Git 仓库里管理，支持 Claude Code、Codex、Cursor 等多平台。",
    "order": 85,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/agent-ops-kit.md"
  },
  {
    "sourceKey": "../../content/ai-guides/ai-tools-ecosystem.md",
    "title": "AI 编程工具生态全景",
    "slug": "/ai-guides/ai-tools-ecosystem",
    "group": "ai-guides",
    "summary": "从角色库到代码图谱，从工程工作站到 Token 压缩器——逐层拆解 12 个热门 AI 编程开源项目的本质差异、适用场景和组合策略。",
    "order": 90,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/ai-tools-ecosystem.md"
  },
  {
    "sourceKey": "../../content/ai-guides/agent-skills-marketplaces.md",
    "title": "AI Agent Skills 市场全景",
    "slug": "/ai-guides/agent-skills-marketplaces",
    "group": "ai-guides",
    "summary": "从 Vercel 官方的 skills.sh 到社区驱动的 SkillsMP，逐个验证 9 个 Agent Skills 平台的真实规模、内容质量和实用价值。",
    "order": 95,
    "bucket": "tools",
    "markdownPath": "content/ai-guides/agent-skills-marketplaces.md"
  },
  {
    "sourceKey": "../../content/examples/responses.md",
    "title": "Responses 示例",
    "slug": "/examples/responses",
    "group": "examples",
    "summary": "使用统一的 Responses 接口组织文本与多模态输入，适合新项目和更复杂的输入结构。",
    "order": 10,
    "bucket": "core-requests",
    "markdownPath": "content/examples/responses.md"
  },
  {
    "sourceKey": "../../content/examples/openai-compatible.md",
    "title": "OpenAI Compatible 最小示例",
    "slug": "/examples/openai-compatible",
    "group": "examples",
    "summary": "用一段最小 curl 先验证 OpenAI Compatible 入口、Key 和模型是否跑通，再决定往 Responses、Chat Completions 或媒体能力继续扩展。",
    "order": 15,
    "bucket": "core-requests",
    "markdownPath": "content/examples/openai-compatible.md"
  },
  {
    "sourceKey": "../../content/examples/chat-completions.md",
    "title": "Chat Completions 示例",
    "slug": "/examples/chat-completions",
    "group": "examples",
    "summary": "使用传统 OpenAI messages 结构发起聊天、多模态输入和工具调用请求。",
    "order": 20,
    "bucket": "core-requests",
    "markdownPath": "content/examples/chat-completions.md"
  },
  {
    "sourceKey": "../../content/examples/images.md",
    "title": "Images 示例",
    "slug": "/examples/images",
    "group": "examples",
    "summary": "使用 OpenAI Compatible 的 Images 接口完成图像生成、编辑和变体处理。",
    "order": 30,
    "bucket": "media-capabilities",
    "markdownPath": "content/examples/images.md"
  },
  {
    "sourceKey": "../../content/examples/audio.md",
    "title": "Audio 示例",
    "slug": "/examples/audio",
    "group": "examples",
    "summary": "使用 OpenAI Compatible 的 Audio 接口完成语音转文字和文字转语音。",
    "order": 40,
    "bucket": "media-capabilities",
    "markdownPath": "content/examples/audio.md"
  },
  {
    "sourceKey": "../../content/examples/claude.md",
    "title": "Claude 原生示例",
    "slug": "/examples/claude",
    "group": "examples",
    "summary": "使用 Claude 原生 Messages API 发起请求，包括 curl 和 Python SDK 两种方式。",
    "order": 60,
    "bucket": "native-apis",
    "markdownPath": "content/examples/claude.md"
  },
  {
    "sourceKey": "../../content/examples/gemini.md",
    "title": "Gemini 原生示例",
    "slug": "/examples/gemini",
    "group": "examples",
    "summary": "使用 Gemini 原生 generateContent、streamGenerateContent 和 Python SDK 快速验证原生入口是否可用。",
    "order": 70,
    "bucket": "native-apis",
    "markdownPath": "content/examples/gemini.md"
  }
] satisfies DocMeta[];
