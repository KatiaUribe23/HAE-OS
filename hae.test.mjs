import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const run = (...args) => spawnSync(process.execPath,
  [fileURLToPath(new URL('./hae.mjs', import.meta.url)), ...args], {encoding: 'utf8'});

test('combines profiles once in requested order', () => {
  const result = run('init', 'iot', 'ai-ml', 'iot', 'web');
  assert.equal(result.status, 0);
  assert.deepEqual(result.stdout.match(/^##? [^·\n]+/gm).map(s => s.trim()),
    ['# Plan de demo', '## Dispositivos', '## IA', '## Web']);
});
test('isolates a single profile', () => {
  const result = run('init', 'web');
  assert.match(result.stdout, /## Web/);
  assert.doesNotMatch(result.stdout, /## IA|## Dispositivos/);
});
test('rejects invalid input before printing a plan', () => {
  for (const args of [['init'], ['init','iot','../README'], ['publish','web']]) {
    const result = run(...args);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /Uso/);
  }
});
