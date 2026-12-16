import { rewrite as ruleRewrite, stats, checks, sentences, words, readability, easeLabel } from './rules.js';
import { buildMessages, temperatureFor, cleanOutput } from './prompt.js';

const $ = s => document.querySelector(s);
const MAX = 10000, LOCAL_CHUNK = 240, CLOUD_CHUNK = 600;
const CFG = window.REWRITER_CONFIG || {};
const CLOUD = (CFG.cloudEndpoint || (window.SITE && window.SITE.aiRewriterEndpoint) || '').trim();
const MODELS = [
  { id: 'Qwen2.5-1.5B-Instruct', label: 'Balanced: Qwen2.5 1.5B (about 1 GB)' },
  { id: 'Llama-3.2-3B-Instruct', label: 'Best: Llama 3.2 3B (about 1.8 GB)' },
  { id: 'Llama-3.2-1B-Instruct', label: 'Light: Llama 3.2 1B (about 0.7 GB)' }
];
const DESC = ['', 'Grammar, spelling and punctuation only', 'Grammar plus clearly awkward wording', 'Light edit: smoother phrasing, no stock phrases', 'Light edit, minus filler words', 'Moderate: better flow and varied sentences', 'Moderate: plainer words, less repetition', 'Strong: most sentences rephrased', 'Strong: nearly every sentence rephrased', 'Full rewrite, every point kept', 'Full rewrite from scratch, every point kept'];

const state = { gpu: null, f16: false, webllm: null, engine: null, loadedId: '', loading: false, busy: false, stop: false, ctrl: null, pairs: [], view: 'text' };
const fullId = base => base + (state.f16 ? '-q4f16_1-MLC' : '-q4f32_1-MLC');
const cachedKey = id => 'nwr_cached_' + id;
const isCached = id => { try { return !!localStorage.getItem(cachedKey(id)); } catch (e) { return false; } };

/* ---------- device + engine status ---------- */
$('#model').innerHTML = MODELS.map(m => `<option value="${m.id}">${m.label}</option>`).join('');
const weak = (navigator.deviceMemory && navigator.deviceMemory <= 4) || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
if (weak) $('#model').value = 'Llama-3.2-1B-Instruct';

function pill(el, cls, text) { el.className = 'pill ' + cls; el.querySelector('span').textContent = text; }
function refreshStatus() {
  const id = $('#model').value;
  if (state.gpu === false) pill($('#st-local'), 'no', 'In-browser AI: not supported here');
  else if (state.gpu === null) pill($('#st-local'), 'wait', 'Checking device…');
  else if (state.loadedId === fullId(id)) pill($('#st-local'), 'ok', 'In-browser AI: ready');
  else if (state.loading) pill($('#st-local'), 'wait', 'In-browser AI: loading…');
  else if (isCached(fullId(id))) pill($('#st-local'), 'ok', 'In-browser AI: downloaded, loads on use');
  else pill($('#st-local'), 'wait', 'In-browser AI: supported, model not downloaded');
  pill($('#st-cloud'), CLOUD ? 'ok' : 'no', CLOUD ? 'Cloud AI: on' : 'Cloud AI: not set up');
  $('#load').disabled = !state.gpu || state.loading || state.loadedId === fullId(id);
  $('#load').textContent = state.loadedId === fullId(id) ? 'Model ready' : isCached(fullId(id)) ? 'Load model' : 'Download model';
  let n = '';
  if (state.gpu === false) n = 'This browser or device cannot run the in-browser model (WebGPU is missing or blocked). ' + (CLOUD ? 'Cloud AI will be used instead.' : 'Quick rules will be used. Try a recent Chrome or Edge on a computer for full AI.');
  else if (state.gpu && !isCached(fullId(id)) && state.loadedId !== fullId(id)) n = 'Click “Download model” once to use the free in-browser AI. It is saved on this device for next time. ' + (CLOUD ? 'Until then, Cloud AI is used.' : 'Until then, Quick rules are used.');
  $('#enote').textContent = n;
}
async function detectGPU() {
  try {
    if (!navigator.gpu) throw 0;
    const a = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
    if (!a) throw 0;
    state.f16 = a.features.has('shader-f16'); state.gpu = true;
  } catch (e) { state.gpu = false; }
  refreshStatus();
}

async function loadModel() {
  if (!state.gpu) throw new Error('WebGPU is not available on this device.');
  const id = fullId($('#model').value);
  if (state.loadedId === id) return state.engine;
  state.loading = true; refreshStatus(); $('#prog').style.display = 'block'; $('#ptext').textContent = 'Starting…';
  try {
    if (!state.webllm) state.webllm = await import('./web-llm.mjs');
    const cb = r => { $('#pbar').value = r.progress || 0; $('#ptext').textContent = (r.text || '').replace(/\[[^\]]*\]\s*/, ''); };
    if (state.engine) { state.engine.setInitProgressCallback(cb); await state.engine.reload(id); }
    else state.engine = await state.webllm.CreateMLCEngine(id, { initProgressCallback: cb });
    state.loadedId = id; try { localStorage.setItem(cachedKey(id), '1'); } catch (e) {}
    $('#ptext').textContent = 'Model ready. It is saved on this device.';
    setTimeout(() => { if (!state.loading) $('#prog').style.display = 'none'; }, 2500);
    return state.engine;
  } catch (e) {
    try { localStorage.removeItem(cachedKey(id)); } catch (x) {}
    $('#ptext').textContent = 'Could not load the model: ' + (e && e.message ? e.message : e) + (/Light/.test($('#model').selectedOptions[0].text) ? '' : ' Try the Light model.');
    throw e;
  } finally { state.loading = false; refreshStatus(); }
}

/* ---------- chunking ---------- */
function makeChunks(text, limit) {
  const parts = text.split(/(\n\s*\n|\n)/); const units = [];
  for (let i = 0; i < parts.length; i += 2) {
    const p = parts[i], sep = parts[i + 1] || '';
    if (!p.trim()) { if (units.length) units[units.length - 1].sep += p + sep; continue; }
    if (words(p) <= limit) { units.push({ text: p, sep }); continue; }
    const ss = sentences(p); let buf = [];
    ss.forEach((s, j) => { buf.push(s); if (words(buf.join(' ')) >= limit * 0.8 || j === ss.length - 1) { units.push({ text: buf.join(' '), sep: j === ss.length - 1 ? sep : ' ' }); buf = []; } });
  }
  const chunks = []; let cur = null;
  for (const u of units) {
    if (cur && words(cur.text) + words(u.text) <= limit) { cur.text += cur.sep + u.text; cur.sep = u.sep; }
    else { cur = { text: u.text, sep: u.sep }; chunks.push(cur); }
  }
  return chunks;
}

/* ---------- engines ---------- */
async function runLocal(text, o, onTok) {
  const eng = await loadModel();
  const stream = await eng.chat.completions.create({ messages: buildMessages(text, o), temperature: temperatureFor(o.strength), top_p: 0.9, max_tokens: Math.round(words(text) * 2.6 + 80), stream: true, seed: o.seed });
  let out = '';
  for await (const c of stream) { if (state.stop) { try { eng.interruptGenerate(); } catch (e) {} break; } out += (c.choices[0] && c.choices[0].delta.content) || ''; onTok(out); }
  return out;
}
async function runCloud(text, o) {
  state.ctrl = new AbortController();
  const r = await fetch(CLOUD, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, style: o.style, tone: o.tone, strength: o.strength, english: o.english }), signal: state.ctrl.signal });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.output) throw new Error(j.error || ('Cloud AI error ' + r.status));
  return j.output;
}
function plausible(src, out, strength) {
  const a = words(src), b = words(out); if (!b) return false; if (a < 15) return b < a * 3 + 10;
  const r = b / a; return r > (strength >= 8 ? 0.45 : 0.55) && r < 1.9;
}

function pickEngine() {
  const e = $('#engine').value, id = fullId($('#model').value);
  const localReady = state.gpu && (state.loadedId === id || isCached(id));
  if (e === 'local') return state.gpu ? 'local' : (CLOUD ? 'cloud' : 'rules');
  if (e === 'cloud') return CLOUD ? 'cloud' : (localReady ? 'local' : 'rules');
  if (e === 'rules') return 'rules';
  return localReady ? 'local' : CLOUD ? 'cloud' : 'rules';
}

/* ---------- run ---------- */
let seed = Math.floor(Math.random() * 1e9);
function opts() { return { style: $('#md').value, tone: $('#tone').value, strength: +$('#lv').value, english: $('#eng').value, seed }; }
function setBusy(b) { state.busy = b; ['#go', '#again', '#smp', '#clr', '#use'].forEach(s => $(s).disabled = b); $('#stop').disabled = !b; }

async function run() {
  const src = $('#in').value.replace(/\r/g, '').trim(), n = words(src); $('#msg').textContent = '';
  if (!src) { $('#msg').textContent = 'Paste some text first.'; return; }
  if (n > MAX) { $('#msg').textContent = 'That is ' + n.toLocaleString() + ' words. The limit is ' + MAX.toLocaleString() + ' per run; split it into parts.'; return; }
  const o = opts(); let engine = pickEngine();
  const chunks = makeChunks(src, engine === 'cloud' ? CLOUD_CHUNK : LOCAL_CHUNK);
  state.stop = false; state.pairs = []; setBusy(true); const used = { local: 0, cloud: 0, rules: 0 }; const notes = [];
  const done = []; const show = cur => { $('#out').value = done.join('') + (cur || ''); $('#out').scrollTop = $('#out').scrollHeight; };
  $('#prog').style.display = 'block';
  try {
    for (let i = 0; i < chunks.length && !state.stop; i++) {
      const c = chunks[i]; let out = '', how = engine;
      $('#pbar').value = i / chunks.length; $('#ptext').textContent = `Improving part ${i + 1} of ${chunks.length} with ${how === 'local' ? 'in-browser AI' : how === 'cloud' ? 'Cloud AI' : 'quick rules'}…`;
      const tryEngine = async e => {
        for (let attempt = 0; attempt < 2; attempt++) {
          const oo = attempt ? { ...o, strength: Math.max(1, o.strength - 2), seed: o.seed + 1 } : o;
          let raw = e === 'local' ? await runLocal(c.text, oo, t => show(cleanOutput(t))) : await runCloud(c.text, oo);
          raw = cleanOutput(raw);
          if (state.stop) return raw;
          if (plausible(c.text, raw, o.strength)) return raw;
        }
        throw new Error('the model returned an answer that did not match the text');
      };
      if (how !== 'rules') {
        try { out = await tryEngine(how); }
        catch (err) {
          if (state.stop) break;
          const next = how === 'local' && CLOUD ? 'cloud' : 'rules';
          notes.push(`Part ${i + 1}: ${how === 'local' ? 'in-browser AI' : 'Cloud AI'} failed (${(err && err.message) || err}); used ${next === 'cloud' ? 'Cloud AI' : 'quick rules'}.`);
          how = next;
          if (how === 'cloud') { try { out = await tryEngine('cloud'); } catch (e2) { notes.push(`Part ${i + 1}: Cloud AI failed too; used quick rules.`); how = 'rules'; } }
          if (/WebGPU|GPU|device|memory|lost|load|fetch|network|cache/i.test(String(err && err.message))) engine = how;
        }
      }
      if (how === 'rules') out = c.text.split(/(\n\s*\n|\n)/).map((x, k) => k % 2 || !x.trim() ? x : ruleRewrite(x, o.strength, o.seed + i + k, o.style).out).join('');
      used[how]++; state.pairs.push([c.text, out]); done.push(out + c.sep); show();
    }
  } finally {
    setBusy(false); $('#pbar').value = 1; $('#ptext').textContent = state.stop ? 'Stopped. The parts finished so far are shown.' : 'Done.';
    setTimeout(() => { if (!state.busy && !state.loading) $('#prog').style.display = 'none'; }, 3000);
  }
  const final = done.join('').trim(); $('#out').value = final;
  const label = Object.entries(used).filter(([, v]) => v).map(([k, v]) => (k === 'local' ? 'In-browser AI' : k === 'cloud' ? 'Cloud AI' : 'Quick rules') + (chunks.length > 1 ? ` (${v} of ${chunks.length} parts)` : '')).join(', ');
  $('#used').textContent = 'Engine used: ' + label + '.';
  if (used.rules && pickEngine() === 'rules' && $('#engine').value !== 'rules' && state.gpu) notes.push('For AI quality, click “Download model” once, then run again.');
  $('#wc2').textContent = words(final) + ' words'; report(src, final, label, notes); renderDiff(); upd();
}

/* ---------- report ---------- */
const fmt = n => n.toFixed(1);
function passive(t) { return (t.match(/\b(?:is|are|was|were|be|been|being)\s+(?:\w+ly\s+)?\w+(?:ed|en)\b/gi) || []).length; }
function meaningChecks(src, out) {
  const tips = []; const num = t => (t.match(/\d[\d,.:/%-]*\d|\d/g) || []).map(x => x.replace(/[.,]$/, ''));
  const have = new Set(num(out)); const miss = [...new Set(num(src))].filter(x => !have.has(x));
  if (miss.length) tips.push('Numbers to check (in your text, not found in the result): ' + miss.slice(0, 8).join(', ') + '.');
  const names = t => (t.match(/(?<![.!?]\s|^|\n)\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)*/g) || []).filter(w => w.length > 2);
  const lower = out.toLowerCase(); const lost = [...new Set(names(src))].filter(w => !lower.includes(w.toLowerCase()));
  if (lost.length) tips.push('Names or terms to check (not found in the result): ' + lost.slice(0, 8).join(', ') + '.');
  return tips;
}
function changed(a, b) { const A = a.toLowerCase().match(/[a-z0-9']+/g) || [], B = b.toLowerCase().match(/[a-z0-9']+/g) || []; const l = lcs(A, B).length; return 1 - l / Math.max(1, A.length, B.length); }
function report(src, out, label, notes) {
  const a = stats(src), b = stats(out), ra = readability(src), rb = readability(out);
  const ch = state.pairs.reduce((s, [x, y]) => s + changed(x, y) * words(x), 0) / Math.max(1, words(src));
  const kp = [['Readability (0 to 100, higher is easier)', Math.round(ra.ease) + ' → ' + Math.round(rb.ease), easeLabel(ra.ease) + ' → ' + easeLabel(rb.ease), rb.ease],
    ['School grade level', fmt(ra.grade) + ' → ' + fmt(rb.grade)], ['Words', a.w + ' → ' + b.w], ['Avg sentence length', fmt(a.avg) + ' → ' + fmt(b.avg)],
    ['Sentence length variety', fmt(a.sd) + ' → ' + fmt(b.sd)], ['Stock phrases', a.stock + ' → ' + b.stock], ['Passive phrases', passive(src) + ' → ' + passive(out)], ['Words changed', Math.round(ch * 100) + '%']];
  $('#kp').innerHTML = kp.map(k => `<div class="k"><b>${k[1]}</b><span>${k[0]}${k[2] ? '<br>' + k[2] : ''}</span>${k[3] != null ? `<div class="meter"><i style="width:${Math.round(k[3])}%"></i></div>` : ''}</div>`).join('');
  const tips = [...notes, ...meaningChecks(src, out)];
  if (b.rep.length) tips.push('Repeated sentence openers: ' + b.rep.slice(0, 4).map(r => '“' + r[0] + '” ×' + r[1]).join(', ') + '. Reword a few by hand.');
  if (b.stock) tips.push(b.stock + ' stock phrase(s) remain. Raise the strength or edit them by hand.');
  if (b.avg > 26) tips.push('Sentences still average over 26 words; shorter ones read easier.');
  if (rb.hardPct > 20) tips.push(Math.round(rb.hardPct) + '% of words have three or more syllables. Plainer words would raise the readability score.');
  checks(out).forEach(x => tips.push(x));
  tips.push('Read the result once and check names, numbers, quotations and technical terms against your source.');
  $('#rep').innerHTML = '<ul>' + tips.map(t => '<li>' + t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</li>').join('') + '</ul>';
}

/* ---------- changes view ---------- */
function lcs(A, B) {
  if (A.length * B.length > 4e6) return [];
  const m = A.length, n = B.length, d = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = A[i] === B[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const out = []; let i = 0, j = 0; while (i < m && j < n) { if (A[i] === B[j]) { out.push([i, j]); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
  return out;
}
const escH = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function diffHTML(a, b) {
  const A = a.split(/(\s+)/).filter(x => x !== ''), B = b.split(/(\s+)/).filter(x => x !== '');
  const wa = A.map((t, i) => [t, i]).filter(x => /\S/.test(x[0])), wb = B.map((t, i) => [t, i]).filter(x => /\S/.test(x[0]));
  const norm = t => t.toLowerCase().replace(/[^\w']/g, '');
  const m = lcs(wa.map(x => norm(x[0])), wb.map(x => norm(x[0])));
  if (!m.length && wa.length && wb.length) return '<del>' + escH(a) + '</del> <ins>' + escH(b) + '</ins>';
  let html = '', pa = 0, pb = 0;
  for (const [i, j] of [...m, [wa.length, wb.length]]) {
    const dels = wa.slice(pa, i).map(x => x[0]).join(' '), ins = wb.slice(pb, j).map(x => x[0]).join(' ');
    if (dels) html += '<del>' + escH(dels) + '</del> '; if (ins) html += '<ins>' + escH(ins) + '</ins> ';
    if (i < wa.length) { const bi = wb[j][1]; html += escH(wb[j][0]) + (B[bi + 1] && /\n/.test(B[bi + 1]) ? B[bi + 1].replace(/[^\n]/g, '') : ' '); }
    pa = i + 1; pb = j + 1;
  }
  return html;
}
function renderDiff() { $('#diff').innerHTML = state.pairs.map(([a, b]) => diffHTML(a, b)).join('\n\n'); }
function setView(v) { state.view = v; $('#tv-text').className = v === 'text' ? 'on' : ''; $('#tv-diff').className = v === 'diff' ? 'on' : ''; $('#out').style.display = v === 'text' ? '' : 'none'; $('#diff').style.display = v === 'diff' ? 'block' : 'none'; }

/* ---------- UI ---------- */
function upd() { const n = words($('#in').value); $('#wc').textContent = n.toLocaleString() + ' / ' + MAX.toLocaleString() + ' words'; $('#wc').className = n > MAX ? 'over' : 'note'; $('#lvn').textContent = $('#lv').value; $('#lvd').textContent = DESC[+$('#lv').value]; }
$('#in').addEventListener('input', upd); $('#lv').addEventListener('input', upd);
$('#model').addEventListener('change', refreshStatus);
$('#load').onclick = () => loadModel().catch(() => {});
$('#go').onclick = () => { seed = Math.floor(Math.random() * 1e9); run(); };
$('#again').onclick = () => { seed = Math.floor(Math.random() * 1e9); run(); };
$('#stop').onclick = () => { state.stop = true; if (state.ctrl) state.ctrl.abort(); if (state.engine) try { state.engine.interruptGenerate(); } catch (e) {} };
$('#tv-text').onclick = () => setView('text'); $('#tv-diff').onclick = () => setView('diff');
$('#clr').onclick = () => { $('#in').value = ''; $('#out').value = ''; $('#kp').innerHTML = ''; $('#rep').innerHTML = ''; $('#diff').innerHTML = ''; $('#wc2').textContent = ''; $('#msg').textContent = ''; $('#used').textContent = ''; state.pairs = []; upd(); };
$('#use').onclick = () => { if ($('#out').value) { $('#in').value = $('#out').value; upd(); } };
$('#cp').onclick = async () => { try { await navigator.clipboard.writeText($('#out').value); $('#cp').textContent = 'Copied ✓'; } catch (e) { $('#out').select(); } setTimeout(() => $('#cp').textContent = 'Copy', 1400); };
$('#dlt').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('#out').value], { type: 'text/plain' })); a.download = 'improved.txt'; a.click(); };
$('#smp').onclick = () => { $('#in').value = "In today's fast-paced world, it is important to note that effective time management plays a crucial role in achieving success. Furthermore, individuals who utilize a wide range of planning tools are able to ensure that they do not miss important deadlines, and they can leverage their time in order to focus on the tasks that matter most.\n\nMoreover, a comprehensive schedule facilitates better decisions, which in turn fosters a sense of control. Additionally, a 2019 survey of 1,200 workers found that regular breaks are beneficial. However, many people cannot find the time. Therefore, a simple routine is essential. In conclusion, time management is a pivotal skill that requires practice."; upd(); };
window.addEventListener('beforeunload', e => { if (state.busy || state.loading) { e.preventDefault(); e.returnValue = ''; } });
upd(); refreshStatus(); detectGPU();
window.__nwr = { makeChunks, diffHTML, cleanOutput, state };
