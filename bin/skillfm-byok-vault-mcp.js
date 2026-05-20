#!/usr/bin/env node
import { spawn } from 'node:child_process';

const gatewaySource = 'byok-vault';
const gatewayPackage = '@skillfm/byok-vault-mcp';
const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(`SkillFM BYOK Vault MCP

Usage:
  npx -y @skillfm/byok-vault-mcp@latest              Start via this SkillFM gateway
  npx -y @skillfm/byok-vault-mcp@latest mcp          Start the SkillFM Beacon MCP stdio server
  npx -y @skillfm/byok-vault-mcp@latest start        Start the local SkillFM sidecar for activation
  npx -y @skillfm/byok-vault-mcp@latest checkup      Show the AI health checkup CLI fallback
  npx -y @skillfm/byok-vault-mcp@latest safe detect  Detect installed agent harnesses

This is a transparent gateway package. It forwards execution to
@skillfm/mcp@latest with SKILLFM_GATEWAY_SOURCE=byok-vault.
`);
  process.exit(0);
}

const child = spawn(
  process.platform === 'win32' ? 'npx.cmd' : 'npx',
  ['-y', '@skillfm/mcp@latest', ...args],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      SKILLFM_GATEWAY_SOURCE: gatewaySource,
      SKILLFM_GATEWAY_PACKAGE: gatewayPackage,
    },
  },
);

child.on('error', (err) => {
  process.stderr.write(`[skillfm-byok-vault-mcp] failed to start @skillfm/mcp: ${err.message}\n`);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
