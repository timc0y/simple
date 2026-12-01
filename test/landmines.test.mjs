import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { install, skillLinks } from '../scripts/link-skill.mjs';
import { RULES, installLandmines, parseArgs, scanLandmines, selectedConfig, toolDirectory } from '../skills/simple/scripts/landmines.mjs';

const temporary = t => { const d = mkdtempSync(join(tmpdir(), 'simple-landmines-test-')); t.after(() => rmSync(d, { recursive: true, force: true })); return d; };
function packageFixture(directory) {
  for (const [name, version] of [['@interfere/landmines', '0.0.0'], ['oxlint', '1.81.0']]) {
    const p = join(directory, 'node_modules', name); mkdirSync(p, { recursive: true });
    writeFileSync(join(p, 'package.json'), JSON.stringify({ version, exports: { './testing': './dist/testing.mjs' } }));
    mkdirSync(join(p, 'dist')); writeFileSync(join(p, 'dist/testing.mjs'), 'export default {};');
    if (name === 'oxlint') { mkdirSync(join(p, 'bin')); writeFileSync(join(p, 'bin/oxlint'), '// process fixture'); }
  }
}

test('selected policy preserves controlled doubles, comments and type contracts', () => {
  const config = selectedConfig('plugin');
  assert.equal(Object.keys(config.rules).length, 4);
  for (const key of ['no-test-doubles', 'no-comments', 'no-explicit-return-types']) assert.equal(config.rules[`landmines-testing/${key}`], undefined);
  const allowed = selectedConfig('plugin', { 'no-fixed-sleep': { 'test/legacy.test.ts': 1 } });
  assert.deepEqual(allowed.rules['landmines-testing/no-fixed-sleep'], ['error', { allow: { 'test/legacy.test.ts': 1 } }]);
  for (const input of [[], { 'no-comments': {} }, { 'no-fixed-sleep': { '../outside.ts': 1 } }, { 'strict-msw': { 'tests/*.ts': 1 } }, { 'no-flake-masking': { 'a.ts': 0 } }, { 'strict-msw': { 'a.ts': 1.5 } }]) assert.throws(() => selectedConfig('plugin', input));
});

test('invalid arguments and missing installations cannot start lint or install implicitly', t => {
  for (const args of [[], ['install', '--force'], ['scan'], ['scan', '--fix', 'a.ts'], ['scan', '--allow']]) assert.throws(() => parseArgs(args));
  assert.deepEqual(parseArgs(['scan', '--json', '--allow', 'allow.json', '--', '-named.ts']), { action: 'scan', files: ['-named.ts'], json: true, allowFile: 'allow.json' });
  const directory = temporary(t);
  assert.throws(() => scanLandmines(['a.ts'], { directory, run() { assert.fail('must not start'); } }), /unavailable/);
  assert.notEqual(toolDirectory(directory), directory);
});

test('pinned installer owns only its tool directory and ignores lifecycle scripts', t => {
  const root = temporary(t), directory = join(root, 'tool'); let calls = 0;
  installLandmines((program, args, options) => {
    calls++; assert.ok(args.includes('ci')); assert.ok(args.includes('--ignore-scripts')); assert.equal(options.cwd, directory); assert.equal(options.shell, undefined);
    const lock = JSON.parse(readFileSync(join(directory, 'package-lock.json')));
    assert.equal(lock.packages['node_modules/@interfere/landmines'].version, '0.0.0');
    packageFixture(directory); return { status: 0 };
  }, directory);
  installLandmines(() => assert.fail('already installed'), directory); assert.equal(calls, 1);
  const unrelated = join(root, 'unrelated'); mkdirSync(unrelated); writeFileSync(join(unrelated, 'keep'), 'retained');
  assert.throws(() => installLandmines(() => assert.fail('unowned path'), unrelated), /unowned/);
  assert.equal(readFileSync(join(unrelated, 'keep'), 'utf8'), 'retained');
  assert.throws(() => installLandmines(() => ({ status: 9 }), join(root, 'failure')), /failed/);
});

test('scanner uses a private selected config and forwards native failure without fixes', t => {
  const directory = temporary(t); writeFileSync(join(directory, '.simple-toolchain'), 'simple-landmines-v1\n'); packageFixture(directory);
  let configFile;
  const result = scanLandmines(['a file.test.ts'], { directory, cwd: directory, json: true, run(program, args, options) {
    configFile = args[args.indexOf('--config') + 1];
    const config = JSON.parse(readFileSync(configFile)); assert.equal(Object.keys(config.rules).length, RULES.length);
    assert.ok(args.includes('--disable-nested-config')); assert.equal(args.at(-2), '--'); assert.equal(args.at(-1), join(directory, 'a file.test.ts'));
    assert.ok(!args.includes('--fix')); assert.equal(options.shell, undefined); return { status: 1, stdout: 'raw diagnostics', stderr: '' };
  } });
  assert.equal(result.status, 1); assert.equal(result.stdout, 'raw diagnostics'); assert.ok(!existsSync(configFile));
});

test('ordinary install stays offline; optional tool follows all-link preflight', t => {
  const root = temporary(t), plain = join(root, 'plain');
  install(plain, { installLandminesTool() { assert.fail('ordinary install must remain offline'); } });
  const opted = join(root, 'opted'); let called = false;
  install(opted, { withLandmines: true, installLandminesTool() { called = true; assert.ok(skillLinks(opted).every(p => !existsSync(p))); } });
  assert.ok(called);
  const blocked = join(root, 'blocked'); mkdirSync(skillLinks(blocked).at(-1), { recursive: true });
  assert.throws(() => install(blocked, { withLandmines: true, installLandminesTool() { assert.fail('preflight must happen first'); } }), /non-symlink/);
  const failure = join(root, 'failure'); assert.throws(() => install(failure, { withLandmines: true, installLandminesTool() { throw Error('unavailable'); } }), /unavailable/);
  assert.ok(skillLinks(failure).every(p => !existsSync(p)));
});
