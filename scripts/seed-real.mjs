import { q, one, ensureSchema } from '../lib/db.mjs';
import { REAL } from '../lib/real-projects.mjs';
await ensureSchema();
for (const [i, r] of REAL.entries()) {
  const cat = await one('SELECT id FROM categories WHERE slug=$1', [r.category]); if (!cat) { console.log('missing category', r.category); continue; }
  const sub = await one('SELECT id FROM subcategories WHERE category_id=$1 AND name=$2', [cat.id, r.subcategory]);
  const theme = JSON.stringify({ hue: 245, hue2: 160, variant: 0, dark: false, font: 'sans', radius: 12, seed: 4242 + i });
  const v = [r.title, r.tagline, r.summary, r.description, r.problem, r.approach, cat.id, sub?.id ?? null, JSON.stringify(r.features), JSON.stringify(r.technologies), r.demo_url, r.repo_url, r.slug];
  const ex = await one('SELECT id FROM projects WHERE slug=$1', [r.slug]);
  if (ex) await q(`UPDATE projects SET title=$1,tagline=$2,summary=$3,description=$4,problem=$5,approach=$6,category_id=$7,subcategory_id=$8,label='Live Demo',features=$9,technologies=$10,demo_url=$11,repo_url=$12,featured=1,published=1,sort=$14,updated_at=now() WHERE slug=$13`, [...v, -100 + i]);
  else await q(`INSERT INTO projects(title,tagline,summary,description,problem,approach,category_id,subcategory_id,label,features,technologies,demo_url,repo_url,slug,theme,featured,published,sort) VALUES($1,$2,$3,$4,$5,$6,$7,$8,'Live Demo',$9,$10,$11,$12,$13,$14,1,1,$15)`, [...v, theme, -100 + i]);
  console.log('upserted', r.slug);
}
process.exit(0);
