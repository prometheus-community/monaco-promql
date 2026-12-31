import * as monaco from 'monaco-editor';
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
	value: `100 * (1 - avg by(instance)(irate(node_cpu{mode='idle'}[5m])))

rate(demo_api_request_duration_seconds_count{status="500",job="demo"}[5m]) * 50
      > on(job, instance, method, path)
    rate(demo_api_request_duration_seconds_count{status="200",job="demo"}[5m])

histogram_quantile(0.9, rate(demo_api_request_duration_seconds_bucket{job="demo"}[5m])) > 0.05
      and
    rate(demo_api_request_duration_seconds_count{job="demo"}[5m]) > 1

rate(api_http_requests_total{status=500}[5m] offset 1h)
`,
	language: languageId,
	theme: 'vs-dark',
	automaticLayout: true,
	minimap: { enabled: false },
});
