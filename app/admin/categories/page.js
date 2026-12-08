import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth.mjs';
import { listCategories, listSubs } from '@/lib/db.mjs';
import { saveCategory, addSub, deleteSub, deleteCategory } from '../actions';
import { CATEGORIES } from '@/lib/catalog.mjs';
export const dynamic = 'force-dynamic';
const VISUALS = [...new Set(CATEGORIES.map((c) => c.visual))];
function CatForm({ c }) {
  return (<form action={saveCategory} className="two" style={{ gap: 8 }}>
    {c && <input type="hidden" name="id" value={c.id} />}
    <div><label>Name</label><input name="name" defaultValue={c?.name} required style={{ width: '100%' }} /></div>
    <div><label>Short description</label><input name="blurb" defaultValue={c?.blurb} style={{ width: '100%' }} /></div>
    <div><label>Mockup style</label><select name="visual" defaultValue={c?.visual || 'site'}>{VISUALS.map((v) => <option key={v}>{v}</option>)}</select></div>
    <div><label>Experience level</label><select name="skill" defaultValue={c?.skill || 'developing'}><option>demonstrated</option><option>developing</option><option>conceptual</option></select></div>
    <div><label>Sort order</label><input type="number" name="sort" defaultValue={c?.sort ?? 999} /></div>
    <div className="row"><label><input type="checkbox" name="active" defaultChecked={c ? !!c.active : true} /> Visible</label><label><input type="checkbox" name="recommended" defaultChecked={!!c?.recommended} /> Recommended</label><button className="btn sm">{c ? 'Save' : 'Add category'}</button></div></form>);
}
export default async function Cats() {
  if (!(await isAdmin())) redirect('/admin');
  const cats = await listCategories({ all: true });
  const subsBy = Object.fromEntries(await Promise.all(cats.map(async (c) => [c.id, await listSubs(c.id)])));
  return (<><p style={{ marginTop: 24 }}><a href="/admin">← Back</a></p><h1 style={{ fontSize: '1.8rem' }}>Categories and subcategories</h1>
    <div className="panel" style={{ marginBottom: 20 }}><h3>Add a new category</h3><CatForm /></div>
    {cats.map((c) => (<details key={c.id} className="panel" style={{ marginBottom: 12 }}><summary><b>{c.name}</b> · {c.count} projects</summary>
      <CatForm c={c} />
      <h3 style={{ marginTop: 16 }}>Subcategories</h3><div className="chips">{subsBy[c.id].map((s) => (<form key={s.id} action={deleteSub} className="chip">{s.name} <input type="hidden" name="id" value={s.id} /><button aria-label={`Remove ${s.name}`} style={{ border: 0, background: 'none', cursor: 'pointer', color: '#dc2626' }}>×</button></form>))}</div>
      <form action={addSub} className="row" style={{ marginTop: 10 }}><input type="hidden" name="category_id" value={c.id} /><input name="name" placeholder="New subcategory" required /><button className="btn sm alt">Add</button></form>
      {c.count === 0 && <form action={deleteCategory} style={{ marginTop: 10 }}><input type="hidden" name="id" value={c.id} /><button className="btn sm danger">Delete empty category</button></form>}</details>))}</>);
}
