// One rhwp process over MCP, for code that has to ask rhwp something itself. call() gives undefined when rhwp does not answer.
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
export function rhwpProcess(bin, cwd, name) {
  const p = spawn(bin, ['mcp-serve'], { cwd, env: { PATH: process.env.PATH }, stdio: ['pipe', 'pipe', 'ignore'] }), waiting = new Map(); let n = 0;
  p.on('error', () => {}); p.stdin.on('error', () => {});
  createInterface({ input: p.stdout }).on('line', l => { try { const m = JSON.parse(l); waiting.get(m.id)?.(m.result); waiting.delete(m.id); } catch {} });
  const rpc = (method, params) => new Promise(done => { const id = ++n, t = setTimeout(() => done(undefined), 5000); waiting.set(id, r => { clearTimeout(t); done(r); }); p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
  const ready = rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name, version: '1' } }).then(() => p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n'));
  return { call: async (tool, args) => { await ready; const r = await rpc('tools/call', { name: tool, arguments: args }); return r && { error: Boolean(r.isError), text: r.content?.[0]?.text ?? '' }; }, stop: () => p.kill() };
}
