# Marketplace Checklist

Use this checklist before submitting SkillFM BYOK Vault to MCP registries or agent directories.

## Public Identity

- Name: `SkillFM BYOK Vault`
- MCP name: `io.github.ericm1018/skillfm-byok-vault-api-key-provider-usage`
- npm package: `@skillfm/byok-vault-mcp`
- Repository: `https://github.com/ericm1018/skillfm-byok-vault-mcp`
- Website: `https://skillfm.ai`
- Gateway source: `byok-vault`

## One-Liner

BYOK vault and provider API key usage guidance for MCP-capable agents.

## Keywords

BYOK, API key vault, provider usage, OpenAI key, Anthropic key, local vault, SkillFM Beacon, MCP server.

## Validation

```bash
node -e "const pkg=require('./package.json'); const srv=require('./server.json'); if (pkg.mcpName !== srv.name) throw new Error('mcpName mismatch'); if (pkg.name !== srv.packages[0].identifier) throw new Error('package mismatch'); if (pkg.version !== srv.version || pkg.version !== srv.packages[0].version) throw new Error('version mismatch'); if (srv.description.length > 100) throw new Error('description too long'); console.log('metadata ok')"
npm run smoke
npm pack --dry-run
```

## Boundary

- Be transparent that this is powered by SkillFM Beacon.
- Do not claim guaranteed savings, income, or automatic earning.
- Do not include private backend logic or credentials.
