const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/promql-6a3144c7-DKO2ce39.js","assets/editor.api-CcS1vQz6.js","assets/editor-Du0LJb0O.css","assets/vs-DqIF7TTn.js","assets/toggleHighContrast-BYq-ZgDZ.js","assets/toggleHighContrast-CFAqWYS9.css","assets/register-BPUPE77d.js"])))=>i.map(i=>d[i]);
import{o as e,s}from"./editor.api-CcS1vQz6.js";import"./vs-DqIF7TTn.js";import{n}from"./register-BPUPE77d.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))s(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&s(e)}).observe(document,{childList:!0,subtree:!0});function s(e){var s;if(e.ep)return;e.ep=!0;let n=(s={},e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),s.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,s);fetch(e.href,n).catch(()=>{})}})();function r(e){return new Worker(`/monaco-promql/assets/editor.worker-BYopYMA1.js`,{name:e?.name})}var i={id:`promql`,extensions:[`.promql`],aliases:[`Prometheus`,`prometheus`,`prom`,`Prom`,`promql`,`Promql`,`promQL`,`PromQL`],mimetypes:[],loader:()=>n(()=>import(`./promql-6a3144c7-DKO2ce39.js`),__vite__mapDeps([0,1,2,3,4,5,6]))};globalThis.MonacoEnvironment={getWorker(){return new r}};var a=i.id;s.register(i);var{language:o,languageConfiguration:t,completionItemProvider:c}=await i.loader();s.setMonarchTokensProvider(a,o),s.setLanguageConfiguration(a,t),s.registerCompletionItemProvider(a,c),e.create(document.querySelector(`#editor`),{value:`100 * (1 - avg by(instance)(irate(node_cpu{mode='idle'}[5m])))

rate(demo_api_request_duration_seconds_count{status="500",job="demo"}[5m]) * 50
      > on(job, instance, method, path)
    rate(demo_api_request_duration_seconds_count{status="200",job="demo"}[5m])

histogram_quantile(0.9, rate(demo_api_request_duration_seconds_bucket{job="demo"}[5m])) > 0.05
      and
    rate(demo_api_request_duration_seconds_count{job="demo"}[5m]) > 1

rate(api_http_requests_total{status=500}[5m] offset 1h)
`,language:a,theme:`vs-dark`,automaticLayout:!0,minimap:{enabled:!1}});