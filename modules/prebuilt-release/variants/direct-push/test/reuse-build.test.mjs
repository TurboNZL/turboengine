import test from 'node:test';
import assert from 'node:assert/strict';
import { findReusableRun } from '../scripts/ci/reuse-build.mjs';

const base = { sha: 'abcdef1234', version: '2026.11.3', repo: 'o/r', currentRun: '99' };
const sh = (runs) => () => JSON.stringify(runs);

test('reuses an earlier build of the same commit with the right version', () => {
  const r = findReusableRun({ ...base, sh: sh([{ databaseId: 99 }, { databaseId: 41 }]), readMeta: () => ({ version: '2026.11.3' }) });
  assert.equal(r.run, '41');
});
test('never reuses the current run itself', () => {
  assert.equal(findReusableRun({ ...base, sh: sh([{ databaseId: 99 }]), readMeta: () => ({ version: '2026.11.3' }) }).run, null);
});
test('builds again when the next version moved on', () => {
  assert.equal(findReusableRun({ ...base, sh: sh([{ databaseId: 41 }]), readMeta: () => ({ version: '2026.11.2' }) }).run, null);
});
test('builds again when the lookup fails', () => {
  assert.equal(findReusableRun({ ...base, sh: () => { throw new Error('boom'); }, readMeta: () => null }).run, null);
});
