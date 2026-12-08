// Seed catalog: categories, subcategories, and the vocabulary pools used to
// generate varied demo projects. After seeding, everything lives in SQLite and is
// edited from /admin. This file is only read by scripts/seed.mjs and the preview build.
//
// skill: how this category relates to the owner's actual background
//   "demonstrated" = backed by stated work experience / qualifications
//   "developing"   = actively offered or learning, portfolio pieces are practice builds
//   "conceptual"   = showcase concepts only; not claimed as professional experience
// visual: which mockup renderer draws the project's preview image

export const CATEGORIES = [
  {
    name: 'Website Design and Development', slug: 'website-development', visual: 'site', skill: 'developing',
    blurb: 'Responsive, fast websites for companies, agencies and professionals.',
    subs: ['Corporate websites', 'Business websites', 'Agency websites', 'Personal portfolio websites', 'Landing pages', 'Professional service websites'],
    tech: ['Next.js', 'React', 'Astro', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Framer Motion', 'Sanity CMS', 'Vercel', 'Figma'],
    features: ['Responsive layout tuned for mobile first', 'Service pages with structured data', 'Contact form with spam protection', 'Team and leadership profiles', 'Case-study style content sections', 'Blog with category archive', 'Multi-language content switcher', 'Accessible navigation with skip links', 'Animated hero with reduced-motion fallback', 'Downloadable company profile PDF', 'Careers page with role listings', 'Google Maps office locator', 'Newsletter sign-up block', 'Dark and light theme toggle'],
  },
  {
    name: 'E-commerce Development', slug: 'ecommerce-development', visual: 'shop', skill: 'developing',
    blurb: 'Online stores and marketplaces with catalogues, carts and checkout flows.',
    subs: ['Fashion stores', 'Electronics stores', 'Furniture stores', 'Beauty and skincare stores', 'Grocery platforms', 'Multi-vendor marketplaces', 'Custom online stores'],
    tech: ['Shopify', 'Next.js Commerce', 'Medusa.js', 'Stripe', 'PostgreSQL', 'Algolia', 'React', 'Tailwind CSS', 'Cloudinary', 'Redis'],
    features: ['Faceted product filtering', 'Variant picker for size and colour', 'Persistent cart across devices', 'One-page checkout flow', 'Wishlist and recently viewed items', 'Product quick-view modal', 'Stock level indicators', 'Discount code engine', 'Order tracking timeline', 'Vendor onboarding workflow', 'Product reviews module (placeholder data)', 'Bundle and upsell suggestions', 'Delivery slot selector', 'Multi-currency price display'],
  },
  {
    name: 'SaaS Platforms and Web Applications', slug: 'saas-web-applications', visual: 'dashboard', skill: 'developing',
    blurb: 'Multi-user business applications with roles, data tables and workflows.',
    subs: ['CRM systems', 'ERP platforms', 'Project management systems', 'Subscription management platforms', 'Business analytics systems', 'Inventory management systems', 'Client portals'],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Prisma', 'tRPC', 'Redis', 'Docker', 'Auth.js', 'Chart.js', 'TypeScript'],
    features: ['Role-based access control', 'Kanban and list views', 'Audit log of record changes', 'CSV import and export', 'Saved filters and custom views', 'In-app notifications', 'Team workspaces', 'Activity timeline per record', 'Usage-based plan limits', 'REST API for integrations', 'Bulk edit actions', 'Configurable pipeline stages', 'File attachments per record', 'Keyboard shortcuts palette'],
  },
  {
    name: 'Cybersecurity and Website Security', slug: 'cybersecurity', visual: 'terminal', skill: 'conceptual',
    blurb: 'Defensive security tooling demos: scanners, monitoring and reporting.',
    subs: ['Website vulnerability scanners', 'Security monitoring dashboards', 'Security audit platforms', 'SSL and security header analysis tools', 'Malware detection demonstrations', 'Website risk assessment systems', 'Security reporting platforms'],
    tech: ['Python', 'FastAPI', 'OWASP ZAP API', 'Nmap', 'Elasticsearch', 'Grafana', 'React', 'PostgreSQL', 'YARA', 'Docker'],
    features: ['TLS certificate and cipher check', 'HTTP security header grading', 'OWASP Top 10 checklist mapping', 'Severity-ranked findings list', 'Scheduled re-scan jobs', 'PDF audit report export', 'Event timeline with alert levels', 'Asset inventory register', 'Remediation guidance per finding', 'Risk score trend chart', 'Login anomaly simulation', 'Signature-based file scan demo', 'Compliance control matrix', 'Scan scope and consent confirmation step'],
  },
  {
    name: 'SEO and Search Engine Optimisation', slug: 'seo', visual: 'seo', skill: 'developing',
    blurb: 'Audit tools, keyword research and reporting dashboards for organic growth.',
    subs: ['Technical SEO audits', 'Keyword research dashboards', 'Competitor analysis tools', 'Website SEO optimisation', 'On-page SEO projects', 'SEO reporting dashboards', 'Local SEO projects'],
    tech: ['Google Search Console API', 'Python', 'Screaming Frog exports', 'Looker Studio', 'Next.js', 'PostgreSQL', 'Lighthouse CI', 'Schema.org', 'Power BI'],
    features: ['Crawl depth and orphan page report', 'Title and meta length checker', 'Keyword clustering by intent', 'SERP feature tracker', 'Internal link graph', 'Schema markup validator', 'Content gap analysis view', 'Google Business Profile checklist', 'Monthly SEO report template', 'Canonical and redirect chain audit', 'Page speed opportunities list', 'Ranking trend chart (sample data)', 'XML sitemap generator', 'Local citation consistency table'],
  },
  {
    name: 'UI/UX Design and Creative Interfaces', slug: 'ui-ux-design', visual: 'design', skill: 'developing',
    blurb: 'Interface concepts, design systems and clickable prototypes.',
    subs: ['Dashboard interfaces', 'Mobile application designs', 'SaaS interface designs', 'Website redesigns', 'E-commerce UI/UX', 'Design systems', 'Interactive prototypes'],
    tech: ['Figma', 'FigJam', 'Storybook', 'React', 'Tailwind CSS', 'Framer', 'Adobe XD', 'Lottie', 'Radix UI'],
    features: ['User journey map', 'Low and high fidelity wireframes', 'Component library with variants', 'Colour and type token set', 'Accessibility contrast audit', 'Clickable prototype flows', 'Empty, loading and error states', 'Responsive breakpoint specs', 'Micro-interaction annotations', 'Before and after redesign comparison', 'Icon set in a consistent grid', 'Onboarding flow screens', 'Usability test script', 'Developer hand-off notes'],
  },
  {
    name: 'AI Development and Integration', slug: 'ai-development', visual: 'chat', skill: 'conceptual',
    blurb: 'Chatbots, retrieval search and document intelligence built on LLM APIs.',
    subs: ['AI chatbots', 'AI customer support systems', 'AI content generation tools', 'AI recommendation systems', 'AI-powered business dashboards', 'Document processing systems', 'Intelligent search platforms'],
    tech: ['Python', 'Claude API', 'LangChain', 'pgvector', 'FastAPI', 'Next.js', 'OCR (Tesseract)', 'scikit-learn', 'Redis', 'Pinecone'],
    features: ['Retrieval-augmented answers with sources', 'Conversation history and handoff', 'Prompt templates library', 'Document upload and chunking', 'Answer feedback buttons', 'Guardrails for off-topic questions', 'Invoice and form field extraction', 'Semantic search over documents', 'Recommendation scoring panel', 'Usage and token cost tracking', 'Tone and length controls', 'Human review queue', 'Multilingual replies', 'Natural-language chart queries'],
  },
  {
    name: 'Business Automation and Workflow Development', slug: 'business-automation', visual: 'flow', skill: 'developing',
    blurb: 'No-code and scripted workflows that remove repetitive admin work.',
    subs: ['CRM automation', 'Email automation', 'Lead management automation', 'Invoice automation', 'Data processing automation', 'Business workflow systems', 'Reporting automation'],
    tech: ['Zapier', 'Make', 'n8n', 'Python', 'Google Apps Script', 'Power Automate', 'Airtable', 'HubSpot API', 'Google Sheets'],
    features: ['Trigger-based workflow builder', 'Lead routing by territory', 'Automatic follow-up sequences', 'Invoice generation from orders', 'Approval steps with reminders', 'Error alerts to Slack or email', 'Data deduplication step', 'Scheduled report delivery', 'Form to CRM sync', 'Retry and failure log', 'Document generation from templates', 'Status dashboard of runs', 'Webhook listener', 'Field mapping editor'],
  },
  {
    name: 'Mobile Application Development', slug: 'mobile-apps', visual: 'mobile', skill: 'developing',
    blurb: 'Cross-platform mobile apps for business, commerce and productivity.',
    subs: ['Business applications', 'E-commerce applications', 'Productivity applications', 'Finance applications', 'Booking applications', 'Customer service applications', 'Mobile dashboards'],
    tech: ['Flutter', 'React Native', 'Expo', 'Firebase', 'Supabase', 'Dart', 'TypeScript', 'SQLite', 'OneSignal'],
    features: ['Biometric sign-in', 'Offline mode with sync', 'Push notifications', 'Bottom tab navigation', 'In-app chat', 'QR code scanner', 'Dark mode', 'Calendar booking picker', 'Spending categories and charts', 'Profile and settings screens', 'Order history', 'Home-screen widgets concept', 'Onboarding carousel', 'Support ticket submission'],
  },
  {
    name: 'Data Analytics and Business Intelligence', slug: 'data-analytics-bi', visual: 'dashboard', skill: 'demonstrated',
    blurb: 'Power BI style dashboards, KPI reporting and statistical analysis.',
    subs: ['Interactive analytics dashboards', 'Sales performance dashboards', 'Financial reporting systems', 'Customer behaviour analytics', 'Business intelligence platforms', 'Data visualisation projects', 'Predictive analytics demonstrations'],
    tech: ['Power BI', 'DAX', 'Power Query', 'Excel', 'SQL', 'Python (pandas)', 'SPSS', 'Tableau', 'Looker Studio'],
    features: ['KPI cards with period comparison', 'Drill-through to transaction level', 'Row-level security by region', 'Star-schema data model', 'Dynamic date slicers', 'Cohort retention matrix', 'Variance against budget', 'Top-N and Pareto analysis', 'Forecast with confidence band', 'Automated data refresh', 'Mobile report layout', 'Bookmark-driven storytelling', 'Customer segmentation (RFM)', 'Exportable summary page'],
  },
  {
    name: 'Graphic Design and Branding', slug: 'graphic-design-branding', visual: 'brand', skill: 'developing',
    blurb: 'Identity systems, logos, social creatives and brand guidelines.',
    subs: ['Brand identity design', 'Logo design', 'Social media graphics', 'Marketing creatives', 'Business presentations', 'Brand guidelines', 'Advertising campaigns'],
    tech: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Canva', 'Adobe InDesign', 'PowerPoint', 'Affinity Designer'],
    features: ['Primary and secondary logo lockups', 'Colour palette with usage ratios', 'Typography pairing', 'Social post templates', 'Business card and letterhead', 'Brand voice guidelines', 'Pattern and texture library', 'Pitch deck master slides', 'Icon set', 'Print and digital ad sizes', 'Mockups on packaging', 'Do and do-not examples', 'Story and reel templates', 'Campaign key visual'],
  },
  {
    name: 'Digital Marketing and Advertising', slug: 'digital-marketing', visual: 'ads', skill: 'developing',
    blurb: 'Campaign plans, ad creatives and marketing analytics (simulated data).',
    subs: ['Social media marketing campaigns', 'Google Ads campaign demonstrations', 'Facebook and Instagram advertising', 'Conversion optimisation', 'Marketing analytics dashboards', 'Email marketing campaigns', 'Lead generation systems'],
    tech: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Google Tag Manager', 'Mailchimp', 'HubSpot', 'Looker Studio', 'Canva', 'Hotjar'],
    features: ['Audience persona sheet', 'Campaign structure map', 'Ad copy variants for A/B tests', 'UTM tagging plan', 'Funnel conversion chart (simulated)', 'Content calendar', 'Retargeting audience plan', 'Email drip sequence', 'Landing page test hypotheses', 'Budget pacing tracker', 'Creative performance grid (sample data)', 'Lead magnet concept', 'Attribution model comparison', 'Weekly reporting template'],
  },
  {
    name: 'WordPress and CMS Development', slug: 'wordpress-cms', visual: 'site', skill: 'developing',
    blurb: 'WordPress, WooCommerce and headless CMS builds clients can manage themselves.',
    subs: ['Custom WordPress websites', 'Elementor websites', 'WooCommerce stores', 'Custom WordPress themes', 'Business CMS platforms', 'Membership websites', 'Website redesign projects'],
    tech: ['WordPress', 'PHP', 'Elementor', 'WooCommerce', 'ACF', 'Gutenberg blocks', 'MySQL', 'Strapi', 'MemberPress'],
    features: ['Custom post types', 'Reusable Gutenberg blocks', 'Editable homepage sections', 'Member-only content gates', 'WooCommerce product bundles', 'SEO plugin configuration', 'Staging to live workflow', 'Role-based editor permissions', 'Contact form with CRM hook', 'Event calendar', 'Multilingual setup', 'Speed and caching configuration', 'Content migration plan', 'Child theme with design tokens'],
  },
  {
    name: 'API Development and Integrations', slug: 'api-integrations', visual: 'code', skill: 'conceptual',
    blurb: 'REST APIs, payment and CRM integrations, webhooks and authentication.',
    subs: ['REST API development', 'Third-party API integrations', 'Payment gateway integrations', 'CRM integrations', 'Social media API integrations', 'Authentication systems', 'Webhook automation'],
    tech: ['Node.js', 'Express', 'FastAPI', 'OpenAPI', 'PostgreSQL', 'Stripe API', 'OAuth 2.0', 'JWT', 'Postman', 'Redis'],
    features: ['OpenAPI documentation', 'API key and OAuth authentication', 'Rate limiting', 'Webhook signature verification', 'Idempotent payment requests', 'Pagination and filtering', 'Versioned endpoints', 'Request logging', 'Sandbox and live modes', 'Retry queue for failed calls', 'Field mapping between systems', 'Health check endpoint', 'Postman collection', 'Role-scoped tokens'],
  },
  {
    name: 'Cloud Computing and DevOps', slug: 'cloud-devops', visual: 'terminal', skill: 'conceptual',
    blurb: 'Deployments, pipelines, containers and monitoring demonstrations.',
    subs: ['Cloud-hosted applications', 'CI/CD pipelines', 'Docker-based applications', 'Deployment automation', 'Cloud monitoring dashboards', 'Infrastructure management demonstrations', 'Backup and recovery systems'],
    tech: ['Docker', 'GitHub Actions', 'AWS', 'Terraform', 'Nginx', 'Kubernetes', 'Prometheus', 'Grafana', 'Linux', 'DigitalOcean'],
    features: ['Pipeline with test, build and deploy stages', 'Container images per service', 'Infrastructure as code', 'Zero-downtime deploy strategy', 'Uptime and latency dashboard', 'Automated database backups', 'Restore drill runbook', 'Environment secrets management', 'Log aggregation', 'Cost overview panel', 'Preview environments per branch', 'Alert rules', 'Autoscaling policy', 'Rollback procedure'],
  },
  {
    name: 'Custom Software and Business Solutions', slug: 'custom-software', visual: 'dashboard', skill: 'developing',
    blurb: 'Management systems tailored to how a specific organisation operates.',
    subs: ['Management systems', 'Booking and reservation systems', 'Point-of-sale systems', 'Employee management systems', 'School management systems', 'Hospital management demonstrations', 'Inventory and warehouse systems'],
    tech: ['Laravel', 'PHP', 'MySQL', 'React', 'Node.js', 'Electron', '.NET', 'PostgreSQL', 'Bootstrap'],
    features: ['Staff roles and permissions', 'Attendance and shift records', 'Barcode scanning', 'Receipt printing', 'Low-stock alerts', 'Daily closing report', 'Appointment calendar', 'Fee and invoice tracking', 'Multi-branch support', 'Purchase orders', 'Patient or student records (dummy data)', 'Payroll summary', 'Document storage', 'Backup and restore'],
  },
  {
    name: 'Web Scraping and Data Extraction', slug: 'web-scraping', visual: 'table', skill: 'developing',
    blurb: 'Responsible data collection and cleaning pipelines from public sources.',
    subs: ['Product data extraction', 'Price monitoring systems', 'Competitor data collection', 'Business directory extraction', 'Automated data collection', 'Data cleaning pipelines', 'Reporting systems'],
    tech: ['Python', 'Scrapy', 'Playwright', 'BeautifulSoup', 'pandas', 'PostgreSQL', 'Airflow', 'Excel', 'Power BI'],
    features: ['robots.txt and rate-limit respect', 'Scheduled crawl jobs', 'Change detection alerts', 'Data validation rules', 'Deduplication and normalisation', 'Export to CSV, Excel and JSON', 'Price history chart', 'Proxy-free polite crawling', 'Field-level quality report', 'Source attribution column', 'Incremental updates', 'Error and retry log', 'Summary dashboard', 'Data dictionary'],
  },
  {
    name: 'Automation Bots and Intelligent Tools', slug: 'automation-bots', visual: 'chat', skill: 'developing',
    blurb: 'Telegram, Discord and support bots plus scheduling and notification tools.',
    subs: ['Telegram bots', 'Discord bots', 'Customer support bots', 'Automated notification systems', 'Lead generation bots', 'Scheduling bots', 'Productivity automation tools'],
    tech: ['Python', 'Node.js', 'Telegram Bot API', 'discord.js', 'Twilio', 'Google Calendar API', 'SQLite', 'Redis', 'Docker'],
    features: ['Command menu', 'Inline keyboard buttons', 'Admin broadcast messages', 'Opt-in and unsubscribe handling', 'Appointment booking by chat', 'FAQ answers', 'Role and moderation tools', 'Scheduled reminders', 'Lead qualification questions', 'Escalation to a human', 'Usage statistics', 'Multi-language replies', 'Daily digest message', 'Spam protection'],
  },
  {
    name: 'Financial Technology and Business Analytics', slug: 'fintech-analytics', visual: 'dashboard', skill: 'developing',
    blurb: 'Expense, budgeting, invoicing and forecasting tools (simulated data only).',
    subs: ['Expense management platforms', 'Budget tracking dashboards', 'Financial reporting systems', 'Invoice management systems', 'Revenue analytics', 'Financial forecasting demonstrations', 'Payment management interfaces'],
    tech: ['Power BI', 'Excel', 'Python', 'React', 'Node.js', 'PostgreSQL', 'Plaid (sandbox)', 'Stripe (test mode)', 'Chart.js'],
    features: ['Receipt capture and categorisation', 'Budget versus actual view', 'Cash-flow forecast', 'Recurring invoice schedule', 'Ageing receivables report', 'Multi-currency ledger', 'Profit and loss summary', 'Approval workflow for spend', 'Scenario modelling sliders', 'MRR and churn metrics', 'Tax category tagging', 'Export to accounting formats', 'Payment status board', 'Anomaly flags on transactions'],
  },
  {
    name: 'Website Performance and Optimisation', slug: 'performance-optimisation', visual: 'seo', skill: 'developing',
    blurb: 'Speed, Core Web Vitals, accessibility and conversion improvements.',
    subs: ['Website speed optimisation', 'Core Web Vitals improvements', 'Image optimisation systems', 'Website accessibility improvements', 'Conversion rate optimisation', 'Frontend performance optimisation', 'Technical website audits'],
    tech: ['Lighthouse', 'WebPageTest', 'Chrome DevTools', 'Next.js', 'Cloudflare', 'Sharp', 'axe-core', 'Vite', 'GA4'],
    features: ['Before and after Lighthouse comparison (lab test)', 'LCP image prioritisation', 'CLS layout fixes', 'Interaction to Next Paint tuning', 'Responsive image pipeline', 'Font loading strategy', 'Code splitting plan', 'WCAG 2.2 checklist', 'Screen reader walkthrough notes', 'Caching and CDN rules', 'Third-party script audit', 'Form usability fixes', 'Performance budget in CI', 'Audit summary report'],
  },
  {
    name: 'Electronics, Embedded Systems and IoT', slug: 'embedded-iot', visual: 'iot', skill: 'demonstrated',
    blurb: 'Microcontroller builds and connected dashboards, rooted in an electronics degree.',
    subs: ['Arduino-based projects', 'ESP32 and ESP8266 applications', 'IoT monitoring dashboards', 'Smart automation systems', 'Sensor monitoring applications', 'Industrial monitoring demonstrations', 'Embedded control systems'],
    tech: ['Arduino', 'ESP32', 'ESP8266', 'C/C++', 'MQTT', 'Node-RED', 'InfluxDB', 'Grafana', 'Raspberry Pi', 'KiCad'],
    features: ['Circuit schematic', 'Sensor calibration routine', 'MQTT telemetry topics', 'Live gauge dashboard', 'Threshold alerts by SMS or email', 'Relay control from the web', 'Low-power sleep mode', 'Data logging to SD card', 'OTA firmware updates', 'PID control loop', 'Enclosure and wiring notes', 'Historical trend charts', 'Bill of materials', 'Fail-safe default states'],
  },
  {
    name: 'Engineering, Industrial Automation and Monitoring', slug: 'industrial-automation', visual: 'industrial', skill: 'developing',
    blurb: 'SCADA-style interfaces, condition monitoring and maintenance dashboards.',
    subs: ['PLC automation demonstrations', 'SCADA dashboard projects', 'Industrial control interfaces', 'Vibration monitoring systems', 'Predictive maintenance dashboards', 'Equipment monitoring applications', 'Industrial data visualisation'],
    tech: ['Ladder logic', 'Node-RED', 'Modbus', 'OPC UA', 'Python', 'InfluxDB', 'Grafana', 'Power BI', 'MATLAB'],
    features: ['P&ID style process mimic', 'Alarm list with acknowledgement', 'Ladder logic simulation', 'Vibration FFT spectrum view', 'Remaining useful life estimate', 'OEE calculation', 'Maintenance work order log', 'Shift production report', 'Trend historian charts', 'Interlock and permissive logic', 'Equipment hierarchy tree', 'Downtime Pareto', 'Operator role screens', 'Sensor health indicators'],
  },
  {
    name: 'Educational Platforms and E-learning', slug: 'e-learning', visual: 'learning', skill: 'developing',
    blurb: 'Course platforms, quiz engines and student dashboards.',
    subs: ['Learning management systems', 'Online course platforms', 'Student management systems', 'Quiz and examination platforms', 'Educational dashboards', 'Online tutoring platforms', 'Training management systems'],
    tech: ['Next.js', 'Moodle', 'Laravel', 'PostgreSQL', 'React', 'Firebase', 'Mux video', 'Stripe', 'H5P'],
    features: ['Course builder with modules', 'Video lessons with progress tracking', 'Question bank with randomisation', 'Timed practice quizzes', 'Gradebook', 'Certificates on completion', 'Discussion forum', 'Tutor availability calendar', 'Attendance register', 'Parent or manager reports', 'Learning path recommendations', 'Assignment submission and feedback', 'Live class scheduling', 'Progress dashboard'],
  },
  {
    name: 'Booking, Marketplace and Directory Platforms', slug: 'booking-marketplace', visual: 'booking', skill: 'developing',
    blurb: 'Reservation systems, two-sided marketplaces and searchable directories.',
    subs: ['Hotel booking platforms', 'Appointment scheduling systems', 'Service marketplaces', 'Real estate listing platforms', 'Business directories', 'Event booking platforms', 'Travel booking demonstrations'],
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'PostGIS', 'Mapbox', 'Stripe Connect', 'Algolia', 'React', 'Twilio'],
    features: ['Availability calendar', 'Map-based search', 'Provider profiles', 'Instant and request-to-book modes', 'Deposit and refund rules', 'Reminder notifications', 'Listing moderation queue', 'Saved searches', 'Seat or room selection', 'Commission settings', 'Messaging between parties', 'Category and amenity filters', 'Booking management dashboard', 'Cancellation policy display'],
  },
  {
    name: 'Custom Landing Pages and Conversion-Focused Websites', slug: 'landing-pages', visual: 'landing', skill: 'developing',
    blurb: 'Single-goal pages built to explain an offer and capture leads.',
    subs: ['SaaS landing pages', 'Product launch pages', 'Lead generation landing pages', 'Sales funnel pages', 'Waitlist websites', 'Campaign landing pages', 'High-converting service pages'],
    tech: ['Next.js', 'Astro', 'Tailwind CSS', 'Framer', 'Webflow', 'GA4', 'ConvertKit', 'Vercel', 'Unbounce'],
    features: ['Benefit-led hero section', 'Pricing table', 'FAQ accordion', 'Sticky call-to-action', 'Waitlist form with referral link', 'Countdown to launch', 'Feature comparison grid', 'Video explainer section', 'Exit-intent offer', 'A/B test variants', 'Trust section without fabricated logos', 'Fast-loading static build', 'Event tracking plan', 'Thank-you page flow'],
  },

  // ---- Recommended additions based on the owner's actual background ----
  {
    name: 'Project Planning, Scheduling and Cost Control', slug: 'project-planning', visual: 'gantt', skill: 'demonstrated', recommended: true,
    blurb: 'Primavera P6 and MS Project schedules, cost loading and progress reporting.',
    subs: ['Baseline schedules', 'BOQ cost loading', 'Progress and S-curve reporting', 'Delay analysis demonstrations', 'Resource levelling', 'Project control dashboards', 'Look-ahead planning'],
    tech: ['Primavera P6', 'MS Project', 'Excel', 'Power BI', 'PowerPoint', 'Asta Powerproject', 'SQL'],
    features: ['WBS structure', 'Critical path highlighting', 'Cost-loaded activities', 'Planned versus actual S-curve', 'Earned value (SPI, CPI)', 'Three-week look-ahead', 'Resource histogram', 'Milestone tracker', 'Delay event register', 'Progress measurement rules', 'Monthly progress report template', 'Baseline comparison', 'Activity coding by area', 'Cash-flow forecast from schedule'],
  },
  {
    name: 'Statistical Analysis and Research Support', slug: 'statistical-analysis', visual: 'stats', skill: 'demonstrated', recommended: true,
    blurb: 'SPSS and Python analysis, survey design and clear written interpretation.',
    subs: ['Survey data analysis', 'SPSS hypothesis testing', 'Regression modelling', 'Questionnaire design', 'Research data cleaning', 'Results interpretation reports', 'Market research analysis'],
    tech: ['SPSS', 'Python (statsmodels)', 'R', 'Excel', 'JASP', 'Power BI', 'Google Forms'],
    features: ['Descriptive statistics tables', 'Reliability (Cronbach alpha)', 'T-tests and ANOVA', 'Correlation matrix', 'Multiple regression output', 'Chi-square cross-tabs', 'Assumption checks', 'APA-style tables', 'Data cleaning log', 'Codebook', 'Plain-language summary', 'Charts ready for reports', 'Factor analysis', 'Sample size reasoning'],
  },
  {
    name: 'Excel Automation and Spreadsheet Solutions', slug: 'excel-automation', visual: 'spreadsheet', skill: 'demonstrated', recommended: true,
    blurb: 'Excel models, trackers, templates and VBA or Power Query automation.',
    subs: ['Excel dashboards', 'Financial models', 'VBA macros', 'Power Query transformations', 'Trackers and templates', 'Data entry forms', 'Google Sheets automation'],
    tech: ['Excel', 'VBA', 'Power Query', 'Power Pivot', 'Google Sheets', 'Apps Script', 'Office Scripts'],
    features: ['Dynamic array formulas', 'Interactive slicers', 'One-click refresh', 'Input validation', 'Protected input cells', 'Monthly roll-forward', 'Scenario switcher', 'Conditional formatting heat map', 'Auto-generated PDF report', 'Lookup across workbooks', 'User form for data entry', 'Pivot-based summaries', 'Error checking sheet', 'Instructions tab'],
  },
  {
    name: 'Presentations and Business Report Writing', slug: 'presentations-reports', visual: 'slides', skill: 'demonstrated', recommended: true,
    blurb: 'Pitch decks, business reports and technical documents written and designed.',
    subs: ['Pitch decks', 'Business reports', 'Technical reports', 'Company profiles', 'Training decks', 'Executive summaries', 'Infographic reports'],
    tech: ['PowerPoint', 'Word', 'Google Slides', 'Canva', 'Power BI', 'Excel', 'Adobe InDesign'],
    features: ['Storyline outline', 'Master slide template', 'Data charts styled to brand', 'Executive summary page', 'Speaker notes', 'Infographic timelines', 'Table of contents and numbering', 'Appendix with sources', 'Consistent icon set', 'Print-ready PDF export', 'Accessible reading order', 'Editable charts', 'Recommendations section', 'One-page version'],
  },
];

// Fictional niches. Each project is paired with one to make it distinct.
export const NICHES = [
  ['boutique coffee roastery', 'independent cafes'], ['veterinary clinic group', 'pet owners'], ['solar panel installer', 'homeowners'],
  ['urban cycling club', 'commuter cyclists'], ['architecture studio', 'property developers'], ['organic farm cooperative', 'local shoppers'],
  ['logistics start-up', 'small shippers'], ['dental practice', 'families'], ['co-working space', 'remote workers'],
  ['craft brewery', 'taproom visitors'], ['language school', 'adult learners'], ['wedding photographer', 'engaged couples'],
  ['industrial pump manufacturer', 'plant engineers'], ['physiotherapy clinic', 'rehab patients'], ['bakery chain', 'neighbourhood customers'],
  ['law firm', 'small businesses'], ['interior design studio', 'apartment owners'], ['yoga studio', 'wellness seekers'],
  ['car rental agency', 'travellers'], ['textile exporter', 'wholesale buyers'], ['charity food bank', 'volunteers'],
  ['recruitment agency', 'job seekers'], ['bookshop', 'readers'], ['construction contractor', 'site managers'],
  ['home cleaning service', 'busy households'], ['fitness coach', 'gym members'], ['tea importer', 'specialty retailers'],
  ['marine equipment dealer', 'boat owners'], ['private tutoring centre', 'parents'], ['accounting practice', 'freelancers'],
  ['skincare brand', 'skincare enthusiasts'], ['furniture workshop', 'design-led buyers'], ['music school', 'young musicians'],
  ['HVAC service company', 'facility managers'], ['travel agency', 'holiday planners'], ['real estate brokerage', 'first-time buyers'],
  ['electronics repair shop', 'gadget owners'], ['florist', 'gift buyers'], ['event venue', 'event organisers'],
  ['water utility', 'municipal operators'], ['cement plant', 'operations teams'], ['textile mill', 'production supervisors'],
  ['hospital outpatient unit', 'clinic administrators'], ['university department', 'students'], ['bike-sharing scheme', 'city residents'],
  ['greenhouse grower', 'farm managers'], ['pharmacy chain', 'pharmacists'], ['IT support provider', 'office managers'],
  ['film production house', 'producers'], ['sports academy', 'young athletes'], ['spice trading company', 'restaurants'],
  ['eyewear retailer', 'glasses wearers'], ['nonprofit foundation', 'donors'], ['cold storage warehouse', 'food distributors'],
  ['printing press', 'marketing teams'], ['hair salon', 'regular clients'], ['camping gear outfitter', 'hikers'],
  ['insurance broker', 'policy holders'], ['power distribution company', 'field engineers'], ['mobile game studio', 'players'],
  ['handmade jewellery maker', 'gift shoppers'], ['catering company', 'corporate clients'], ['driving school', 'learner drivers'],
  ['coworking cafe', 'students'], ['pet grooming studio', 'dog owners'], ['wind farm operator', 'asset managers'],
  ['oil and gas contractor', 'maintenance planners'], ['plant nursery', 'gardeners'], ['shoe brand', 'runners'],
  ['research lab', 'principal investigators'], ['municipal library', 'members'], ['airport ground handler', 'operations staff'],
  ['dairy processor', 'quality managers'], ['vintage clothing store', 'thrift shoppers'], ['hotel group', 'guests'],
  ['rooftop restaurant', 'diners'], ['security guard company', 'site supervisors'], ['school district', 'teachers'],
  ['microfinance lender', 'small traders'], ['packaging manufacturer', 'procurement teams'], ['dance studio', 'students'],
  ['electric vehicle charging network', 'EV drivers'], ['medical device supplier', 'clinics'], ['podcast network', 'listeners'],
  ['steel fabricator', 'project engineers'], ['laundry service', 'apartment residents'], ['home décor brand', 'renters'],
  ['airline catering unit', 'kitchen managers'], ['textbook publisher', 'educators'], ['freight forwarder', 'importers'],
];

// Words for fictional brand names (combined, never real companies on purpose)
export const NAME_A = ['Nova', 'Amber', 'Cedar', 'Quartz', 'Harbor', 'Zenith', 'Lumen', 'Orbit', 'Pine', 'Atlas', 'Cobalt', 'Ember', 'Juniper', 'Slate', 'Tidal', 'Vertex', 'Willow', 'Aurora', 'Basalt', 'Crest', 'Delta', 'Fable', 'Granite', 'Helio', 'Indigo', 'Kestrel', 'Lark', 'Marble', 'North', 'Opal', 'Prism', 'Quill', 'Ridge', 'Sable', 'Terra', 'Umber', 'Velvet', 'Wren', 'Saffron', 'Coral', 'Falcon', 'Meadow', 'Onyx', 'Pebble', 'Rowan', 'Solstice', 'Talon', 'Arbor', 'Brisk', 'Clover', 'Drift', 'Echo', 'Flint', 'Glow', 'Hollow', 'Iris', 'Kinetic', 'Lotus', 'Maple', 'Nimbus'];
export const NAME_B = ['Hub', 'Desk', 'Flow', 'Works', 'Lab', 'Point', 'Base', 'Grid', 'Line', 'Stack', 'Forge', 'Nest', 'Pulse', 'Loop', 'Path', 'Scope', 'Field', 'Gate', 'Mark', 'Craft', 'Wave', 'Yard', 'Port', 'Shift', 'Signal', 'Track', 'Vault', 'Bridge', 'Board', 'Studio', 'Sense', 'Logic', 'Ledger', 'Metrics', 'Bloom', 'Spark', 'Keep', 'Rise', 'Lens', 'Atlas'];
