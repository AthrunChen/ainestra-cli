# `@ainestracloud/cli`

Zero-dependency one-command configurator for **Codex CLI / Desktop App**, **Claude Code**, and **Gemini CLI** using **[Ainestra Cloud](https://ainestracloud.com/)**.

- Non-destructive: automatically creates timestamped `.bak.*` backups before updating existing files.
- Protocol-safe: strips accidental `/v1` suffixes for Claude Code (`ANTHROPIC_BASE_URL`) and sets `wire_api = "responses"` for Codex.
- Verification built in: run `--verify` to test zero-cost `GET /v1/models` connectivity immediately.

## Usage

```bash
# Configure Codex CLI & Desktop App (~/.codex/config.toml & ~/.codex/auth.json)
npx -y @ainestracloud/cli --client codex --key "$AINESTRA_API_KEY" --verify

# Configure Claude Code (~/.claude/settings.json, without trailing /v1)
npx -y @ainestracloud/cli --client claude --key "$AINESTRA_API_KEY"

# Preview configuring all three clients without writing to disk
npx -y @ainestracloud/cli --client all --key "$AINESTRA_API_KEY" --dry-run
```

## Links

- Official Website: [https://ainestracloud.com/](https://ainestracloud.com/)
- Client Setup Guides: [https://ainestracloud.com/apps/](https://ainestracloud.com/apps/)
- Documentation: [https://docs.ainestracloud.com/](https://docs.ainestracloud.com/)
