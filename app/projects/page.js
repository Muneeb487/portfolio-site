import Link from 'next/link';
import { listProjects, listCategories, getCategory, listSubs } from '@/lib/db.mjs';
import ProjectCard from '@/components/ProjectCard';
import Pager from '@/components/Pager';
export const metadata = { title: 'All projects' };
export default async function Projects({ searchParams }) {
  const sp = await searchParams;
  const q = (sp.q || '').toString().slice(0, 80), category = sp.category || '', sub = sp.sub || '', label = sp.label || '', page = Math.max(1, parseInt(sp.page) || 1);
  const res = await listProjects({ q, category, sub, label, page });
  const cats = await listCategories(), cat = category ? await getCategory(category) : null, subs = cat ? await listSubs(cat.id) : [];
  const base = new URLSearchParams(); if (q) base.set('q', q); if (category) base.set('category', category); if (sub) base.set('sub', sub); if (label) base.set('label', label);
  const chip = (k, v) => { const u = new URLSearchParams(base); if (v) u.set(k, v); else u.delete(k); if (k === 'category') u.delete('sub'); return '/projects?' + u.toString(); };
  return (<>
    <h1 style={{ marginTop: 32, fontSize: '2rem' }}>{cat ? cat.name : 'All projects'}</h1>
    {cat && <p style={{ color: 'var(--muted)' }}>{cat.blurb}</p>}
    <form className="filters" action="/projects" role="search">
      <input type="search" name="q" defaultValue={q} placeholder="Search by name, technology, feature…" aria-label="Search projects" />
      <select name="category" defaultValue={category} aria-label="Category"><option value="">All categories</option>{cats.map((c) => <option key={c.slug} value={c.slug}>{c.name} ({c.count})</option>)}</select>
      <select name="label" defaultValue={label} aria-label="Type"><option value="">Concept + demo</option><option>Concept</option><option>Live Demo</option><option>Simulated Demo</option></select>
      <button className="btn">Search</button>{(q || category || label || sub) && <Link href="/projects" className="btn alt">Clear</Link>}
    </form>
    {subs.length > 0 && <div className="chips" style={{ marginBottom: 14 }}><Link className={'chip' + (!sub ? ' on' : '')} href={chip('sub', '')}>All</Link>{subs.map((s) => <Link key={s.id} className={'chip' + (sub === s.name ? ' on' : '')} href={chip('sub', s.name)}>{s.name}</Link>)}</div>}
    <p style={{ color: 'var(--muted)' }}>{res.total} project{res.total === 1 ? '' : 's'}{res.pages > 1 ? ` · page ${res.page} of ${res.pages}` : ''}</p>
    {res.rows.length ? <div className="grid">{res.rows.map((p, i) => <ProjectCard key={p.slug} p={p} priority={i < 3} />)}</div> : <div className="panel">No projects match. Try fewer words or clear the filters.</div>}
    <Pager page={res.page} pages={res.pages} base={base} />
  </>);
}
