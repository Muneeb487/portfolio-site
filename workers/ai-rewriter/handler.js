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
    const models = [env.MODEL || '@cf/google/gemma-4-26b-a4b-it', env.FALLBACK_MODEL].filter(Boolean);
    let lastErr = '';
    for (const m of models) {
      try { const out = cleanOutput(await generate(env, m, messages, t, max)); if (out) return json({ output: out, model: m }, 200, h); lastErr = 'empty answer'; }
      catch (e) { lastErr = String(e && e.message || e); }
    }
    return json({ error: 'AI unavailable (' + lastErr.slice(0, 120) + ')' }, 503, h);
  }
};
