> Codex 和 Claude Code 推荐优先用 CC Switch 配置，见 [CC Switch 配置 Codex](/apps/cc-switch) 和 [CC Switch 配置 Claude Code](/apps/cc-switch-claude)。下面介绍的是手动配置方式。

所有 CLI 工具的地址统一用 `https://realmrouter.cn`，部分工具需要加 `/v1`，按各自说明填写。

## Claude Code

```bash
npm install -g @anthropic-ai/claude-code

export ANTHROPIC_API_KEY="your_api_key_here"
export ANTHROPIC_BASE_URL="https://realmrouter.cn"

claude
```

> 地址用根域名，不要自己拼 `/claude`。

## Codex CLI

```bash
npm install -g @openai/codex

mkdir -p ~/.codex

cat > ~/.codex/config.toml <<'EOF'
model = "gpt-5.3-codex"
model_reasoning_effort = "xhigh"
model_provider = "realmerouter"

[model_providers.realmerouter]
name = "realmerouter"
base_url = "https://realmrouter.cn/v1"
env_key = "ERGOUZI_CODEX_API_TOKEN"
wire_api = "responses"
EOF

export ERGOUZI_CODEX_API_TOKEN="your_api_token_here"

codex
```

关键点：

-   `env_key` 填的是环境变量名，不是 Token 本身
-   地址需要 `/v1`

## Gemini CLI

```bash
npm install -g @google/gemini-cli

cat >> ~/.env <<'EOF'
GOOGLE_GEMINI_BASE_URL=https://realmrouter.cn
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-2.5-flash
EOF

gemini
```

> 地址用根域名，不要自己拼 `/gemini`。

## OpenCode

按 provider 分开配置，保留工具对内置 provider 的优化：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "anthropic": {
      "name": "Anthropic",
      "options": { "baseURL": "https://realmrouter.cn" }
    },
    "openai": {
      "options": { "baseURL": "https://realmrouter.cn" }
    },
    "realmerouter": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "RealmeRouter",
      "options": { "baseURL": "https://realmrouter.cn" },
      "models": {
        "deepseek-v3.2": { "name": "DeepSeek V3.2" }
      }
    }
  }
}
```

配置完成后执行 `opencode auth login` 给对应 provider 加凭证。进入项目后 `/init` 初始化，`/models` 切模型。

## Factory Droid CLI

**macOS / Linux：**

```bash
curl -fsSL https://app.factory.ai/cli | sh
curl -fsSL https://raw.githubusercontent.com/QuantumNous/new-api-docs/refs/heads/main/helper/factory-cli-setup.sh | bash
droid
```

**Windows：**

```powershell
irm https://app.factory.ai/cli/windows | iex
iex (irm 'https://raw.githubusercontent.com/QuantumNous/new-api-docs/refs/heads/main/helper/factory-cli-setup.ps1')
droid
```

## 排错

-   **启动后 401** → 检查环境变量是否在当前 shell 中生效，重新 export 试试
-   **说兼容 OpenAI 但行为不一致** → 部分 CLI 内部走 Responses/WebSocket，不完全等同于 Chat Completions
-   **OpenCode 多 provider 越配越乱** → 不要把所有模型塞到同一个 provider 下，分开配
