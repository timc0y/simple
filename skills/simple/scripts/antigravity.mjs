#!/usr/bin/env node

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { assembleContext } from "./context.mjs";

function quote(value) {
  if (/[\r\n\0]/.test(value)) throw new Error("Unsupported command path");
  if (process.platform === "win32") {
    if (/["%!]/.test(value)) throw new Error("Move the checkout to a path without quote, percent or exclamation characters");
    return `"${value}"`;
  }
  return `'${value.replaceAll("'", "'\"'\"'")}'`;
}

export function hookConfiguration() {
  const command = `${quote(process.execPath)} ${quote(fileURLToPath(import.meta.url))} context`;
  return { simple: { PreInvocation: [{ type: "command", command, timeout: 3 }] } };
}

function systemMessage(text) {
  return { injectSteps: [{ systemMessage: { systemMessage: text } }] };
}

function digest(text) {
  return createHash("sha256").update(text).digest("hex");
}

function deduplicatedSystemMessage(text, payload, options) {
  const conversationId = payload?.conversationId;
  if (typeof conversationId !== "string" || conversationId.length === 0) return systemMessage(text);
  const directory = options.stateDirectory ?? join(tmpdir(), "simple-antigravity");
  const value = digest(text);
  try {
    mkdirSync(directory, { recursive: true, mode: 0o700 });
    const path = join(directory, `${digest(`antigravity:${conversationId}`)}.json`);
    let prior = null;
    try {
      prior = JSON.parse(readFileSync(path, "utf8"));
    } catch {}
    if (prior?.version === 1 && prior.digest === value) return {};
    writeFileSync(path, JSON.stringify({ version: 1, digest: value, updatedAt: new Date().toISOString() }), { mode: 0o600 });
  } catch {
    process.stderr.write("simple antigravity: injection state unavailable; repeated context is possible\n");
  }
  return systemMessage(text);
}

export function contextResponse(payload, options = {}) {
  const raw = payload?.workspacePaths;
  if (!Array.isArray(raw) || raw.some((path) => typeof path !== "string" || !isAbsolute(path))) {
    return deduplicatedSystemMessage("Simple: workspace identity is unavailable. No repository context was injected; establish the active directory before reading its profile.", payload, options);
  }
  const roots = [...new Set(raw.map((path) => resolve(path)))];
  if (roots.length !== 1) {
    return deduplicatedSystemMessage("Simple: the host has zero or multiple workspace roots. No repository context was injected. Select the working directory for this task and read its nearest SIMPLE.md; do not merge unrelated profiles.", payload, options);
  }
  const current = assembleContext({ ...options, cwd: roots[0] });
  for (const error of current.errors) process.stderr.write(`simple antigravity: ${error}\n`);
  if (!current.text) {
    return current.complete ? {} : deduplicatedSystemMessage("Simple context is unavailable; read the owning sources before relying on repository facts.", payload, options);
  }
  return deduplicatedSystemMessage(current.text, payload, options);
}

async function readInput() {
  let input = "";
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) {
    input += chunk;
    if (Buffer.byteLength(input) > 262144) throw new Error("Hook input exceeds 256 KiB");
  }
  return JSON.parse(input || "{}");
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const mode = process.argv[2];
  try {
    if (mode === "config") process.stdout.write(`${JSON.stringify(hookConfiguration(), null, 2)}\n`);
    else if (mode === "context") process.stdout.write(`${JSON.stringify(contextResponse(await readInput()))}\n`);
    else {
      process.stderr.write("Usage: antigravity.mjs <config|context>\n");
      process.exitCode = 2;
    }
  } catch (error) {
    process.stderr.write(`simple antigravity: ${error instanceof SyntaxError ? "Invalid JSON hook input" : error.message}\n`);
    if (mode === "context") process.stdout.write("{}\n");
    else process.exitCode = 1;
  }
}
