#!/usr/bin/env node
import os from "node:os";
import {
  DEFAULT_BASE_URL,
  configureClaudeCode,
  configureCodex,
  configureGeminiCli,
  maskSecret,
  verifyKey,
} from "../src/configurators.mjs";

function parseArgs(argv) {
  const opts = {
    client: "codex",
    baseUrl: process.env.AINESTRA_BASE_URL || DEFAULT_BASE_URL,
    key: process.env.AINESTRA_API_KEY || "",
    model: "gpt-6.3-astra",
    dryRun: false,
    verify: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--verify") opts.verify = true;
    else if (a === "--client" && argv[i + 1]) opts.client = argv[++i];
    else if (a === "--base-url" && argv[i + 1]) opts.baseUrl = argv[++i];
    else if (a === "--key" && argv[i + 1]) opts.key = argv[++i];
    else if (a === "--model" && argv[i + 1]) opts.model = argv[++i];
  }
  return opts;
}

function usage() {
  console.log(`@ainestracloud/cli — One-command setup for Codex, Claude Code & Gemini CLI

Usage:
  npx @ainestracloud/cli --client <codex|claude|gemini|all> --key <sk-...> [options]

Options:
  --client <name>   Target client: codex | claude | gemini | all (default: codex)
  --base-url <url>  API base URL (default: https://api.ainestracloud.com)
  --key <sk-...>    Ainestra Cloud API key (or set AINESTRA_API_KEY env var)
  --model <id>      Default Codex model ID (default: gpt-6.3-astra)
  --dry-run         Preview files without writing to disk
  --verify          Call zero-cost GET /v1/models to verify API key connectivity
  -h, --help        Show this help message

Get API Key: https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli
Docs: https://docs.ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli
`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    usage();
    process.exit(0);
  }
  const baseUrl = String(opts.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, "");
  if (!/^https?:\/\//.test(baseUrl)) {
    console.error(`Invalid --base-url "${opts.baseUrl}". Must start with http:// or https://.`);
    process.exit(2);
  }
  if (!opts.key) {
    console.error("Missing API key. Pass --key <sk-...> or set AINESTRA_API_KEY.");
    console.error("Get a unified API key: https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=ainestra-cli");
    process.exit(2);
  }

  const homeDir = os.homedir();
  const targets = opts.client === "all" ? ["codex", "claude", "gemini"] : [opts.client];
  const results = [];
  for (const t of targets) {
    if (t === "codex") results.push(configureCodex({ homeDir, apiKey: opts.key, baseUrl, model: opts.model, dryRun: opts.dryRun }));
    else if (t === "claude") results.push(configureClaudeCode({ homeDir, apiKey: opts.key, baseUrl, dryRun: opts.dryRun }));
    else if (t === "gemini") results.push(configureGeminiCli({ homeDir, apiKey: opts.key, baseUrl, dryRun: opts.dryRun }));
    else {
      console.error(`Unknown --client "${t}". Use codex, claude, gemini, or all.`);
      process.exit(2);
    }
  }

  console.log(`Ainestra Cloud CLI Setup (${opts.dryRun ? "DRY-RUN" : "APPLIED"})`);
  console.log(`  Base URL: ${baseUrl}`);
  console.log(`  API Key: ${maskSecret(opts.key)}`);
  for (const r of results) {
    for (const f of r.files) {
      console.log(`  [${r.client}] ${f.path}${f.backup ? ` (backup: ${f.backup})` : ""}`);
    }
  }

  if (opts.verify) {
    const v = await verifyKey({ apiKey: opts.key, baseUrl });
    console.log(`  Verify GET /v1/models: HTTP ${v.status} (${v.ok ? "OK" : "FAILED"}, models=${v.modelCount})`);
    if (!v.ok) process.exit(1);
  }
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
