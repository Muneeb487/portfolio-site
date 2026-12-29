// Builds the static public site (single page app, no admin) with all data embedded.
// Usage: node scripts/build-preview.mjs docs/index.html
// Also copies fonts and marquee thumbnails next to the output file.
import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES } from '../lib/catalog.mjs';
import { generateProjects } from '../lib/generate.mjs';
import { ANALYSIS, SKILLS } from '../lib/skills.mjs';
import { REAL } from '../lib/real-projects.mjs';
import { APPS } from '../lib/apps.mjs';
const out = process.argv[2] || 'preview.html';
const outDir = path.dirname(path.resolve(out));
const projects = generateProjects(20);
const realOut = REAL.map((r, i) => ({ slug: r.slug, title: r.title, tagline: r.tagline, summary: r.summary, description: r.description, problem: r.problem, approach: r.approach, category: r.category, subcategory: r.subcategory, label: 'Live Demo', features: r.features, technologies: r.technologies, theme: { hue: 245, hue2: 160, variant: 0, dark: false, font: 'sans', radius: 12, seed: 4242 + i }, demo: r.demo_url.replace(/^\//, ''), repo: r.repo_url }));
const cats = CATEGORIES.map((c) => ({ slug: c.slug, name: c.name, blurb: c.blurb, visual: c.visual, skill: c.skill, subs: c.subs }));
const catVisual = Object.fromEntries(cats.map((c) => [c.slug, c.visual]));
const data = [...realOut, ...projects].map((p) => ({ s: p.slug, t: p.title, g: p.tagline, m: p.summary, d: p.description, pr: p.problem, ap: p.approach, c: p.category, sc: p.subcategory, l: p.label, f: p.features, te: p.technologies, th: p.theme, v: catVisual[p.category], dm: p.demo || '', rp: p.repo || '' }));
const live = realOut.length;
const strip = (f) => fs.readFileSync(f, 'utf8').replace(/^import .*$/gm, '').replace(/^export /gm, '');
const gen = strip('lib/generate.mjs').split('const PAINS')[0]; // hashStr, rng, helpers only
const read = (f) => fs.readFileSync(path.join('scripts/site', f), 'utf8');
const css = read('motion.css').replaceAll('__FONTS__', 'fonts') + read('site.css');
const WALL = fs.readdirSync('public/wall').filter((f) => f.endsWith('.jpg')).map((f) => f.slice(0, -4));
const order = ['pipeline-crm', 'social-post-maker', 'earned-value', 'fashion-store-demo', 'vibration-analyzer', 'quarterly-kpi-report', 'badge-maker', 'data-analyst-portfolio-site', 'oee-calculator', 'launch-landing-app', 'loan-calculator', 'furniture-store-demo', 'contrast-checker', 'iot-monitor', 'logo-maker', 'plant-shop-demo', 'campaign-roi', 'startup-pitch-deck', 'pid-simulator', 'business-card-maker', 'saas-landing-analytics', 'serp-preview', 'restaurant-site', 'stats-toolkit', 'infographic-kpi-report', 'digital-agency-site'].filter((s) => WALL.includes(s));
const PICKS = ['pipeline-crm', 'earned-value', 'oee-calculator', 'stats-toolkit', 'quarterly-kpi-report', 'campaign-roi', 'iot-monitor', 'loan-calculator'];
const J = (x) => JSON.stringify(x).replace(/<\//g, '<\\/');
const desc = `Muhammad Muneeb: data analyst, planning engineer and web developer. ${live} working browser tools across ${cats.length} service areas, plus clearly labelled design concepts.`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Muhammad Muneeb, data, dashboards and web tools</title><meta name="description" content="${desc}"><meta property="og:title" content="Muhammad Muneeb, data, dashboards and web tools"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta name="theme-color" content="#07080c"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%238b7cff'/%3E%3Cstop offset='1' stop-color='%233cc8ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='32' height='32' rx='9' fill='url(%23g)'/%3E%3C/svg%3E"><link rel="preload" href="fonts/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="fonts/instrument-serif-italic.woff2" as="font" type="font/woff2" crossorigin><script>document.documentElement.classList.add('js')</script><script src="site-config.js"></script><style>${css}</style></head><body>
<div class="progress" aria-hidden="true"></div>
<header class="glass-head"><div class="pill"><a href="#/" class="logo"><i aria-hidden="true"></i>Muhammad Muneeb</a><button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav"><a href="#/apps" data-nav="apps">Apps</a><a href="#/projects" data-nav="projects">Work</a><a href="#/about" data-nav="about">Skills</a><a href="#/hire" class="cta" data-nav="hire">Hire me</a></nav></div></header>
<main id="app"></main>
<footer class="foot"><div class="wrap"><span>© Muhammad Muneeb. Tools run in your browser on sample data or your own input. Concepts and simulated demos are labelled; no client names, testimonials or results are claimed.</span><nav><a href="#/apps">Apps</a><a href="#/projects">Work</a><a href="#/about">Skills</a><a href="#/hire">Hire me</a><a href="https://github.com/Muneeb487/portfolio-site" rel="noopener">Source</a></nav></div></footer>
<script>var CATS=${J(cats)},P=${J(data)},ANALYSIS=${J(ANALYSIS)},WALL=${J(order)},PICKS=${J(PICKS)},APPS=${J(APPS)},SKILLS=${J(SKILLS)};</script>
<script>${gen.replace(/export /g, '')}
${strip('lib/mockup.mjs')}</script>
<script>${read('motion.js')}</script>
<script>${read('app.js')}</script>
</body></html>`;
fs.writeFileSync(out, html);
for (const d of ['fonts', 'wall', 'apps']) { fs.rmSync(path.join(outDir, d), { recursive: true, force: true }); fs.cpSync(path.join('public', d), path.join(outDir, d), { recursive: true }); }
console.log(out, (html.length / 1024).toFixed(0) + ' KB', 'wall', order.length);
