// Real, working projects (label "Live Demo"). Run `npm run seed:real` to upsert them.
// demo_url may be a path on this site (/demos/...) or an https URL.
export const REAL = [
  {
    slug: 'pipeline-crm', title: 'Pipeline CRM', category: 'saas-web-applications', subcategory: 'CRM systems',
    tagline: 'Drag-and-drop sales pipeline with contacts, search and insights',
    summary: 'A working CRM you can use right now: add deals, drag them between stages, sort contacts and export to CSV.',
    description: 'Pipeline CRM is a fully working single-page web application. It has a five-stage kanban board with drag and drop, a sortable contacts table, live search and stage filtering, an insights view with value by stage, KPI cards that update as deals move, and CSV export. It ships with 22 fictional deals so there is something to explore immediately. Everything runs in the browser and is saved to localStorage, so no data leaves your device.',
    problem: 'Small sales teams often track deals in spreadsheets, which hides what is stuck and what is worth the most.',
    approach: 'Plain JavaScript with no framework to keep it fast, accessible through native dialog, form and table elements, and tested with automated browser checks for add, edit, delete, search and drag and drop.',
    features: ['Kanban pipeline with HTML5 drag and drop', 'Add, edit and delete deals in a native dialog', 'Sortable contacts table', 'Live search and stage filter', 'KPI cards for open pipeline, won value and win share', 'Insights view with value by stage', 'CSV export of all deals', 'Saved in the browser, with one-click reset to sample data', 'Dark and light mode that follows the system'],
    technologies: ['JavaScript (ES2022)', 'HTML5 Drag and Drop', 'CSS Grid', 'localStorage', 'Playwright (testing)'],
    demo_url: '/demos/pipeline-crm/index.html', repo_url: 'https://github.com/Muneeb487/portfolio-site/tree/main/public/demos/pipeline-crm',
  },
];
