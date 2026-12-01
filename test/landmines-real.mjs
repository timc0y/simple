// Explicit optional-tool gate: never skipped when the toolchain is missing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { scanLandmines } from '../skills/simple/scripts/landmines.mjs';

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'simple landmines real '));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return (source, options = {}, file = 'subject.test.ts') => {
    writeFileSync(join(cwd, file), source);
    const result = scanLandmines([file], { cwd, json: true, ...options });
    assert.equal(result.error, undefined); assert.equal(result.signal, null);
    return { ...result, report: result.status === 0 || result.stdout.trimStart().startsWith('{') ? JSON.parse(result.stdout) : null };
  };
}
const prefix = `import { test, vi, expect } from 'vitest';\n`;

test('real engine rejects each selected testing pattern', t => {
  const run = fixture(t);
  const cases = [
    ['no-fixed-sleep', `import {setTimeout as sleep} from 'node:timers/promises'; test('wait', async()=>{ await sleep(10); });`],
    ['no-flake-masking', `test('retry', ()=>{}, {retry:2});`],
    ['no-unsignaled-poll', `test('poll', async()=>{const requests=[]; await expect.poll(()=>requests.length).toBe(1);});`],
    ['strict-msw', `import {setupServer} from 'msw/node'; const server=setupServer(); server.listen();`],
  ];
  for (const [rule, source] of cases) {
    const result = run(prefix + source);
    assert.equal(result.status, 1, `${rule}: ${result.stderr}`);
    assert.ok(result.report.diagnostics.some(d => d.code === `landmines-testing(${rule})`), rule);
    assert.equal(result.report.number_of_rules, 4);
  }
});

test('real engine permits event completion, explicit MSW rejection and controlled provider doubles', t => {
  const run = fixture(t);
  const result = run(prefix + `
    import {setupServer} from 'msw/node';
    // This documents why a controlled inference response is needed.
    const server=setupServer(); server.listen({onUnhandledRequest:'error'});
    function response(): string {return '{"preserved":false}';}
    test('event', async()=>{const done=Promise.withResolvers(); done.resolve(); await done.promise;});
    test('provider failure path', ()=>{const generate=vi.fn().mockResolvedValue(response()); expect(generate).toBeDefined();});
  `);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.deepEqual(result.report.diagnostics, []);
  assert.equal(result.report.number_of_files, 1);
});

test('real allowance ratchet accepts its exact count and rejects growth and stale entries', t => {
  const run = fixture(t), source = prefix + `import {setTimeout as sleep} from 'node:timers/promises'; test('legacy', async()=>{await sleep(10);});`;
  const allowances = {'no-fixed-sleep': {'subject.test.ts': 1}};
  assert.equal(run(source, { allowances }).status, 0);
  const grew = run(source + `test('another', async()=>{await sleep(20);});`, { allowances });
  assert.equal(grew.status, 1);
  const retired = run(prefix + `test('no delay', ()=>{});`, { allowances });
  assert.equal(retired.status, 1);
  assert.ok(retired.report.diagnostics.some(d => /now has 0/.test(d.message)));
});

test('unsupported input is not reported as a clean lint run', t => {
  const result = fixture(t)('This is not JavaScript.', {}, 'notes.md');
  assert.notEqual(result.status, 0);
});

test('known MSW callback limitation is visible: accepted syntax does not prove runtime rejection', t => {
  const result = fixture(t)(`import {setupServer} from 'msw/node'; const server=setupServer(); server.listen({onUnhandledRequest:()=>{}});`);
  assert.equal(result.status, 0, 'upstream accepts callback syntax without establishing that it rejects anything');
});
