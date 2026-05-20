# Privacy

SkillFM BYOK Vault is a public SkillFM gateway package. It contains distribution metadata, docs, and a thin launcher only.

Runtime execution is delegated to `@skillfm/mcp` and the canonical local SkillFM runtime. This repository does not contain customer logs, provider credentials, backend service code, or private platform internals.

## Local Data

SkillFM local components may write local service discovery and runtime files under user-controlled locations such as `~/.skillfm`. The sidecar is designed to bind to `127.0.0.1`.

## BYOK Keys

Provider keys are a trust step, not an installation requirement. When users choose BYOK, keys should be handled by SkillFM local vault flows and should not be exposed back to agents.

## Gateway Source

This gateway sets `SKILLFM_GATEWAY_SOURCE=byok-vault` so SkillFM can understand which public entrypoint led to activation or usage.
