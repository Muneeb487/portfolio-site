import Link from 'next/link';
import { listProjects, listCategories, stats } from '@/lib/db.mjs';
import ProjectCard from '@/components/ProjectCard';
export const dynamic = 'force-dynamic';
export default async function Home() {
  const s = await stats(), cats = await listCategories(), feat = (await listProjects({ featured: true })).rows.slice(0, 12);
  return (<>
    <section className="hero">
      <span className="tag concept">Concepts &amp; simulated demos</span>
      <h1 style={{ marginTop: 12 }}>Data, software and engineering solutions, shown as working ideas.</h1>
      <p>A searchable library of {s.projects} original portfolio projects across {s.categories} service areas. Each one is clearly labelled: working Live Demos you can open and use come first, then design concepts and simulated demos built with sample data.</p>
      <div className="row"><Link href="/projects" className="btn">Browse all projects</Link><Link href="/about" className="btn alt">What I offer</Link></div>
      <div className="stats"><div><b>{s.projects}</b>projects</div><div><b>{s.categories}</b>categories</div><div><b>{s.live}</b>live demos</div><div><b>{s.concept}</b>concepts</div><div><b>{s.projects - s.concept - s.live}</b>simulated demos</div></div>
    </section>
    <h2>Featured projects</h2>
    <div className="grid">{feat.map((p, i) => <ProjectCard key={p.slug} p={p} priority={i < 3} />)}</div>
    <h2>Browse by category</h2>
    <div className="grid">{cats.map((c) => (
      <Link key={c.slug} href={`/projects?category=${c.slug}`} className="card" prefetch={false}><div className="b"><h3>{c.name}</h3><p>{c.blurb}</p><p style={{ marginTop: 'auto' }}>{c.count} projects</p></div></Link>
    ))}</div>
  </>);
}
