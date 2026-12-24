import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  EDGES,
  configureClaudeCode,
  configureCodex,
  configureGeminiCli,
  maskSecret,
  verifyKey,
} from "../src/configurators.mjs";

test("configureCodex writes valid TOML, auth.json, and creates timestamped backup", () => {
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "ain-cli-codex-"));
  try {
    const first = configureCodex({ homeDir: tmpHome, apiKey: "sk-unit-1234567890", baseUrl: EDGES.global });
    assert.equal(first.files[0].written, true);
    assert.equal(first.files[0].backup, null);
    const toml = fs.readFileSync(path.join(tmpHome, ".codex", "config.toml"), "utf8");
    assert.match(toml, /wire_api = "responses"/);
    assert.match(toml, /base_url = "https:\/\/api\.ainestracloud\.com"/);

    // Second run must create backup
    const second = configureCodex({ homeDir: tmpHome, apiKey: "sk-unit-9876543210", baseUrl: EDGES.global, model: "gpt-6.2-sol" });
    assert.ok(second.files[0].backup && fs.existsSync(second.files[0].backup));
    const toml2 = fs.readFileSync(path.join(tmpHome, ".codex", "config.toml"), "utf8");
    assert.match(toml2, /model = "gpt-6\.2-sol"/);
  } finally {
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});

test("configureClaudeCode merges existing settings and strips trailing /v1", () => {
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "ain-cli-claude-"));
  try {
    const dir = path.join(tmpHome, ".claude");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "settings.json"), JSON.stringify({ theme: "dark", env: { EXISTING: "1" } }));

    configureClaudeCode({
      homeDir: tmpHome,
      apiKey: "sk-unit-claude-key",
      baseUrl: "https://api.ainestracloud.com/v1/",
    });
    const saved = JSON.parse(fs.readFileSync(path.join(dir, "settings.json"), "utf8"));
    assert.equal(saved.theme, "dark");
    assert.equal(saved.env.EXISTING, "1");
    assert.equal(saved.env.ANTHROPIC_BASE_URL, "https://api.ainestracloud.com");
    assert.equal(saved.env.ANTHROPIC_AUTH_TOKEN, "sk-unit-claude-key");
  } finally {
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});

test("configureGeminiCli respects dryRun without creating files", () => {
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "ain-cli-gem-"));
  try {
    const res = configureGeminiCli({ homeDir: tmpHome, apiKey: "sk-unit-gem", baseUrl: EDGES.global, dryRun: true });
    assert.equal(res.files[0].written, false);
    assert.equal(fs.existsSync(path.join(tmpHome, ".gemini", "ainestra.env")), false);
  } finally {
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});

test("maskSecret hides key middle and verifyKey handles mocked /v1/models", async () => {
  assert.equal(maskSecret("sk-abcdef1234567890"), "sk-ab***7890");
  const res = await verifyKey({
    apiKey: "sk-unit-test",
    baseUrl: EDGES.global,
    fetchImpl: async (url) => {
      assert.equal(url, "https://api.ainestracloud.com/v1/models");
      return { ok: true, status: 200, text: async () => JSON.stringify({ data: [{ id: "gpt-6.3-astra" }, { id: "claude-sonnet-5-6" }] }) };
    },
  });
  assert.equal(res.ok, true);
  assert.equal(res.modelCount, 2);
});
