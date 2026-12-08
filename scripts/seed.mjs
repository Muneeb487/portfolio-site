import { getPool, q, one, ensureSchema } from '../lib/db.mjs';
import { CATEGORIES } from '../lib/catalog.mjs';
import { generateProjects } from '../lib/generate.mjs';
await ensureSchema();
if (process.argv.includes('--reset')) await q('TRUNCATE projects, subcategories, categories RESTART IDENTITY CASCADE');
if ((await one('SELECT count(*) n FROM projects')).n > 0) { console.log('Database already has projects. Use --reset to wipe and reseed.'); process.exit(0); }
const projects = generateProjects(20), cat = {}, sub = {};
const c = await getPool().connect();
try {
  await c.query('BEGIN');
  for (const [i, k] of CATEGORIES.entries()) {
    const id = (await c.query('INSERT INTO categories(slug,name,blurb,visual,skill,recommended,sort) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id', [k.slug, k.name, k.blurb, k.visual, k.skill, k.recommended ? 1 : 0, i])).rows[0].id;
    cat[k.slug] = id;
    for (const [j, s] of k.subs.entries()) sub[k.slug + '|' + s] = (await c.query('INSERT INTO subcategories(category_id,name,sort) VALUES($1,$2,$3) RETURNING id', [id, s, j])).rows[0].id;
  }
  for (const p of projects) await c.query(`INSERT INTO projects(slug,title,tagline,summary,description,problem,approach,category_id,subcategory_id,label,features,technologies,theme,featured,sort)
    VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`, [p.slug, p.title, p.tagline, p.summary, p.description, p.problem, p.approach, cat[p.category], sub[p.category + '|' + p.subcategory], p.label, JSON.stringify(p.features), JSON.stringify(p.technologies), JSON.stringify(p.theme), p.featured ? 1 : 0, p.sort]);
  await c.query('COMMIT');
} catch (e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
console.log(`Seeded ${CATEGORIES.length} categories and ${projects.length} projects.`);
process.exit(0);
