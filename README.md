# `@ainestracloud/cli`

Zero-dependency one-command configurator for **Codex CLI / Desktop App**, **Claude Code**, and **Gemini CLI** using **[Ainestra Cloud](https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli)**.

- Non-destructive: automatically creates timestamped `.bak.*` backups before updating existing files.
- Protocol-safe: strips accidental `/v1` suffixes for Claude Code (`ANTHROPIC_BASE_URL`) and sets `wire_api = "responses"` for Codex.
- Verification built in: run `--verify` to test zero-cost `GET /v1/models` connectivity immediately.

## Prerequisites

Get an API key at [Ainestra Cloud](https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli) ([简体中文](https://ainestracloud.com/zh-hans/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli)) and export it:

```bash
export AINESTRA_API_KEY="sk-your-ainestra-key"
```

## Usage (Zero Dependencies, Node >= 18)

Run directly from GitHub via `npx`:

```bash
# Configure Codex CLI & Desktop App (~/.codex/config.toml & ~/.codex/auth.json)
npx -y github:AthrunChen/ainestra-cli --client codex --key "$AINESTRA_API_KEY" --verify

# Configure Claude Code (~/.claude/settings.json, without trailing /v1)
npx -y github:AthrunChen/ainestra-cli --client claude --key "$AINESTRA_API_KEY"

# Preview configuring all three clients without writing to disk
npx -y github:AthrunChen/ainestra-cli --client all --key "$AINESTRA_API_KEY" --dry-run
```

Or clone and run locally:

```bash
git clone https://github.com/AthrunChen/ainestra-cli.git
cd ainestra-cli
node ./bin/ainestra-cli.mjs --client all --key "$AINESTRA_API_KEY" --dry-run
```

## Links

- Official Website: [https://ainestracloud.com/](https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli) ([简体中文](https://ainestracloud.com/zh-hans/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli))
- Client Setup Guides: [https://ainestracloud.com/apps/](https://ainestracloud.com/apps/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli)
- Documentation: [https://docs.ainestracloud.com/](https://docs.ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli)

## Related Open-Source Tools

- [multi-agent-gateway-starter](https://github.com/AthrunChen/multi-agent-gateway-starter) — Polyglot Python/TS starter kit & CLI for OpenAI Agents SDK, LangGraph, Pydantic AI, Vercel AI SDK & Anthropic SDK
- [toonflow-media-bridge](https://github.com/AthrunChen/toonflow-media-bridge) — Unified Text/Image/Video bridge & MCP server for Toonflow AI short-drama workflows
- [agent-eval-matrix](https://github.com/AthrunChen/agent-eval-matrix) — Multi-model LLM eval harness with 4 deterministic graders and best-value cost-savings routing
- [llm-gateway-smoke](https://github.com/AthrunChen/llm-gateway-smoke) — Multi-protocol conformance, SSE TTFT & failover smoke verifier with JUnit XML CI reports
- [prompt-cache-radar](https://github.com/AthrunChen/prompt-cache-radar) — Local diagnostic proxy & MCP server inspecting Anthropic/OpenAI prompt cache hit rates and prefix drift
- [mcp-tool-token-budget](https://github.com/AthrunChen/mcp-tool-token-budget) — CLI & MCP server auditing MCP tool schemas for context-window token bloat and CI budgets
- [hyperframes-ai-assets](https://github.com/AthrunChen/hyperframes-ai-assets) — Declarative AI visual asset generator, lockfile cache & MCP server for HyperFrames / HTML video compositions
- [coding-agent-env-setup](https://github.com/AthrunChen/coding-agent-env-setup) — One-command config doctor for Claude Code, Codex, Cline, and OpenCode
- [ai-model-price-bench](https://github.com/AthrunChen/ai-model-price-bench) — Real-time LLM pricing & latency benchmarking CLI
- [ainestra-multimodal-mcp](https://github.com/AthrunChen/ainestra-multimodal-mcp) — MCP server for unified image, video, music, and 3D generation
- [storyboard-asset-kit](https://github.com/AthrunChen/storyboard-asset-kit) — Multimodal storyboard-to-video asset pipeline CLI
