import assert from 'node:assert/strict';
import test from 'node:test';
import { promLanguageDefinition } from '../dist/index.mjs';

test('exports the PromQL language definition', () => {
	assert.equal(promLanguageDefinition.id, 'promql');
	assert.ok(promLanguageDefinition.extensions.includes('.promql'));
	assert.ok(promLanguageDefinition.aliases.includes('PromQL'));
	assert.equal(typeof promLanguageDefinition.loader, 'function');
});
