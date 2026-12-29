import assert from 'node:assert/strict';
import test from 'node:test';
import { releaseLabel, renderPage } from './label.mjs';

test('build contains the synthetic release label', () => {
  assert.ok(renderPage().includes(`<p>${releaseLabel}</p>`));
});

test('render rejects a label with invalid characters', () => {
  assert.throws(() => renderPage('sandbox-<tag>'), TypeError);
});
