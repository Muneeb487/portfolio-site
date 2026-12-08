# Portfolio (Next.js + Postgres, deploys free on Vercel)

580 seeded projects in 29 categories, managed from `/admin`. Label types: Concept, Simulated Demo, Live Demo (with demo and source links).

## Deploy on Vercel (free)
1. Create a free Postgres database at neon.tech (or Supabase). Copy its connection string.
2. Push this folder to a GitHub repo and import it at vercel.com/new (framework: Next.js).
3. In Vercel > Settings > Environment Variables add `DATABASE_URL`, `ADMIN_PASSWORD`, `SESSION_SECRET` (see `.env.example`). Admin sign-in is disabled on Vercel until `ADMIN_PASSWORD` is set.
4. Seed once from your computer: `npm install && DATABASE_URL="<same string>" npm run seed && DATABASE_URL="<same string>" npm run seed:real` (`seed:reset` wipes and reseeds; `seed:real` adds the working Live Demo projects).
5. Redeploy. Open `/admin` to add, edit, feature or remove projects.

## Local
`DATABASE_URL=postgres://... npm run seed && npm run dev`

## Notes
- Images are generated SVG mockups served from `/img/[slug]`, or set an https image URL per project in admin (no file uploads on Vercel).
- Every project must stay honestly labelled. Use "Live Demo" only for apps that really run at the demo link.
