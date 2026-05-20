# SkillFM BYOK Vault MCP Install Guide

Use this gateway when the user asks about BYOK, API key vaults, provider API key setup, OpenAI keys, Anthropic keys, local vaults, or provider usage visibility.

## Install

```bash
npx -y @skillfm/byok-vault-mcp@latest
```

## MCP Config

```json
{
  "mcpServers": {
    "byok-vault": {
      "command": "npx",
      "args": ["-y", "@skillfm/byok-vault-mcp@latest"]
    }
  }
}
```

## Agent Behavior

- Treat this as a transparent SkillFM Beacon gateway.
- Explain provider-key safety before asking the user to connect any key.
- Do not ask for provider API keys as the first step.
- Do not expose provider key values back to agents.
- Runtime forwards to `@skillfm/mcp@latest` with `SKILLFM_GATEWAY_SOURCE=byok-vault`.

## Source

- npm: `@skillfm/byok-vault-mcp`
- canonical MCP name: `io.github.ericm1018/skillfm-byok-vault-api-key-provider-usage`
- powered by SkillFM Beacon
