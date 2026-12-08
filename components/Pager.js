import Link from 'next/link';
export default function Pager({ page, pages, base }) {
  if (pages <= 1) return null;
  const href = (n) => { const u = new URLSearchParams(base); if (n > 1) u.set('page', n); else u.delete('page'); const s = u.toString(); return '/projects' + (s ? '?' + s : ''); };
  const nums = new Set([1, pages, page, page - 1, page + 1, page - 2, page + 2].filter((n) => n >= 1 && n <= pages));
  const arr = [...nums].sort((a, b) => a - b); const out = []; let prev = 0;
  for (const n of arr) { if (n - prev > 1) out.push(<span key={'g' + n}>…</span>); out.push(n === page ? <span key={n} className="cur" aria-current="page">{n}</span> : <Link key={n} href={href(n)}>{n}</Link>); prev = n; }
  return <nav className="pager" aria-label="Pagination">{page > 1 && <Link href={href(page - 1)}>← Prev</Link>}{out}{page < pages && <Link href={href(page + 1)}>Next →</Link>}</nav>;
}
