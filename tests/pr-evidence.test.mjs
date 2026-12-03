import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const checker = fileURLToPath(new URL('../skills/pr-evidence/scripts/check-rendered.mjs', import.meta.url));

function check(t, body, body_html, counts) {
  const temp = mkdtempSync(join(tmpdir(), 'harness-pr-evidence-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const payload = join(temp, 'pr.json');
  writeFileSync(payload, JSON.stringify({ body, body_html }));
  return spawnSync(process.execPath, [checker, payload, ...counts.map(String)], { encoding: 'utf8' });
}

test('published PR markup includes both comparison shots, a controlled video, and both diagrams', t => {
  const result = check(t, '# Evidence', [
    '<img src="https://assets.example/before.jpg">',
    '<img src="https://assets.example/after.jpg">',
    '<video src="https://assets.example/demo.mp4" controls="controls"></video>',
    '<pre lang="mermaid">before</pre>',
    '<pre lang="mermaid">after</pre>',
  ].join('\n'), [2, 1, 2]);
  assert.equal(result.status, 0, result.stderr);
});

test('source links and local or duplicate assets do not satisfy the planned evidence', t => {
  const result = check(t, '![Local capture](./after.jpg)', [
    '<a href="https://github.com/org/myapp/blob/main/index.html">Prototype</a>',
    '<img src="https://assets.example/before.jpg">',
    '<img src="https://assets.example/before.jpg">',
    '<a href="https://assets.example/demo.mp4">Video</a>',
    '<pre lang="mermaid">before</pre>',
  ].join('\n'), [2, 1, 2]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /local or non-HTTPS/);
  assert.match(result.stderr, /2 images, found 1/);
  assert.match(result.stderr, /1 video players, found 0/);
  assert.match(result.stderr, /2 Mermaid blocks, found 1/);
});
