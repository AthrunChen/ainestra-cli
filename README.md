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
