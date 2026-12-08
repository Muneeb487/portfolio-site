import pg from 'pg';
// Postgres (Neon, Supabase, Vercel Postgres or local). Set DATABASE_URL.
pg.types.setTypeParser(20, (v) => Number(v)); // bigint count -> number
let pool;
export function getPool() {
  if (pool) return pool;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  const local = /localhost|127\.0\.0\.1|[?&]host=\/|%2F/.test(url);
  pool = new pg.Pool({ connectionString: url, max: 3, idleTimeoutMillis: 10000, ssl: local ? false : { rejectUnauthorized: false } });
  return pool;
}
export async function q(sql, params = []) { return (await getPool().query(sql, params)).rows; }
export async function one(sql, params = []) { return (await q(sql, params))[0]; }

export async function ensureSchema() {
  await q(`
  CREATE TABLE IF NOT EXISTS categories (id SERIAL PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, blurb TEXT DEFAULT '',
    visual TEXT DEFAULT 'site', skill TEXT DEFAULT 'developing', recommended INT DEFAULT 0, sort INT DEFAULT 0, active INT DEFAULT 1);
  CREATE TABLE IF NOT EXISTS subcategories (id SERIAL PRIMARY KEY, category_id INT NOT NULL REFERENCES categories(id) ON DELETE CASCADE, name TEXT NOT NULL, sort INT DEFAULT 0);
  CREATE TABLE IF NOT EXISTS projects (id SERIAL PRIMARY KEY, slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL, tagline TEXT DEFAULT '', summary TEXT DEFAULT '',
    description TEXT DEFAULT '', problem TEXT DEFAULT '', approach TEXT DEFAULT '', category_id INT NOT NULL REFERENCES categories(id),
    subcategory_id INT REFERENCES subcategories(id) ON DELETE SET NULL, label TEXT NOT NULL DEFAULT 'Concept' CHECK (label IN ('Concept','Simulated Demo','Live Demo')),
    features TEXT DEFAULT '[]', technologies TEXT DEFAULT '[]', theme TEXT DEFAULT '{}', image_url TEXT DEFAULT '', demo_url TEXT DEFAULT '', repo_url TEXT DEFAULT '',
    featured INT DEFAULT 0, published INT DEFAULT 1, sort INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now());
  CREATE INDEX IF NOT EXISTS idx_p_cat ON projects(category_id, published, sort);
  CREATE INDEX IF NOT EXISTS idx_p_feat ON projects(featured, published);
  CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT);`);
}

const PAGE = 24;
const BASE = `SELECT p.id,p.slug,p.title,p.tagline,p.summary,p.label,p.featured,p.published,p.image_url,p.demo_url,p.theme,
  c.slug AS category_slug,c.name AS category_name,c.visual AS visual,s.name AS subcategory FROM projects p
  JOIN categories c ON c.id=p.category_id LEFT JOIN subcategories s ON s.id=p.subcategory_id`;

export async function listProjects({ category, sub, q: text, featured, page = 1, label, includeDrafts = false } = {}) {
  const w = [], a = []; const P = (v) => { a.push(v); return '$' + a.length; };
  if (!includeDrafts) w.push('p.published=1', 'c.active=1');
  if (category) w.push(`c.slug=${P(category)}`);
  if (sub) w.push(`s.name=${P(sub)}`);
  if (featured) w.push('p.featured=1');
  if (label) w.push(`p.label=${P(label)}`);
  if (text) for (const t of text.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 6))
    w.push(`lower(p.title||' '||p.tagline||' '||p.summary||' '||p.technologies||' '||p.features||' '||c.name||' '||coalesce(s.name,'')) LIKE ${P('%' + t.replace(/[%_\\]/g, '') + '%')}`);
  const where = w.length ? ' WHERE ' + w.join(' AND ') : '';
  const pg_ = Math.max(1, page);
  const total = (await one(`SELECT count(*) n FROM projects p JOIN categories c ON c.id=p.category_id LEFT JOIN subcategories s ON s.id=p.subcategory_id${where}`, a)).n;
  const rows = await q(`${BASE}${where} ORDER BY (p.label='Live Demo') DESC, p.featured DESC, c.sort, p.sort, p.id LIMIT ${PAGE} OFFSET ${(pg_ - 1) * PAGE}`, a);
  return { rows, total, pages: Math.max(1, Math.ceil(total / PAGE)), page: pg_, perPage: PAGE };
}
export async function getProject(slug) {
  const r = await one(`SELECT p.*,c.slug AS category_slug,c.name AS category_name,c.visual AS visual,c.skill AS skill,s.name AS subcategory
    FROM projects p JOIN categories c ON c.id=p.category_id LEFT JOIN subcategories s ON s.id=p.subcategory_id WHERE p.slug=$1`, [slug]);
  if (r) { r.features = JSON.parse(r.features || '[]'); r.technologies = JSON.parse(r.technologies || '[]'); }
  return r;
}
export async function getProjectById(id) { const r = await one('SELECT slug FROM projects WHERE id=$1', [id]); return r ? getProject(r.slug) : null; }
export function related(p, n = 4) {
  return q(`${BASE} WHERE p.published=1 AND p.category_id=$1 AND p.id<>$2 ORDER BY (s.name=$3) DESC NULLS LAST, p.sort LIMIT ${n}`, [p.category_id, p.id, p.subcategory || '']);
}
export function listCategories({ all = false } = {}) {
  return q(`SELECT c.*, (SELECT count(*) FROM projects p WHERE p.category_id=c.id ${all ? '' : 'AND p.published=1'}) AS count
    FROM categories c ${all ? '' : 'WHERE c.active=1'} ORDER BY c.sort, c.id`);
}
export const getCategory = (slug) => one('SELECT * FROM categories WHERE slug=$1', [slug]);
export const listSubs = (cid) => q('SELECT * FROM subcategories WHERE category_id=$1 ORDER BY sort,id', [cid]);
export async function stats() {
  const r = await one(`SELECT (SELECT count(*) FROM projects WHERE published=1) projects, (SELECT count(*) FROM categories WHERE active=1) categories,
    (SELECT count(*) FROM projects WHERE published=1 AND label='Concept') concept, (SELECT count(*) FROM projects WHERE published=1 AND label='Live Demo') live`);
  return r;
}
export async function getSetting(k, def = '') { try { const r = await one('SELECT value FROM settings WHERE key=$1', [k]); return r ? r.value : def; } catch { return def; } }
export const setSetting = (k, v) => q('INSERT INTO settings(key,value) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET value=excluded.value', [k, v]);
