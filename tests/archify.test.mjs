import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const runtime = new URL('../skills/archify/', import.meta.url);
const upstreamTests = new URL('./archify-upstream/', import.meta.url);

test('Archify ships only skill files and passes browser, preview and migration regressions', () => {
  assert.equal(existsSync(new URL('test/', runtime)), false);
  const stage = mkdtempSync(join(tmpdir(), 'harness-archify-test-'));
  try {
    cpSync(runtime, stage, { recursive: true });
    cpSync(upstreamTests, join(stage, 'test'), { recursive: true });
    const result = spawnSync(process.execPath, [
      '--test',
      'test/visual-check.test.mjs',
      'test/preview.test.mjs',
      'test/workflow-migration.test.mjs',
    ], { cwd: stage, encoding: 'utf8' });
    assert.equal(result.status, 0, `${result.error ?? ''}\n${result.stdout}\n${result.stderr}`);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
});
