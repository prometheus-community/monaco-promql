import * as monaco from 'monaco-editor/editor/editor.api.js';
import EditorWorker from 'monaco-editor/editor/editor.worker.js?worker';
import { promLanguageDefinition } from 'monaco-promql';
import './style.css';

globalThis.MonacoEnvironment = {
	getWorker() {
		return new EditorWorker();
	},
};

const languageId = promLanguageDefinition.id;
monaco.languages.register(promLanguageDefinition);

const {
	language,
	languageConfiguration,
	completionItemProvider,
} = await promLanguageDefinition.loader();

monaco.languages.setMonarchTokensProvider(languageId, language);
monaco.languages.setLanguageConfiguration(languageId, languageConfiguration);
monaco.languages.registerCompletionItemProvider(languageId, completionItemProvider);

monaco.editor.create(document.querySelector('#editor'), {
	value: 'sum(rate(http_requests_total{status="500"}[5m]))',
	language: languageId,
	theme: 'vs-dark',
	automaticLayout: true,
	minimap: { enabled: false },
});
