// node bench/run.mjs --version v0 --model gemma-4-E4B-it --form moleg-law --repeat 1 --batch NAME
// One agent run on one form. Writes runs/BATCH/RUN_ID/ with the event log, the filled form, its pages and run.json.
import { spawnSync, execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { createHash } from 'node:crypto';
import { ROOT, RHWP, formPath, json, originalTables } from './files.mjs';
import { scoreRun } from './score.mjs';

export function runOne({ version, model, form, repeat, batch }) {
  const v = json(`${ROOT}agent/versions/${version}.json`), m = json(`${ROOT}agent/models.json`)[model], f = json(`${ROOT}forms/forms.json`)[form];
  const ext = f.file.split('.').pop(), id = `${batch}-${version}-${m.short}-${form}-r${repeat}`, dir = `${ROOT}runs/${batch}/${id}`;
  if (existsSync(`${dir}/score.json`)) return;
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  cpSync(formPath(form), `${dir}/form.${ext}`); cpSync(`${ROOT}briefs/${form}.md`, `${dir}/brief.md`); originalTables(form);
  const cfg = `/tmp/pi-${id}`; mkdirSync(cfg, { recursive: true });
  writeFileSync(`${cfg}/models.json`, JSON.stringify({ providers: { llamacpp: { baseUrl: process.env.MODEL_URL ?? 'http://127.0.0.1:8080/v1', api: 'openai-completions', apiKey: 'none', models: [{ id: model, contextWindow: m.contextWindow, maxTokens: m.maxTokens }] } } }));
  writeFileSync(`${cfg}/mcp.json`, JSON.stringify({ autoEnableCodemode: false, mcpServers: { rhwp: { command: RHWP, args: ['mcp-serve'], exposure: 'hidden', toolExposure: Object.fromEntries(v.tools.map(t => [t, 'direct'])) } } }));
  const task = v.task.replaceAll('{ext}', ext), sha = p => createHash('sha256').update(readFileSync(p)).digest('hex');
  const run = { id, dir, batch, version, model, form, split: f.split, repeat, ext, serving: process.env.SERVING ?? 'llama.cpp-cpu', key_sha256: sha(`${ROOT}keys/${form}.key.json`), brief_sha256: sha(`${ROOT}briefs/${form}.md`), commit: process.env.COMMIT || null, started: new Date().toISOString() };
  const env = { ...process.env, PI_CODING_AGENT_DIR: cfg, FORM_TRACE_RUN: JSON.stringify(run), SENTRY_PI_DSN: process.env.SENTRY_DSN ?? '', SENTRY_PI_ENVIRONMENT: process.env.SENTRY_ENVIRONMENT ?? 'local', SENTRY_PI_ORG: process.env.SENTRY_ORG ?? '' };
  delete env.SENTRY_DSN; if (!env.SENTRY_PI_DSN) delete env.SENTRY_PI_DSN;
  const args = [`${v.timeLimitSeconds}`, 'pi', '--mode', 'json', '--no-builtin-tools', '-e', `${ROOT}tracing/form-trace.mjs`, '-e', `${ROOT}tracing/node_modules/@sentry/pi/dist/index.mjs`, ...v.extensions.flatMap(x => ['-e', `${ROOT}${x}`]), '--session-id', id, '--session-dir', `${dir}/session`, '--model', `llamacpp/${model}`, ...v.piArgs, '--approve', '@brief.md', task];
  const t0 = Date.now(), r = spawnSync('timeout', args, { cwd: dir, env, stdio: ['ignore', openSync(`${dir}/events.jsonl`, 'w'), openSync(`${dir}/stderr.txt`, 'w')] });
  const { dir: _, ...meta } = run;
  writeFileSync(`${dir}/run.json`, JSON.stringify({ ...meta, task, conversation: id, seconds: (Date.now() - t0) / 1000, exit: r.status, time_limit: v.timeLimitSeconds }, null, 1) + '\n');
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
