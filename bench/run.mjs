// node bench/run.mjs --version v0 --model gemma-4-E4B-it --form moleg-law --repeat 1 --batch NAME
// For a hosted model set MODEL_URL, MODEL_KEY and, if the endpoint's name differs, MODEL_ID. RATE_PER_MINUTE and
// RATE_PER_DAY hold requests back; every request and every 429 is written to runs/requests.jsonl.
// MODEL_PROVIDER=anthropic uses pi's own Anthropic provider and ANTHROPIC_API_KEY instead.
// One agent run on one form. Writes runs/BATCH/RUN_ID/ with the event log, the filled form, its pages and run.json.
import { spawnSync, execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { createHash } from 'node:crypto';
import { ROOT, RHWP, formPath, json, originalTables } from './files.mjs';
import { scoreRun } from './score.mjs';

const requestsToday = () => (existsSync(`${ROOT}runs/requests.jsonl`) ? readFileSync(`${ROOT}runs/requests.jsonl`, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(e => e.type === 'request' && e.model === process.env.MODEL_ID && e.at > Date.now() - 864e5).length : 0);

export function runOne({ version, model, form, repeat, batch }) {
  const v = json(`${ROOT}agent/versions/${version}.json`), m = json(`${ROOT}agent/models.json`)[model] ?? { short: model.split('/').pop().replace(/[^a-z0-9.]+/gi, '-').toLowerCase(), contextWindow: 131072, maxTokens: 8192 }, f = json(`${ROOT}forms/forms.json`)[form];
  const ext = f.file.split('.').pop(), id = `${batch}-${version}-${m.short}-${form}-r${repeat}`, dir = `${ROOT}runs/${batch}/${id}`;
  if (existsSync(`${dir}/score.json`)) return;
  if (+(process.env.RATE_PER_DAY ?? 0) && requestsToday() >= +process.env.RATE_PER_DAY) throw new Error(`RATE_PER_DAY reached: ${requestsToday()} requests in 24 hours`);
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  cpSync(formPath(form), `${dir}/form.${ext}`); cpSync(`${ROOT}briefs/${form}.md`, `${dir}/brief.md`); originalTables(form);
  const provider = process.env.MODEL_PROVIDER ?? 'llamacpp', paced = Boolean(process.env.RATE_PER_MINUTE || process.env.RATE_PER_DAY || process.env.MODEL_KEY);
  const cfg = `/tmp/pi-${id}`; mkdirSync(cfg, { recursive: true });
  if (provider !== 'anthropic') writeFileSync(`${cfg}/models.json`, JSON.stringify({ providers: { [provider]: { baseUrl: process.env.MODEL_URL ?? 'http://127.0.0.1:8080/v1', api: 'openai-completions', apiKey: process.env.MODEL_KEY ? '$MODEL_KEY' : 'none', models: [{ id: process.env.MODEL_ID ?? model, contextWindow: m.contextWindow, maxTokens: m.maxTokens }] } } }));
  writeFileSync(`${cfg}/mcp.json`, JSON.stringify({ autoEnableCodemode: false, mcpServers: { rhwp: { command: RHWP, args: ['mcp-serve'], exposure: 'hidden', toolExposure: Object.fromEntries(v.tools.map(t => [t, 'direct'])) } } }));
  if (v.settings) writeFileSync(`${cfg}/settings.json`, JSON.stringify(v.settings));
  const fixes = v.fixes ?? [];
  const task = v.task.replaceAll('{ext}', ext), sha = p => createHash('sha256').update(readFileSync(p)).digest('hex');
  const run = { id, dir, batch, version, fixes, model, form, split: f.split, repeat, ext, serving: process.env.SERVING ?? 'llama.cpp-cpu', model_settings: m.serve ?? null, key_sha256: sha(`${ROOT}keys/${form}.key.json`), brief_sha256: sha(`${ROOT}briefs/${form}.md`), commit: process.env.COMMIT || null, started: new Date().toISOString() };
  const env = { ...process.env, PI_CODING_AGENT_DIR: cfg, FORM_TRACE_RUN: JSON.stringify(run), FORM_FIXES: fixes.join(','), ...(v.output ? { FORM_OUTPUT: v.output.replaceAll('{ext}', ext) } : {}), SENTRY_PI_DSN: process.env.SENTRY_DSN ?? '', SENTRY_PI_ENVIRONMENT: process.env.SENTRY_ENVIRONMENT ?? 'local', SENTRY_PI_ORG: process.env.SENTRY_ORG ?? '' };
  delete env.SENTRY_DSN; if (!env.SENTRY_PI_DSN) delete env.SENTRY_PI_DSN;
  const limit = +(process.env.TIME_LIMIT ?? v.timeLimitSeconds), args = ['--foreground', `${limit}`, 'pi', '--mode', 'json', '--no-builtin-tools', ...v.extensions.flatMap(x => ['-e', `${ROOT}${x}`]), '-e', `${ROOT}tracing/form-trace.mjs`, '-e', `${ROOT}tracing/node_modules/@sentry/pi/dist/index.mjs`, ...(paced ? ['-e', `${ROOT}tracing/pace.mjs`] : []), '--session-id', id, '--session-dir', `${dir}/session`, '--model', `${provider}/${process.env.MODEL_ID ?? model}`, ...v.piArgs, '--approve', '@brief.md', task];
  const t0 = Date.now(), r = spawnSync('timeout', args, { cwd: dir, env, stdio: ['ignore', openSync(`${dir}/events.jsonl`, 'w'), openSync(`${dir}/stderr.txt`, 'w')] });
  const { dir: _, ...meta } = run;
  writeFileSync(`${dir}/run.json`, JSON.stringify({ ...meta, task, conversation: id, seconds: (Date.now() - t0) / 1000, exit: r.status, time_limit: limit }, null, 1) + '\n');
  const score = scoreRun(dir); writeFileSync(`${dir}/score.json`, JSON.stringify(score, null, 1) + '\n');
  const filled = readdirSync(dir).find(x => x.startsWith('filled.hwp'));
  if (filled) try { execFileSync(RHWP, ['export-png', `${dir}/${filled}`, '-o', `${dir}/pages`], { stdio: 'ignore' }); } catch {}
  rmSync(cfg, { recursive: true, force: true }); rmSync(`${dir}/session`, { recursive: true, force: true });
  console.log(new Date().toISOString().slice(11, 19), id, score.saved ? `${score.right}/${score.required}` : 'no file', `calls ${score.tool_calls} refused ${score.refused} repeat ${score.longest_repeat}`, `${Math.round((Date.now() - t0) / 1000)}s`);
}

if (process.argv[1]?.endsWith('run.mjs')) {
  const o = Object.fromEntries(['version', 'model', 'form', 'repeat', 'batch'].map(k => [k, { type: 'string' }]));
  const { values } = parseArgs({ options: o }); runOne({ version: 'v0', repeat: '1', ...values, repeat: +(values.repeat ?? 1), batch: values.batch ?? `local${Date.now().toString(36)}` });
}
