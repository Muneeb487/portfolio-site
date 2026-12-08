import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, related } from '@/lib/db.mjs';
import ProjectCard, { imgSrc, LabelTag } from '@/components/ProjectCard';
export const revalidate = 600;
export async function generateMetadata({ params }) { const p = await getProject((await params).slug); return p ? { title: p.title, description: p.summary, openGraph: { images: [imgSrc(p)] } } : {}; }
export default async function Detail({ params }) {
  const p = await getProject((await params).slug);
  if (!p || !p.published) notFound();
  const rel = await related(p);
  const what = p.label === 'Live Demo' ? 'This is a working application you can open and use. It runs on sample data only; it is not a client deployment.' : p.label === 'Concept' ? 'This is a design concept. It shows how the idea could look and work; it has not been built for or deployed to a real client.' : 'This is a simulated demonstration built with sample data. Names, figures and records are fictional and nothing here is a live deployment.';
  return (<>
    <p style={{ marginTop: 28, fontSize: '.9rem', color: 'var(--muted)' }}><Link href="/projects">Projects</Link> › <Link href={`/projects?category=${p.category_slug}`}>{p.category_name}</Link>{p.subcategory ? <> › <Link href={`/projects?category=${p.category_slug}&sub=${encodeURIComponent(p.subcategory)}`}>{p.subcategory}</Link></> : null}</p>
    <div className="row"><LabelTag label={p.label} />{p.featured ? <span className="tag star">Featured</span> : null}</div>
    <h1 style={{ marginTop: 10, fontSize: '2.4rem' }}>{p.title}</h1>
    <p style={{ color: 'var(--muted)', fontSize: '1.1rem', marginTop: 0 }}>{p.tagline}</p>
    <div className="detail">
      <div><img className="hero-img" src={imgSrc(p)} alt={`${p.title} ${p.label.toLowerCase()} mockup`} width="800" height="500" fetchPriority="high" />
        <h2>Overview</h2><p>{p.description}</p>
        {p.problem && <><h2>The problem it explores</h2><p>{p.problem}</p></>}
        {p.approach && <><h2>Approach</h2><p>{p.approach}</p></>}
      </div>
      <aside>
        <div className="note"><b>{p.label}.</b> {what}</div>
        {p.demo_url && <p><a className="btn" href={p.demo_url} target="_blank" rel="noopener">Open live demo ↗</a> {p.repo_url && <a className="btn alt" href={p.repo_url} target="_blank" rel="noopener">Source code</a>}</p>}
        <h3>Key features</h3><ul className="f">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <h3 style={{ marginTop: 18 }}>Technologies</h3><div className="chips" style={{ marginTop: 8 }}>{p.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="panel" style={{ marginTop: 18 }}><b>Like this?</b><p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>I can adapt a similar solution to a real brief. <Link href="/about" style={{ color: 'var(--brand)' }}>See services</Link></p></div>
      </aside>
    </div>
    {rel.length > 0 && <><h2>More in {p.category_name}</h2><div className="grid">{rel.map((r) => <ProjectCard key={r.slug} p={r} />)}</div></>}
  </>);
}
