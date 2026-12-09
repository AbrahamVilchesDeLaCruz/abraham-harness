import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import '../skills/client-visual-audit/scripts/regression.test.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('client instructions route visual and accessibility reviews independently', () => {
  const template = read('skills/project-bootstrap/assets/AGENTS.client.template.md');
  const role = read('agents/ui.md');
  assert.match(template, /Audit a rendered screen[^\n]*\| `client-visual-audit` \|/);
  assert.match(template, /review keyboard[^\n]*\| `client-accessibility` \|/);
  assert.match(role, /^access: read-only$/m);
  assert.match(role, /^skills: [^\n]*client-visual-audit/m);
});
