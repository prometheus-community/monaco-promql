import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
	base: command === 'build' ? '/monaco-promql/' : '/',
	resolve: {
		dedupe: ['monaco-editor'],
	},
}));
