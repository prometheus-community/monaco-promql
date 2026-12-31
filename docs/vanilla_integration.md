# Vanilla JavaScript integration

Install Monaco Editor and this library:

```sh
npm install monaco-editor monaco-promql
```

The package supports Monaco Editor `0.34.1` through `0.58.x`. In Grafana, use
the Monaco instance provided by Grafana for language registration and editor
creation; the package uses that same `monaco-editor` peer dependency.

Register the language, load its Monarch tokenizer and completion provider, and
create the editor:

```js
import * as monaco from 'monaco-editor';
import { promLanguageDefinition } from 'monaco-promql';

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
	value: 'sum(rate(http_requests_total[5m]))',
	language: languageId,
	automaticLayout: true,
});
```

The [Vite example](../examples/vanilla-promql) includes the web worker setup
needed for a production browser bundle.
