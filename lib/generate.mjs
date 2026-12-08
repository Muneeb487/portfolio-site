// Deterministic generator for the demo project seed set.
// Same input -> same output, so the seed and the static preview always match.
import { CATEGORIES, NICHES, NAME_A, NAME_B } from './catalog.mjs';

export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
function sample(r, arr, n) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}
export const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const KEEP = new Set(['analytics', 'graphics', 'creatives', 'guidelines', 'logistics']);
export function singular(sub) {
  const words = sub.split(' ');
  let w = words[words.length - 1];
  if (!KEEP.has(w.toLowerCase())) {
    if (/ies$/.test(w)) w = w.replace(/ies$/, 'y');
    else if (/[^s]s$/.test(w)) w = w.slice(0, -1);
  }
  words[words.length - 1] = w;
  return words.join(' ');
}
const lcFirst = (s) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const an = (w) => (/^[aeiou]/i.test(w) && !/^(uni|use|eu)/i.test(w) ? 'an' : 'a');

// Problem framing per visual family, so similar categories still read differently
const PAINS = {
  site: ['explain their services clearly online', 'turn site visitors into enquiries', 'keep an outdated site current without a developer', 'look credible next to larger competitors', 'find key information on a phone'],
  shop: ['browse a large catalogue without getting lost', 'finish checkout on mobile', 'trust stock and delivery information', 'compare similar products quickly', 'reorder their regular items'],
  dashboard: ['see the numbers that matter in one place', 'stop chasing updates across spreadsheets', 'spot problems before month-end', 'share one version of the truth with their team', 'track work across several people and sites'],
  terminal: ['understand technical findings without jargon', 'know what changed and when', 'prioritise fixes by real risk', 'repeat checks without manual effort', 'prove that controls are in place'],
  seo: ['understand why pages are not ranking', 'prioritise technical fixes', 'measure progress month to month', 'compete for local searches', 'make pages fast on slow connections'],
  design: ['complete key tasks without confusion', 'get a consistent experience across screens', 'hand designs to developers without ambiguity', 'navigate a feature-heavy product', 'use the product with assistive technology'],
  chat: ['get answers outside office hours', 'search long documents quickly', 'avoid repeating the same questions', 'route requests to the right person', 'turn unstructured files into usable data'],
  flow: ['stop copying data between tools by hand', 'follow up with every lead on time', 'get invoices out without delays', 'see where a process is stuck', 'receive reports without assembling them'],
  mobile: ['handle routine tasks on the go', 'get timely reminders', 'work with patchy connectivity', 'book or pay in a few taps', 'check status without calling'],
  brand: ['be recognised consistently across channels', 'look professional in pitches', 'produce on-brand content quickly', 'stand out in a crowded feed', 'apply the brand correctly without a designer'],
  ads: ['reach the right audience with a limited budget', 'know which campaigns actually work', 'keep a steady content rhythm', 'convert clicks into leads', 'nurture leads who are not ready to buy'],
  code: ['connect systems that do not talk to each other', 'take payments securely', 'keep data in sync between tools', 'let partners access data safely', 'react to events in real time'],
  table: ['track competitor prices without manual checks', 'build clean lists from scattered sources', 'trust the quality of collected data', 'see changes in public data over time', 'feed fresh data into reports'],
  iot: ['monitor conditions remotely', 'be alerted before something fails', 'control equipment without being on site', 'log readings automatically', 'reduce energy waste'],
  industrial: ['see plant status at a glance', 'catch equipment wear early', 'plan maintenance instead of reacting', 'respond to alarms in the right order', 'report production per shift'],
  learning: ['follow a structured learning path', 'practise with instant feedback', 'track progress across a cohort', 'book sessions with tutors', 'manage training records'],
  booking: ['find availability without phone calls', 'compare providers side by side', 'manage bookings and cancellations', 'search listings by location', 'reduce no-shows'],
  landing: ['understand an offer in seconds', 'sign up without friction', 'see pricing clearly', 'get answers to common objections', 'join a waitlist before launch'],
  gantt: ['see the critical path clearly', 'link cost to the programme', 'report progress against baseline', 'plan the next three weeks of work', 'justify time extensions with evidence'],
  stats: ['turn raw survey data into findings', 'choose the right statistical test', 'present results in a readable format', 'check data quality before analysis', 'explain results to non-specialists'],
  spreadsheet: ['stop rebuilding the same report every month', 'enter data without errors', 'model scenarios quickly', 'combine files from several sources', 'share a tidy template with the team'],
  slides: ['tell a clear story to decision-makers', 'present data without clutter', 'reuse a consistent template', 'summarise long reports for executives', 'train staff with clear material'],
};

const OPENERS = [
  (p) => `${p.brand} is ${an(p.subLc)} ${p.subLc} ${p.labelPhrase} for a fictional ${p.nicheN} that serves ${p.audience}.`,
  (p) => `Imagined for ${p.nicheA}, ${p.brand} is ${an(p.labelPhrase)} ${p.labelPhrase} of ${an(p.subLc)} ${p.subLc}.`,
  (p) => `${p.brand} explores what ${an(p.subLc)} ${p.subLc} could look like for ${p.nicheA} and its ${p.audience}.`,
  (p) => `This ${p.labelPhrase} presents ${p.brand}, ${an(p.subLc)} ${p.subLc} designed around the needs of ${p.audience} at ${p.nicheA}.`,
  (p) => `${p.brand} started from one question: how would ${p.nicheA} build ${an(p.subLc)} ${p.subLc} if it started today?`,
  (p) => `A ${p.labelPhrase} for a hypothetical ${p.nicheN}: ${p.brand} is ${an(p.subLc)} ${p.subLc} aimed at ${p.audience}.`,
];
const MIDDLES = [
  (p) => `The core idea is to help ${p.audience} ${p.pain}, so the build centres on ${p.f1} and ${p.f2}.`,
  (p) => `It tackles a common problem: ${p.audience} often struggle to ${p.pain}. ${cap(p.f1)} and ${p.f2} address that directly.`,
  (p) => `The design brief was to let ${p.audience} ${p.pain}; ${p.f1} leads the experience, supported by ${p.f2}.`,
  (p) => `Most of the effort went into ${p.f1}, with ${p.f2} added so ${p.audience} can ${p.pain}.`,
  (p) => `Rather than a generic template, every screen is shaped by one goal: helping ${p.audience} ${p.pain}. Key pieces include ${p.f1} and ${p.f2}.`,
];
const CLOSERS = [
  (p) => `It is built with ${p.t1} and ${p.t2}, and all data shown is sample data.`,
  (p) => `The stack pairs ${p.t1} with ${p.t2}; names, figures and records are fictional.`,
  (p) => `${p.t1} and ${p.t2} power the build. No real client or customer data is involved.`,
  (p) => `Under the hood it uses ${p.t1} and ${p.t2}, with placeholder content throughout.`,
  (p) => `Technically, it relies on ${p.t1} and ${p.t2}; it is a showcase piece, not a commercial deployment.`,
];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

const CONCEPT_FIRST = new Set(['design', 'brand', 'ads', 'slides', 'landing', 'site']);
const FONTS = ['sans', 'serif', 'mono', 'rounded', 'condensed'];

export function generateProjects(perCategory = 20) {
  const usedNames = new Set();
  const projects = [];
  const nicheUse = new Map();
  CATEGORIES.forEach((cat, ci) => {
    const r = rng(hashStr(cat.slug));
    const niches = sample(r, NICHES, perCategory);
    for (let i = 0; i < perCategory; i++) {
      const sub = cat.subs[i % cat.subs.length];
      const [niche, audience] = niches[i];
      nicheUse.set(niche, (nicheUse.get(niche) || 0) + 1);
      let brand;
      do { brand = pick(r, NAME_A) + pick(r, NAME_B); } while (usedNames.has(brand));
      usedNames.add(brand);
      const label = CONCEPT_FIRST.has(cat.visual) ? (r() < 0.8 ? 'Concept' : 'Simulated Demo') : (r() < 0.65 ? 'Simulated Demo' : 'Concept');
      const features = sample(r, cat.features, 5 + Math.floor(r() * 2));
      const tech = sample(r, cat.tech, 4 + Math.floor(r() * 3));
      const subS = singular(sub);
      const p = {
        brand, niche, nicheN: niche, nicheA: `${an(niche)} ${niche}`, audience, subLc: lcFirst(subS),
        labelPhrase: label === 'Concept' ? 'design concept' : 'simulated demo',
        pain: pick(r, PAINS[cat.visual]),
        f1: lcFirst(features[0]), f2: lcFirst(features[1]), t1: tech[0], t2: tech[1],
      };
      const description = [pick(r, OPENERS)(p), pick(r, MIDDLES)(p), pick(r, CLOSERS)(p)].join(' ');
      const hue = Math.round((ci * 47 + i * 137.508) % 360);
      const theme = {
        hue, hue2: Math.round((hue + 30 + r() * 150) % 360),
        variant: Math.floor(r() * 4), dark: r() < 0.45, font: pick(r, FONTS),
        radius: [2, 6, 12, 20][Math.floor(r() * 4)], seed: Math.floor(r() * 1e9),
      };
      const tagline = `${subS} for ${an(niche)} ${niche}`;
      projects.push({
        slug: slugify(`${brand}-${subS}`),
        title: brand,
        tagline: cap(tagline),
        category: cat.slug,
        subcategory: sub,
        label,
        summary: `${cap(lcFirst(subS))} ${label === 'Concept' ? 'concept' : 'demo'} for ${an(niche)} ${niche}, focused on ${p.f1}.`,
        description,
        problem: `${cap(audience)} at ${an(niche)} ${niche} need to ${p.pain}.`,
        approach: `Prototype ${features.slice(0, 3).map(lcFirst).join(', ')} as a ${p.labelPhrase}, then refine the layout around the most frequent task.`,
        features,
        technologies: tech,
        featured: i === 0 || (i === 7 && ci % 3 === 0),
        theme,
        sort: ci * 1000 + i,
      });
    }
  });
  return projects;
}
