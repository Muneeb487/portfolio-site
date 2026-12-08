import { ANALYSIS, RECOMMENDED, SOURCE_NOTE } from '@/lib/skills.mjs';
import { listCategories } from '@/lib/db.mjs';
import Link from 'next/link';
export const metadata = { title: 'Skills and services' };
export const dynamic = 'force-dynamic';
export default async function About() {
  const cats = await listCategories();
  return (<>
    <section className="hero"><h1>Skills and services</h1><p>An honest map of what this portfolio shows. Each category is tagged with how much of it is proven experience versus practice or concept work.</p></section>
    <div className="note">{SOURCE_NOTE}</div>
    <p><span className="lvl demonstrated">demonstrated</span> backed by work or qualifications &nbsp; <span className="lvl developing">developing</span> offered, with practice builds &nbsp; <span className="lvl conceptual">conceptual</span> showcase only</p>
    <div className="two">{ANALYSIS.map((a) => (
      <div className="panel" key={a.n}><h3>{a.n}. {a.title}</h3>
        <ul className="f">{a.items.map(([t, l]) => <li key={t}>{t} <span className={'lvl ' + l}>{l}</span></li>)}</ul></div>))}</div>
    <h2>Recommended extra categories</h2>
    <ul className="f">{RECOMMENDED.map(([t, w]) => <li key={t}><b>{t}</b>: {w}</li>)}</ul>
    <h2>All categories</h2>
    <table><thead><tr><th>Category</th><th>Experience level</th><th>Projects</th></tr></thead><tbody>
      {cats.map((c) => <tr key={c.slug}><td><Link href={`/projects?category=${c.slug}`}>{c.name}</Link>{c.recommended ? ' ★' : ''}</td><td><span className={'lvl ' + c.skill}>{c.skill}</span></td><td>{c.count}</td></tr>)}
    </tbody></table>
    <p style={{ color: 'var(--muted)' }}>★ recommended addition. New categories and subcategories can be added from the admin dashboard.</p>
  </>);
}
