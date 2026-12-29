// Launched products built by Muhammad Muneeb, shown on the home page and at #/apps.
// Screens are real screenshots of each live site (captured Dec 28, 2026). Images live in public/apps/.
// link: public address of the live product. Leave it '' to show the demo without a link.
export const APPS = [
  {
    slug: 'postloom', name: 'Postloom', kind: 'SaaS web app', accent: '#1f8a6e',
    tagline: 'Turns every store product into posts, pins and SEO articles, automatically.',
    summary: 'A content autopilot for online stores. Connect a store once and Postloom writes posts and articles for each product with its real photo, price and link, then schedules them in the owner\'s voice.',
    features: ['Product feed to posts: new stock, price drops and back-in-stock items post themselves', 'Autopilot that plans from Search Console, Google News, autocomplete and competitor posts', 'SEO articles with direct answers, key takeaways and FAQs for Google and AI search', 'Approval queue and private client approval links', 'Website security checker and design check', 'English, Urdu, Roman Urdu, Hindi and Arabic', 'Installable app (PWA)'],
    tech: ['TypeScript', 'Cloudflare Pages', 'Cloudflare Workers', 'AI writing', 'Google APIs', 'PWA'],
    link: 'https://postloom-app.pages.dev/', linkLabel: 'Open Postloom',
    slides: [['postloom-1', 'Landing page: connect your store once'], ['postloom-2', 'Every product becomes a post with its photo and price'], ['postloom-3', 'Five steps: listen, decide, write, publish, learn'], ['postloom-4', 'Autopilot reads live sources and drafts the week']],
    phone: ['postloom-m', 'Phone layout']
  },
  {
    slug: 'workora', name: 'Workora', kind: 'SaaS web app', accent: '#0f7a55',
    tagline: 'One workspace for freelancers: clients, time, invoices and real earnings after fees.',
    summary: 'Built for freelancers and Fiverr or Upwork sellers. Track hours, send invoice links in any currency, see what platform fees really leave you, and let the AI writer draft proposals and reminders.',
    features: ['Dashboard with what needs you today', 'Invoices and quotes with part payments and CSV export', 'Income after Fiverr and Upwork fees, profit and hourly rate', 'Time tracking with a work balance guard', 'AI writer in 8 languages including Urdu', 'Gig doctor and Scam shield for platform sellers', 'Urdu interface and installable app'],
    tech: ['JavaScript', 'Vercel', 'Serverless API', 'Groq AI', 'PWA'],
    link: 'https://workora-green.vercel.app/?demo#dashboard', linkLabel: 'Try the live demo',
    slides: [['workora-1', 'Landing page for freelancers'], ['workora-2', 'Dashboard: what is overdue, earned and due today'], ['workora-3', 'Invoices with paid, part paid and overdue status']],
    phone: ['workora-m', 'Money page on a phone']
  },
  {
    slug: 'skarnhold', name: 'Skarnhold', kind: '3D browser game', accent: '#3a6ea5',
    tagline: 'A third-person 3D survival game: keep the promise, survive 99 days.',
    summary: 'A story-led survival game that runs in the browser. A father keeps a promise to his daughter across eight countries, with day and night, weather, building, loot and enemies. It installs as an app and plays offline after the first visit.',
    features: ['Third-person 3D world with day, night and weather', 'Eight countries to explore, from forest to desert and snow', 'Opening film and story chapters', 'Building, crafting, loot and enemies', 'Phone controls and landscape layout', 'Installs as an app and works offline'],
    tech: ['Three.js', 'WebGL', 'JavaScript', 'Motion capture animation', 'PWA', 'Supabase'],
    link: 'https://muneeb487.github.io/last-shelter/', linkLabel: 'Play Skarnhold',
    video: { src: 'skarnhold-demo.mp4', poster: 'skarnhold-poster' },
    slides: [['skarnhold-1', 'Desert base, day 9'], ['skarnhold-2', 'Snow region with shelters'], ['skarnhold-3', 'Keep the promise. Survive 99 days.']],
    phone: ['skarnhold-m', 'Phone controls']
  },
  {
    slug: 'mahir', name: 'Mahir', kind: 'Learning web app', accent: '#f59e0b',
    tagline: 'Free engineering classes with a talking teacher, diagrams and a Practice Lab.',
    summary: 'A free app to learn electrical, motors, solar and batteries, power systems, electronics, MEP and civil work. Each lesson is a short class: the teacher speaks in English or Urdu, diagrams move and quiz questions come in between.',
    features: ['54 classes across 7 subjects', 'Teacher voice in English or Urdu, text in English, Roman Urdu or Urdu', 'Notes and a quiz for every class', 'Practice Lab with site cases and practical tests', 'Calculators: motor current, cable drop, solar sizing, PF correction', 'Interactive diagrams and plain-language standards'],
    tech: ['JavaScript', 'Cloudflare Pages', 'Cloudflare D1', 'Text to speech', 'SVG animation'],
    link: 'https://mahir-app.pages.dev/', linkLabel: 'Open Mahir',
    slides: [['mahir-1', 'Home: pick a subject'], ['mahir-2', 'A class with voice, Urdu text and slides'], ['mahir-3', 'Engineering calculators with instant results']],
    phone: ['mahir-m', 'Practice Lab on a phone']
  },
  {
    slug: 'jurrat', name: 'Jurrat', kind: 'Self-growth web app', accent: '#0f766e',
    tagline: 'A free daily coach for confidence, stammering, shyness, focus and calm.',
    summary: 'Short daily missions, speaking games and a voice coach that answers out loud in English or Urdu. Progress, streaks and four-week plans keep people coming back.',
    features: ['Today page with a game, an exercise and missions', 'Voice games: fluency levels, colour focus, number recall', 'AI coach that speaks English or Urdu', 'Speak English practice, new each time', 'Progress, levels, streaks and mood check-ins', 'Four-week plans for speech, confidence, focus and calm'],
    tech: ['JavaScript', 'Cloudflare Pages', 'Workers AI', 'Web Speech', 'Microphone input'],
    link: 'https://jurrat-app.pages.dev/', linkLabel: 'Open Jurrat',
    slides: [['jurrat-1', 'Today: one game, one exercise, small missions'], ['jurrat-2', 'Voice games and practice tools'], ['jurrat-3', 'Progress, levels and the weekly chart']],
    phone: ['jurrat-m', 'Today on a phone']
  },
  {
    slug: 'oneflow-ai', name: 'Oneflow AI', kind: 'SaaS web app', accent: '#0f766e',
    tagline: 'Requests, approvals and AI answers that cite the exact page.',
    summary: 'An operating workspace for teams: raise, route, approve and resolve requests, run projects, a sales pipeline, invoices and expenses, with AI that answers only from the organization\'s own documents.',
    features: ['Requests with routing, approvals and a full history', 'Projects, sales pipeline, invoices, expenses and assets', 'Document Q&A with citations to the page', 'Roles, departments and permissions', 'Separate data for every organization', 'Audit log of every change'],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Postgres (Neon)', 'Drizzle ORM', 'Vercel', 'Groq AI'],
    link: 'https://oneflow-ai.vercel.app/', linkLabel: 'Open Oneflow AI',
    slides: [['oneflow-1', 'Landing page with a week of requests'], ['oneflow-2', 'Request timeline: submitted to resolved'], ['oneflow-3', 'AI answers that show their sources']]
  },
  {
    slug: 'ah-and-brothers', name: 'AH & Brothers', kind: 'E-commerce website', accent: '#c2410c',
    tagline: 'Kitchenware store for a Wazirabad maker, with retail and wholesale prices.',
    summary: 'A full store built on Blogger for a kitchen accessories manufacturer and wholesaler. Shoppers switch between retail and wholesale rates, add to cart, pay cash on delivery and track orders, in English or Urdu.',
    features: ['Retail and wholesale price switch', 'Catalogue with filters, search, sorting and quick view', 'Cart, cash on delivery and order tracking', 'English and Urdu, light and dark theme', '3D kitchen showroom', 'SEO pages, FAQ and WhatsApp ordering'],
    tech: ['Blogger', 'JavaScript', 'HTML and CSS', 'WebGL', 'Structured data SEO'],
    link: 'https://ah-and-brothers.blogspot.com/', linkLabel: 'Visit the store',
    slides: [['ahb-1', 'Home page with offers and categories'], ['ahb-2', 'Shop with filters, discounts and stock']],
    phone: ['ahb-m', 'Store on a phone']
  },
  {
    slug: 'the-finance-ledger', name: 'The Finance Ledger', kind: 'Blog and free tools', accent: '#0f5f4a',
    tagline: 'Money guides and free calculators for freelancers and small businesses.',
    summary: 'A finance blog with five free tools that run in the browser: VAT, invoices, profit margin, hourly rate and self-employed tax set-asides, plus plain-English guides.',
    features: ['VAT calculator with UK and EU rates', 'Free invoice generator with PDF', 'Profit margin and hourly rate calculators', 'Self-employed tax set-aside estimate', 'Guides on invoicing, bookkeeping and time tracking'],
    tech: ['Blogger', 'JavaScript', 'SEO'],
    link: 'https://financeledger-guide.blogspot.com/', linkLabel: 'Visit the blog',
    slides: [['ledger-1', 'Home with a quick VAT check'], ['ledger-2', 'Five free finance tools']]
  }
];
