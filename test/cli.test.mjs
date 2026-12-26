import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../pivot.mjs', import.meta.url));

test('CLI accepts only numeric project version 1 and leaves input intact', t => {
  const dir = mkdtempSync(join(tmpdir(), 'pivot-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const path = join(dir, 'project.json');
  const example = JSON.parse(readFileSync(new URL('../example.json', import.meta.url), 'utf8'));

  for (const version of [1, 2, undefined, 0, 1.5, '1', true, null, [1]]) {
    const input = JSON.stringify({ ...example, version });
    writeFileSync(path, input);
    const { status, stdout, stderr } = spawnSync(process.execPath, [cli, path], { encoding: 'utf8' });
    assert.equal(readFileSync(path, 'utf8'), input);
    if (version === 1) {
      assert.equal(status, 0);
      assert.equal(stderr, '');
      assert.match(stdout, /"result": "unknown"/);
    } else {
      assert.equal(status, 1, input);
      assert.equal(stdout, '');
      assert.match(stderr, /Unsupported project version/);
    }
  }
});

test('CLI ignores exactly one leading UTF-8 BOM', t => {
  const dir = mkdtempSync(join(tmpdir(), 'pivot-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const path = join(dir, 'project.json');
  const example = readFileSync(new URL('../example.json', import.meta.url), 'utf8');
  const run = input => {
    writeFileSync(path, input);
    return spawnSync(process.execPath, [cli, path], { encoding: 'utf8' });
  };

  const { status, stdout, stderr } = run('\uFEFF' + example);
  assert.equal(status, 0, stderr);
  assert.equal(stdout, run(example).stdout);
  for (const input of ['\uFEFF\uFEFF' + example, ' \uFEFF' + example, example.replace('{', '{\uFEFF')]) {
    const result = run(input);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /JSON/);
  }
});
