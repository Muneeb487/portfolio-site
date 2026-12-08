import { redirect, notFound } from 'next/navigation';
import { isAdmin } from '@/lib/auth.mjs';
import { getProjectById, listCategories, q as sql } from '@/lib/db.mjs';
import { saveProject } from '../../actions';
export const dynamic = 'force-dynamic';
export default async function Edit({ params }) {
  if (!(await isAdmin())) redirect('/admin');
  const { id } = await params; const isNew = id === 'new';
  const p = isNew ? { label: 'Concept', features: [], technologies: [], published: 1, featured: 0, category_id: 0 } : await getProjectById(Number(id));
  if (!p) notFound();
  const cats = await listCategories({ all: true }); const subs = await sql('SELECT s.*,c.name cname FROM subcategories s JOIN categories c ON c.id=s.category_id ORDER BY c.sort,s.sort');
  const cid = isNew ? cats[0]?.id : p.category_id;
  const T = ({ n, l, v, rows }) => (<><label htmlFor={n}>{l}</label>{rows ? <textarea id={n} name={n} defaultValue={v} rows={rows} /> : <input id={n} name={n} defaultValue={v} style={{ width: '100%' }} />}</>);
  return (<form action={saveProject} className="panel" style={{ margin: '28px 0' }}>
    <h1 style={{ fontSize: '1.6rem' }}>{isNew ? 'New project' : `Edit ${p.title}`}</h1>
    {!isNew && <input type="hidden" name="id" value={p.id} />}
    <T n="title" l="Title (unique name)" v={p.title} /><T n="tagline" l="Tagline" v={p.tagline} /><T n="summary" l="Card summary" v={p.summary} rows={2} />
    <T n="description" l="Description" v={p.description} rows={5} /><T n="problem" l="Problem" v={p.problem} rows={2} /><T n="approach" l="Approach" v={p.approach} rows={2} />
    <div className="two"><div><label htmlFor="category_id">Category</label><select id="category_id" name="category_id" defaultValue={cid}>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
      <div><label htmlFor="subcategory_id">Subcategory</label><select id="subcategory_id" name="subcategory_id" defaultValue={p.subcategory_id || ''}><option value="">None</option>{subs.map((s) => <option key={s.id} value={s.id}>{s.cname} › {s.name}</option>)}</select></div></div>
    <label htmlFor="label">Honest label</label><select id="label" name="label" defaultValue={p.label}><option>Concept</option><option>Simulated Demo</option><option>Live Demo</option></select>
    <T n="features" l="Features (one per line)" v={(p.features || []).join('\n')} rows={6} /><T n="technologies" l="Technologies (comma separated)" v={(p.technologies || []).join(', ')} />
    <T n="image_url" l="Image URL (https://… or leave blank to use the generated mockup)" v={p.image_url} />
    <T n="demo_url" l="Live demo URL (https://…)" v={p.demo_url} /><T n="repo_url" l="Source code URL (https://…)" v={p.repo_url} />
    <div className="row" style={{ margin: '14px 0' }}><label><input type="checkbox" name="published" defaultChecked={!!p.published} /> Published</label><label><input type="checkbox" name="featured" defaultChecked={!!p.featured} /> Featured</label></div>
    <div className="row"><button className="btn">Save</button><a className="btn alt" href="/admin">Cancel</a></div></form>);
}
