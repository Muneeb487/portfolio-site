'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { q, one, ensureSchema } from '@/lib/db.mjs';
import { isAdmin, setSession, clearSession, checkPassword } from '@/lib/auth.mjs';
import { slugify } from '@/lib/generate.mjs';

async function guard() { if (!(await isAdmin())) redirect('/admin'); }
const done = () => revalidatePath('/', 'layout');
const lines = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);
const num = (v) => (v === '' || v == null ? null : Number(v));
const url = (v) => { v = String(v || '').trim(); return /^(https:\/\/|\/img\/|\/demos\/)/.test(v) ? v : ''; };
const LABELS = ['Concept', 'Simulated Demo', 'Live Demo'];

let fails = { n: 0, t: 0 };
export async function login(_prev, fd) {
  if (fails.n >= 8 && Date.now() - fails.t < 600000) return { error: 'Too many attempts. Try again in 10 minutes.' };
  if (!checkPassword(fd.get('password'))) { fails = { n: fails.n + 1, t: Date.now() }; return { error: 'Wrong password.' }; }
  fails = { n: 0, t: 0 }; await setSession(); redirect('/admin');
}
export async function logout() { await clearSession(); redirect('/admin'); }

export async function saveProject(fd) {
  await guard(); await ensureSchema();
  const id = fd.get('id') ? Number(fd.get('id')) : null;
  const title = String(fd.get('title') || '').trim(); if (!title) return;
  const label = LABELS.includes(fd.get('label')) ? fd.get('label') : 'Concept';
  const v = [title, fd.get('tagline') || '', fd.get('summary') || '', fd.get('description') || '', fd.get('problem') || '', fd.get('approach') || '', Number(fd.get('category_id')), num(fd.get('subcategory_id')), label,
    JSON.stringify(lines(fd.get('features'))), JSON.stringify(String(fd.get('technologies') || '').split(',').map((x) => x.trim()).filter(Boolean)), url(fd.get('image_url')), url(fd.get('demo_url')), url(fd.get('repo_url')), fd.get('featured') ? 1 : 0, fd.get('published') ? 1 : 0];
  if (id) {
    await q(`UPDATE projects SET title=$1,tagline=$2,summary=$3,description=$4,problem=$5,approach=$6,category_id=$7,subcategory_id=$8,label=$9,features=$10,technologies=$11,image_url=$12,demo_url=$13,repo_url=$14,featured=$15,published=$16,updated_at=now() WHERE id=$17`, [...v, id]);
  } else {
    const base = slugify(fd.get('slug') || title); let s = base, i = 2; while (await one('SELECT 1 FROM projects WHERE slug=$1', [s])) s = `${base}-${i++}`;
    const theme = JSON.stringify({ hue: Math.floor(Math.random() * 360), hue2: Math.floor(Math.random() * 360), variant: Math.floor(Math.random() * 4), dark: Math.random() < 0.4, font: 'sans', radius: 12, seed: Math.floor(Math.random() * 1e9) });
    const max = (await one('SELECT coalesce(max(sort),0)+1 n FROM projects WHERE category_id=$1', [v[6]])).n;
    await q(`INSERT INTO projects(title,tagline,summary,description,problem,approach,category_id,subcategory_id,label,features,technologies,image_url,demo_url,repo_url,featured,published,slug,theme,sort) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)`, [...v, s, theme, max]);
  }
  done(); redirect('/admin');
}
export async function deleteProject(fd) { await guard(); await q('DELETE FROM projects WHERE id=$1', [Number(fd.get('id'))]); done(); redirect('/admin'); }
export async function toggle(fd) {
  await guard(); const col = fd.get('col') === 'published' ? 'published' : 'featured';
  await q(`UPDATE projects SET ${col}=1-${col} WHERE id=$1`, [Number(fd.get('id'))]); done();
  const back = String(fd.get('back') || '/admin'); redirect(back.startsWith('/admin') ? back : '/admin');
}
export async function saveCategory(fd) {
  await guard(); const id = fd.get('id') ? Number(fd.get('id')) : null; const name = String(fd.get('name') || '').trim(); if (!name) return;
  const skill = ['demonstrated', 'developing', 'conceptual'].includes(fd.get('skill')) ? fd.get('skill') : 'developing';
  const v = [name, fd.get('blurb') || '', fd.get('visual') || 'site', skill, fd.get('active') ? 1 : 0, Number(fd.get('sort') || 0), fd.get('recommended') ? 1 : 0];
  if (id) await q('UPDATE categories SET name=$1,blurb=$2,visual=$3,skill=$4,active=$5,sort=$6,recommended=$7 WHERE id=$8', [...v, id]);
  else { const base = slugify(name); let s = base, i = 2; while (await one('SELECT 1 FROM categories WHERE slug=$1', [s])) s = `${base}-${i++}`; v[5] = v[5] || 999; await q('INSERT INTO categories(name,blurb,visual,skill,active,sort,recommended,slug) VALUES($1,$2,$3,$4,$5,$6,$7,$8)', [...v, s]); }
  done(); redirect('/admin/categories');
}
export async function addSub(fd) { await guard(); const n = String(fd.get('name') || '').trim(); if (n) await q('INSERT INTO subcategories(category_id,name,sort) VALUES($1,$2,99)', [Number(fd.get('category_id')), n]); done(); redirect('/admin/categories'); }
export async function deleteSub(fd) { await guard(); await q('DELETE FROM subcategories WHERE id=$1', [Number(fd.get('id'))]); done(); redirect('/admin/categories'); }
export async function deleteCategory(fd) {
  await guard(); const id = Number(fd.get('id'));
  if ((await one('SELECT count(*) n FROM projects WHERE category_id=$1', [id])).n === 0) await q('DELETE FROM categories WHERE id=$1', [id]); done(); redirect('/admin/categories');
}
