/* Prompt builder shared by the in-browser model and the Cloudflare worker (workers/ai-rewriter keeps a copy).
   Scope: clarity, flow, grammar and natural phrasing. Meaning, facts, names and numbers must stay the same. */
export const STRENGTH = [
  '',
  'Make minimal edits: fix grammar, spelling and punctuation only. Keep every other word as written.',
  'Make minimal edits: fix grammar, spelling, punctuation and clearly awkward wording. Keep the rest as written.',
  'Light edit: fix errors, smooth awkward phrasing and replace wordy or stock phrases. Keep most sentences as they are.',
  'Light edit: fix errors, smooth awkward phrasing, replace wordy or stock phrases and remove filler words.',
  'Moderate edit: improve flow, vary sentence length, cut filler and stock phrases, and rephrase clunky sentences.',
  'Moderate edit: improve flow and rhythm, vary sentence length, use plainer words, and rephrase clunky or repetitive sentences.',
  'Strong edit: rephrase most sentences in natural wording, restructure for clarity, and split or merge sentences where it helps.',
  'Strong edit: rephrase nearly every sentence in fresh, natural wording and restructure paragraphs for clarity where it helps.',
  'Full rewrite: rewrite every sentence in your own natural wording and structure while keeping every point and fact.',
  'Full rewrite: rewrite the whole text from scratch in fresh, natural wording and structure, keeping every point, fact and the paragraph order.'
];
export const STYLE = {
  academic: 'Academic style: formal, precise and objective. No contractions or slang. Keep citations, references and careful hedging exactly as written.',
  business: 'Business style: clear, direct and professional. Prefer active voice and plain words. Light contractions are fine.',
  casual: 'Casual style: relaxed and conversational, like explaining to a friend. Contractions are welcome.',
  blog: 'Blog style: engaging and easy to scan. Mix short punchy sentences with longer ones and address the reader as "you" where it fits.'
};
export const TONE = {
  neutral: 'Tone: neutral and balanced.',
  friendly: 'Tone: warm, friendly and approachable.',
  confident: 'Tone: confident and assured, without hedging that is not needed.',
  formal: 'Tone: formal and respectful.',
  persuasive: 'Tone: persuasive. Make the reasons and benefits clear, but do not exaggerate or add claims.',
  empathetic: 'Tone: empathetic, kind and considerate.'
};
export const ENGLISH = { keep: '', us: 'Use American English spelling.', uk: 'Use British English spelling.' };

export function buildMessages(text, o) {
  const lv = Math.max(1, Math.min(10, Math.round(+o.strength || 5)));
  const sys = [
    'You are a careful, skilled English editor. You improve the clarity, grammar, flow and natural phrasing of the text you are given.',
    'Rules:',
    '- Keep the original meaning. Do not add new facts, examples, opinions or claims, and do not drop any point.',
    '- Keep all names, numbers, dates, quotations, citations, URLs and technical terms exactly as written.',
    '- Keep the same paragraph breaks and the same language.',
    '- Output only the improved text. No title, preamble, explanation, notes or quotation marks around it.',
    STRENGTH[lv], STYLE[o.style] || STYLE.business, TONE[o.tone] || TONE.neutral, ENGLISH[o.english] || ''
  ].filter(Boolean).join('\n');
  return [
    { role: 'system', content: sys },
    { role: 'user', content: 'Improve this text:\n\n' + text }
  ];
}
export const temperatureFor = s => +(0.15 + 0.065 * (+s || 5)).toFixed(2);

/* Remove common wrappers small models add around the answer. */
export function cleanOutput(s) {
  s = String(s || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/^\s*```[a-z]*\n?|\n?```\s*$/g, '').trim();
  const first = s.match(/^([^\n]{0,120}):[ \t]*(?:\n+|$)/);
  if (first && /\b(here|improved|revised|rewritten|edited|polished|version)\b/i.test(first[1]) && !/[.!?]\s+\S.*[.!?]/.test(first[1].replace(/^(sure|certainly|of course|okay)[!.,]\s*/i, ''))) s = s.slice(first[0].length);
  s = s.replace(/^(?:improve this text|text|(?:improved|revised|rewritten|edited)(?: version| text)?):\s*/i, '');
  s = s.replace(/\n+\s*(?:\(?note:|\*\*note:?\*\*)[\s\S]*$/i, '');
  if (/^["“].*["”]$/s.test(s) && !/["“”]/.test(s.slice(1, -1))) s = s.slice(1, -1);
  return s.trim();
}
