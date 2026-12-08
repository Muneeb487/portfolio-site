import Link from 'next/link';
import { isAdmin, usingDefaultPassword } from '@/lib/auth.mjs';
import { listProjects, listCategories } from '@/lib/db.mjs';
import LoginForm from '@/components/LoginForm';
import { logout, toggle, deleteProject } from './actions';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false } };
export default async function Admin({ searchParams }) {
  if (!(await isAdmin())) return <LoginForm warn={usingDefaultPassword()} />;
  const sp = await searchParams; const q = sp.q || '', category = sp.category || '', page = Math.max(1, parseInt(sp.page) || 1);
  const res = await listProjects({ q, category, page, includeDrafts: true }); const cats = await listCategories({ all: true });
  const back = `/admin?${new URLSearchParams({ ...(q && { q }), ...(category && { category }), ...(page > 1 && { page }) })}`;
  const pg = (n) => `/admin?${new URLSearchParams({ ...(q && { q }), ...(category && { category }), page: n })}`;
  return (<>
    <div className="row" style={{ margin: '28px 0 8px' }}><h1 style={{ fontSize: '1.8rem', margin: 0 }}>Admin dashboard</h1>
      <Link className="btn sm" href="/admin/project/new">+ New project</Link><Link className="btn sm alt" href="/admin/categories">Categories</Link>
      <form action={logout} style={{ marginLeft: 'auto' }}><button className="btn sm alt">Sign out</button></form></div>
    {usingDefaultPassword() && <p className="err">Default password in use. Set ADMIN_PASSWORD before going live.</p>}
    <form className="filters"><input type="search" name="q" defaultValue={q} placeholder="Search projects" /><select name="category" defaultValue={category}><option value="">All categories</option>{cats.map((c) => <option key={c.slug} value={c.slug}>{c.name} ({c.count})</option>)}</select><button className="btn sm">Filter</button></form>
    <p style={{ color: 'var(--muted)' }}>{res.total} projects · page {res.page}/{res.pages}</p>
    <table><thead><tr><th>Project</th><th>Category</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {res.rows.map((p) => (<tr key={p.id}><td><Link href={`/admin/project/${p.id}`}><b>{p.title}</b></Link><br /><small style={{ color: 'var(--muted)' }}>{p.subcategory}</small></td><td>{p.category_name}</td><td>{p.label}</td>
        <td>{p.published ? <span className="ok">Live</span> : 'Draft'}{p.featured ? ' · ★' : ''}</td>
        <td><div className="row">
          <form action={toggle}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="col" value="featured" /><input type="hidden" name="back" value={back} /><button className="btn sm alt">{p.featured ? 'Unfeature' : 'Feature'}</button></form>
          <form action={toggle}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="col" value="published" /><input type="hidden" name="back" value={back} /><button className="btn sm alt">{p.published ? 'Unpublish' : 'Publish'}</button></form>
          <Link className="btn sm alt" href={`/admin/project/${p.id}`}>Edit</Link>
          <form action={deleteProject}><input type="hidden" name="id" value={p.id} /><button className="btn sm danger">Delete</button></form></div></td></tr>))}
    </tbody></table>
    <div className="pager">{res.page > 1 && <Link href={pg(res.page - 1)}>← Prev</Link>}{res.page < res.pages && <Link href={pg(res.page + 1)}>Next →</Link>}</div>
  </>);
}
