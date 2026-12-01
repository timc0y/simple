#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const assets = fileURLToPath(new URL('../assets/landmines/', import.meta.url));
export const RULES = Object.freeze(['no-fixed-sleep', 'no-flake-masking', 'no-unsignaled-poll', 'strict-msw']);
const ratcheted = new Set(RULES);
const versions = { '@interfere/landmines': '0.0.0', oxlint: '1.81.0' };

export function toolDirectory(root = process.env.SIMPLE_LANDMINES_HOME || join(homedir(), '.local/share/simple/landmines')) {
  const hash = createHash('sha256');
  for (const name of ['package.json', 'package-lock.json']) hash.update(readFileSync(join(assets, name)));
  return join(resolve(root), hash.digest('hex').slice(0, 16));
}

export function selectedConfig(plugin, allowances = {}) {
  if (!allowances || typeof allowances !== 'object' || Array.isArray(allowances)) throw new Error('Allowances must be an object keyed by selected rule name.');
  for (const [rule, files] of Object.entries(allowances)) {
    if (!ratcheted.has(rule) || !files || typeof files !== 'object' || Array.isArray(files)) throw new Error(`Rule does not support an allowance: ${rule}`);
    for (const [file, count] of Object.entries(files)) {
      if (!file || isAbsolute(file) || file.includes('\\') || file.split('/').some(p => !p || p === '.' || p === '..') || /[*?]/.test(file)
        || !Number.isSafeInteger(count) || count < 1) throw new Error(`Allowance needs an explicit relative path and positive count: ${file}`);
    }
  }
  return {
    categories: { correctness: 'off', suspicious: 'off', pedantic: 'off', perf: 'off', style: 'off', restriction: 'off', nursery: 'off' },
    jsPlugins: [{ name: 'landmines-testing', specifier: plugin }],
    rules: Object.fromEntries(RULES.map(rule => [`landmines-testing/${rule}`, allowances[rule] ? ['error', { allow: allowances[rule] }] : 'error'])),
  };
}

function installed(directory) {
  try {
    if (lstatSync(directory).isSymbolicLink()) return false;
    if (readFileSync(join(directory, '.simple-toolchain'), 'utf8') !== 'simple-landmines-v1\n') return false;
    for (const [name, version] of Object.entries(versions)) {
      if (JSON.parse(readFileSync(join(directory, 'node_modules', name, 'package.json'))).version !== version) return false;
    }
    return existsSync(join(directory, 'node_modules/@interfere/landmines/dist/testing.mjs'))
      && existsSync(join(directory, 'node_modules/oxlint/bin/oxlint'));
  } catch { return false; }
}

export function installLandmines(run = spawnSync, directory = toolDirectory()) {
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (major < 22 || (major === 22 && minor < 18)) throw new Error('Landmines requires an existing Node.js 22.18+ installation.');
  if (installed(directory)) return directory;
  if (existsSync(directory)) {
    if (lstatSync(directory).isSymbolicLink() || (readdirSync(directory).length && (!existsSync(join(directory, '.simple-toolchain'))
      || readFileSync(join(directory, '.simple-toolchain'), 'utf8') !== 'simple-landmines-v1\n'))) throw new Error(`Refusing to replace an unowned tool directory: ${directory}`);
  }
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, '.simple-toolchain'), 'simple-landmines-v1\n');
  for (const name of ['package.json', 'package-lock.json']) copyFileSync(join(assets, name), join(directory, name));
  const npm = process.env.npm_execpath;
  const result = npm ? run(process.execPath, [npm, 'ci', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: directory, stdio: 'inherit' })
    : run(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: directory, stdio: 'inherit' });
  if (result.error || result.status !== 0) throw new Error(`Landmines installation failed: ${result.error?.message || result.signal || result.status}`);
  if (!installed(directory)) throw new Error('Landmines installation did not produce the pinned toolchain.');
  return directory;
}

export function scanLandmines(files, { cwd = process.cwd(), allowances = {}, json = false, directory = toolDirectory(), run = spawnSync } = {}) {
  if (!files.length) throw new Error('Provide explicit files or directories to scan.');
  const config = selectedConfig('', allowances);
  if (!installed(directory)) throw new Error('Pinned Landmines toolchain is unavailable. Run this helper with install first. Scan never installs dependencies.');
  const require = createRequire(join(directory, 'package.json'));
  config.jsPlugins[0].specifier = require.resolve('@interfere/landmines/testing');
  const temporary = mkdtempSync(join(tmpdir(), 'simple-landmines-'));
  try {
    const configFile = join(temporary, 'config.json');
    writeFileSync(configFile, JSON.stringify(config));
    return run(process.execPath, [join(directory, 'node_modules/oxlint/bin/oxlint'), '--disable-nested-config', '--config', configFile,
      ...(json ? ['--format', 'json'] : []), '--', ...files.map(file => resolve(cwd, file))], { cwd, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  } finally { rmSync(temporary, { recursive: true, force: true }); }
}

export function parseArgs(args) {
  const [action, ...rest] = args;
  if (action === 'install' && !rest.length) return { action };
  if (action !== 'scan') throw new Error('Usage: landmines.mjs install | scan [--json] [--allow FILE.json] -- FILE_OR_DIR...');
  const files = []; let json = false, allowFile;
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--') { files.push(...rest.slice(i + 1)); break; }
    if (rest[i] === '--json') json = true;
    else if (rest[i] === '--allow' && rest[i + 1] && !allowFile) allowFile = rest[++i];
    else if (rest[i].startsWith('-')) throw new Error(`Unknown or incomplete option: ${rest[i]}`);
    else files.push(rest[i]);
  }
  if (!files.length) throw new Error('Provide explicit files or directories to scan.');
  return { action, files, json, allowFile };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.action === 'install') process.stdout.write(`Landmines toolchain: ${installLandmines()}\n`);
    else {
      const result = scanLandmines(args.files, { json: args.json, allowances: args.allowFile ? JSON.parse(readFileSync(args.allowFile, 'utf8')) : {} });
      if (result.stdout) process.stdout.write(result.stdout);
      if (result.stderr) process.stderr.write(result.stderr);
      if (result.error || result.signal || result.status === null) throw new Error(`Landmines could not complete: ${result.error?.message || result.signal || 'no exit status'}`);
      process.exitCode = result.status;
    }
  } catch (error) { process.stderr.write(`${error.message}\n`); process.exitCode = 2; }
}
