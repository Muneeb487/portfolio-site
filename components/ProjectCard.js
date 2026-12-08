import Link from 'next/link';
export function imgSrc(p) { return p.image_url || `/img/${p.slug}`; }
export function LabelTag({ label }) { return <span className={'tag ' + (label === 'Concept' ? 'concept' : label === 'Live Demo' ? 'live' : 'demo')}>{label}</span>; }
export default function ProjectCard({ p, priority = false }) {
  return (
    <Link href={`/project/${p.slug}`} className="card" prefetch={false}>
      <img src={imgSrc(p)} alt={`${p.title} ${p.label.toLowerCase()} mockup`} width="800" height="500" loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'auto'} />
      <div className="b">
        <div className="row"><LabelTag label={p.label} />{p.featured ? <span className="tag star">Featured</span> : null}</div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <p style={{ marginTop: 'auto', fontSize: '.8rem' }}>{p.category_name}{p.subcategory ? ` · ${p.subcategory}` : ''}</p>
      </div>
    </Link>
  );
}
