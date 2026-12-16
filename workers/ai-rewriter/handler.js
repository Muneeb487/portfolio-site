/* ---- Worker: POST { text, style, tone, strength, english } -> { output, model } ---- */
const MAX_WORDS = 800;
const countWords = s => (String(s).match(/[A-Za-z0-9'’-]+/g) || []).length;

function cors(req, env) {
  const origin = req.headers.get('origin') || '';
  const list = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const ok = list.includes('*') || list.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return { 'access-control-allow-origin': ok ? origin : (list[0] || 'null'), 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'origin' };
}
const json = (obj, status, h) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', ...h } });

function pickText(r) {
  if (!r) return '';
  if (typeof r === 'string') return r;
  if (typeof r.response === 'string') return r.response;
  const c = r.choices && r.choices[0];
  return (c && ((c.message && c.message.content) || c.text)) || '';
}

async function generate(env, model, messages, temperature, maxTokens) {
  const base = { messages, temperature, max_tokens: maxTokens, max_completion_tokens: maxTokens };
  try { return pickText(await env.AI.run(model, { ...base, chat_template_kwargs: { enable_thinking: false } })); }
  catch (e) { return pickText(await env.AI.run(model, base)); }
}

/* Free providers that speak the OpenAI chat format. Each needs one secret in the worker settings.
   Models and limits change: edit the model names (or set the *_MODEL variables) when a provider retires one. */
const PROVIDERS = {
  groq:       { url: 'https://api.groq.com/openai/v1/chat/completions', key: 'GROQ_API_KEY', model: 'llama-3.3-70b-versatile' },
  cerebras:   { url: 'https://api.cerebras.ai/v1/chat/completions', key: 'CEREBRAS_API_KEY', model: 'llama-3.3-70b' },
  mistral:    { url: 'https://api.mistral.ai/v1/chat/completions', key: 'MISTRAL_API_KEY', model: 'mistral-small-latest' },
  openrouter: { url: 'https://openrouter.ai/api/v1/chat/completions', key: 'OPENROUTER_API_KEY', model: 'meta-llama/llama-3.3-70b-instruct:free' },
  github:     { url: 'https://models.inference.ai.azure.com/chat/completions', key: 'GITHUB_TOKEN', model: 'gpt-4o-mini' },
  cloudflare: { workersAi: true }
};
async function viaProvider(env, name, messages, temperature, maxTokens) {
  const p = PROVIDERS[name];
  if (!p) throw new Error('unknown provider ' + name);
  if (p.workersAi) {
    if (!env.AI) throw new Error('not configured');
    const models = [env.MODEL || '@cf/google/gemma-4-26b-a4b-it', env.FALLBACK_MODEL].filter(Boolean);
    let last = '';
    for (const m of models) { try { const out = await generate(env, m, messages, temperature, maxTokens); if (out) return { out, model: 'cloudflare:' + m }; last = 'empty'; } catch (e) { last = String(e && e.message || e); } }
    throw new Error(last);
  }
  const key = env[p.key];
  if (!key) throw new Error('not configured');
  const model = env[name.toUpperCase() + '_MODEL'] || p.model;
  const r = await fetch(p.url, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key }, body: JSON.stringify({ model, messages, temperature, max_tokens: maxTokens }) });
  if (!r.ok) throw new Error(name + ' ' + r.status);
  const out = pickText(await r.json());
  if (!out) throw new Error('empty answer');
  return { out, model: name + ':' + model };
}
const DEFAULT_ORDER = 'groq,cerebras,mistral,openrouter,github,cloudflare';

export default {
  async fetch(req, env) {
    const h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (req.method !== 'POST') return json({ error: 'Use POST' }, 405, h);
    const origin = req.headers.get('origin') || '';
    if (h['access-control-allow-origin'] !== origin) return json({ error: 'Origin not allowed' }, 403, h);
    if (env.LIMITER) {
      const { success } = await env.LIMITER.limit({ key: req.headers.get('cf-connecting-ip') || 'x' });
      if (!success) return json({ error: 'Too many requests, wait a minute' }, 429, h);
    }
    let body; try { body = await req.json(); } catch (e) { return json({ error: 'Bad JSON' }, 400, h); }
    const text = String(body.text || '').trim();
    if (!text) return json({ error: 'No text' }, 400, h);
    if (countWords(text) > MAX_WORDS) return json({ error: 'Send at most ' + MAX_WORDS + ' words per request' }, 413, h);
    const o = { style: body.style, tone: body.tone, strength: body.strength, english: body.english };
    const messages = buildMessages(text, o), t = temperatureFor(o.strength), max = Math.round(countWords(text) * 2.6 + 120);
    const order = String(env.PROVIDERS || DEFAULT_ORDER).split(',').map(x => x.trim()).filter(Boolean);
    const want = String(body.provider || '').toLowerCase();
    const tryList = want && order.includes(want) ? [want, ...order.filter(x => x !== want)] : order;
    let lastErr = '';
    for (const name of tryList) {
      try { const { out, model } = await viaProvider(env, name, messages, t, max); const clean = cleanOutput(out); if (clean) return json({ output: clean, model }, 200, h); lastErr = 'empty answer'; }
      catch (e) { const m = String(e && e.message || e); if (m !== 'not configured') lastErr = m; }
    }
    return json({ error: 'AI unavailable (' + (lastErr || 'no provider is configured').slice(0, 120) + ')' }, 503, h);
  }
};
