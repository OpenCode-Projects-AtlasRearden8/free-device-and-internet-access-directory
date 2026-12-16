import { test, assert } from 'node:test';
import assertStrict from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('all local Markdown links resolve to existing files', () => {
  const result = execFileSync('node', ['scripts/verify-links.js'], {
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024,
  });
  assertStrict.ok(result.includes('LINK VERIFICATION PASSED'), 'link verification should pass');
});