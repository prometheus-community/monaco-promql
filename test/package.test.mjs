import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { promLanguageDefinition } from 'monaco-promql';

const require = createRequire(import.meta.url);

test('exports the PromQL language definition', () => {
	assert.equal(promLanguageDefinition.id, 'promql');
	assert.ok(promLanguageDefinition.extensions.includes('.promql'));
	assert.ok(promLanguageDefinition.aliases.includes('PromQL'));
	assert.equal(typeof promLanguageDefinition.loader, 'function');
});

test('exposes the language definition to CommonJS consumers', () => {
	assert.equal(require('monaco-promql').promLanguageDefinition.id, 'promql');
});
