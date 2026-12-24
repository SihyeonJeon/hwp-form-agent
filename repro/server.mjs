// A stand-in for a local model server: an OpenAI-compatible endpoint with two fixed answers.
// First request: call the tool fill_cell. Second request: say "done". DELAY (ms) holds back the second answer.
import { createServer } from 'node:http';
createServer((req, res) => {
  let body = ''; req.on('data', d => (body += d)).on('end', async () => {
    const { messages, model } = JSON.parse(body), second = messages.some(m => m.role === 'tool');
    if (second) await new Promise(r => setTimeout(r, +(process.env.DELAY ?? 0)));
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    const send = (delta, finish_reason = null, usage) => res.write(`data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', created: 1, model, choices: [{ index: 0, delta, finish_reason }], ...(usage ? { usage } : {}) })}\n\n`);
    if (second) { send({ role: 'assistant', content: 'done' }); send({}, 'stop', { prompt_tokens: 28000, completion_tokens: 100, total_tokens: 28100, prompt_tokens_details: { cached_tokens: 27000 } }); }
    else { send({ role: 'assistant', tool_calls: [{ index: 0, id: 'call_1', type: 'function', function: { name: 'fill_cell', arguments: '{"row":99}' } }] }); send({}, 'tool_calls', { prompt_tokens: 27000, completion_tokens: 20, total_tokens: 27020, prompt_tokens_details: { cached_tokens: 0 } }); }
    res.end('data: [DONE]\n\n');
  });
}).listen(8099, '127.0.0.1', () => console.log('listening on 8099'));
