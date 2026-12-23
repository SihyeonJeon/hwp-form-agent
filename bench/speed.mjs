// node bench/speed.mjs EXPORT.json... : prompt and output tokens a second of the local model server, from Sentry's model spans.
// Least squares over the calls of each group: seconds = uncached input tokens / prompt rate + output tokens / output rate.
import { json } from './files.mjs';
const groups = {};
for (const f of process.argv.slice(2)) for (const c of json(f).spans.chat) {
  const run = c['form.run'], round = +run.at(-1), key = run.startsWith('b3') ? `Qwen4, 16 vCPU, rounds ${round < 4 ? '1 to 3' : '4 and 5'}` : run.includes('q4') ? 'Qwen4, 8 vCPU' : run.includes('e4b') ? 'Gemma 4 E4B, 8 vCPU' : null;
  if (key && c['gen_ai.usage.output_tokens'] != null && c['span.status'] === 'ok') (groups[key] ??= []).push([c['gen_ai.usage.input_tokens'] - (c['gen_ai.usage.cache_read.input_tokens'] ?? 0), c['gen_ai.usage.output_tokens'], c['span.duration'] / 1000]);
}
for (const [k, l] of Object.entries(groups)) {
  const s = f => l.reduce((n, x) => n + f(x), 0), aa = s(x => x[0] ** 2), ab = s(x => x[0] * x[1]), bb = s(x => x[1] ** 2), at = s(x => x[0] * x[2]), bt = s(x => x[1] * x[2]), det = aa * bb - ab * ab;
  const rest = s(x => (x[2] - (x[0] * (at * bb - bt * ab) + x[1] * (aa * bt - ab * at)) / det) ** 2), mean = s(x => x[2]) / l.length;
  console.log(`${k}: prompt ${(det / (at * bb - bt * ab)).toFixed(1)} tokens/s, output ${(det / (aa * bt - ab * at)).toFixed(1)} tokens/s, ${l.length} calls, R² ${(1 - rest / s(x => (x[2] - mean) ** 2)).toFixed(3)}`);
}
