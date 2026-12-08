import { getProject } from '@/lib/db.mjs';
import { renderMockup } from '@/lib/mockup.mjs';
export async function GET(_req, { params }) {
  const { slug } = await params;
  const p = await getProject(slug.replace(/\.svg$/, ''));
  if (!p) return new Response('Not found', { status: 404 });
  return new Response(renderMockup(p), { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' } });
}
