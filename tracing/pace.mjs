// A pi extension for hosted endpoints with request limits. It waits before a request when RATE_PER_MINUTE or
// RATE_PER_DAY is used up, and records each request and each response status in runs/requests.jsonl.
// It is loaded after @sentry/pi and before the request leaves, so the model call span includes the wait;
// form.pace.waited_ms on the run says how much of it there was.
import { getGlobalScope } from '@sentry/core';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { ROOT } from '../bench/files.mjs';

const LOG = `${ROOT}runs/requests.jsonl`, perMinute = +(process.env.RATE_PER_MINUTE ?? 0), perDay = +(process.env.RATE_PER_DAY ?? 0);
const run = JSON.parse(process.env.FORM_TRACE_RUN ?? '{}').id, log = e => appendFileSync(LOG, JSON.stringify({ at: Date.now(), run, model: process.env.MODEL_ID, ...e }) + '\n');
const sent = () => (existsSync(LOG) ? readFileSync(LOG, 'utf8').split('\n').filter(Boolean).map(JSON.parse).filter(e => e.type === 'request' && e.model === process.env.MODEL_ID).map(e => e.at) : []);

export default function pace(pi) {
  let waited = 0;
  pi.on('before_provider_request', async () => {
    const t0 = Date.now(), day = sent().filter(t => t > Date.now() - 864e5).length;
    if (perDay && day >= perDay) { log({ type: 'day_limit', day }); throw new Error(`RATE_PER_DAY reached: ${day} requests in 24 hours`); }
    for (;;) { const recent = perMinute ? sent().filter(t => t > Date.now() - 6e4) : []; if (!perMinute || recent.length < perMinute) break; await new Promise(r => setTimeout(r, Math.max(250, recent[recent.length - perMinute] + 60100 - Date.now()))); }
    waited += Date.now() - t0; log({ type: 'request', waited: Date.now() - t0 }); getGlobalScope().setAttributes({ 'form.pace.waited_ms': waited });
  });
  pi.on('after_provider_response', e => { log({ type: 'response', status: e.status, retry_after: e.headers?.['retry-after'] }); });
}
