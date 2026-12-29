// Skills analysis. Source: the profile Mike stated in project preferences only
// (no Claude conversation history or prior project files were available).
// Levels: demonstrated = backed by stated work/qualification; developing = offered, portfolio pieces are practice builds; conceptual = showcase only.
export const SOURCE_NOTE = 'Based only on the profile you gave me: freelancer, former planning engineer, BSc electronic engineering, data analysis, BI reports, Power BI, SPSS, assignment writing, PPT, website and app development, exam solutions. I could not access your past Claude conversations or earlier project files, so please correct anything below.';
export const ANALYSIS = [
  { n: 1, title: 'Strongest technical skills', items: [
    ['Data analysis and BI report writing (Power BI, Excel)', 'demonstrated'], ['Statistical analysis in SPSS', 'demonstrated'], ['Project planning and scheduling as a planning engineer', 'demonstrated'], ['Technical and business report writing, presentations', 'demonstrated']] },
  { n: 2, title: 'Software and development capabilities', items: [
    ['Website and app development (stack not specified)', 'developing'], ['WordPress, e-commerce and landing pages', 'developing'], ['APIs, cloud and DevOps, SaaS back ends', 'conceptual'], ['AI chatbot and LLM integrations', 'conceptual']] },
  { n: 3, title: 'Engineering and automation experience', items: [
    ['Electronics engineering degree: circuits, microcontrollers, sensors', 'demonstrated'], ['Arduino, ESP32 and IoT dashboards', 'developing'], ['PLC, SCADA and predictive maintenance interfaces', 'conceptual'], ['Spreadsheet and business workflow automation', 'developing']] },
  { n: 4, title: 'Design and creative capabilities', items: [
    ['Presentation and report design (PPT)', 'demonstrated'], ['UI/UX and dashboard layout', 'developing'], ['Branding and graphic design', 'conceptual']] },
  { n: 5, title: 'Cybersecurity knowledge and practical projects', items: [
    ['No cybersecurity work was stated in your profile. All security pieces are conceptual showcases of defensive tooling (scanners, header checks, reporting). Do not present them as audits or penetration testing unless you have the experience and authorisation.', 'conceptual']] },
  { n: 6, title: 'Business, marketing and analytical skills', items: [
    ['Business analysis, KPI and performance reporting', 'demonstrated'], ['SEO, digital marketing and ads', 'conceptual'], ['Fintech and financial reporting dashboards', 'developing']] },
  { n: 7, title: 'Services you could realistically offer internationally', items: [
    ['Power BI dashboards and data cleaning/reporting', 'demonstrated'], ['SPSS and survey analysis for researchers and students', 'demonstrated'], ['Primavera P6/MS Project scheduling and BOQ cost-loading support', 'demonstrated'], ['Excel automation and templates', 'demonstrated'], ['Presentations, business reports, technical writing', 'demonstrated'], ['Small business websites, landing pages, WordPress', 'developing'], ['IoT/Arduino prototypes and monitoring dashboards', 'developing']] },
];
export const RECOMMENDED = [
  ['Project Planning, Scheduling and Cost Control', 'Your planning engineering background is a differentiator most web freelancers lack.'],
  ['Statistical Analysis and Research Support', 'SPSS is in steady demand from students, researchers and market-research teams.'],
  ['Excel Automation and Spreadsheet Solutions', 'High demand, low barrier for small businesses, links directly to BI work.'],
  ['Presentations and Business Report Writing', 'Pairs with analysis work and with your PPT service.'],
];

// Skill demo lab (#/about): every skill shown as a working demonstration.
// t: 'tool' = a working sample tool in /demos (runs on sample data in the browser), 'app' = one of my live products (lib/apps.mjs).
export const SKILLS = [
  { id: 'power-bi', name: 'Power BI and data dashboards', level: 'demonstrated', blurb: 'Clean the data, model it and turn it into a dashboard people check every week.', demos: [['tool', 'csv-dashboard'], ['tool', 'kpi-variance'], ['tool', 'cohort-retention']] },
  { id: 'spss', name: 'SPSS and statistical analysis', level: 'demonstrated', blurb: 'Tests, tables and a plain-language write-up of what the numbers mean, for research and surveys.', demos: [['tool', 'stats-toolkit'], ['tool', 'chi-square'], ['tool', 'likert-summary'], ['tool', 'cronbach-alpha']] },
  { id: 'bi-reports', name: 'BI reports and business analysis', level: 'demonstrated', blurb: 'KPI and performance reports with a clear story, from monthly packs to one-page summaries.', demos: [['tool', 'quarterly-kpi-report'], ['tool', 'monthly-business-report'], ['tool', 'infographic-kpi-report']] },
  { id: 'planning', name: 'Planning, scheduling and cost control', level: 'demonstrated', blurb: 'Schedules, earned value, S-curves and BOQ cost loading from a planning engineer.', demos: [['tool', 'project-planner'], ['tool', 'earned-value'], ['tool', 'boq-cost-loader'], ['tool', 's-curve-weights']] },
  { id: 'excel', name: 'Excel automation', level: 'demonstrated', blurb: 'Formulas, Power Query, VBA and CSV clean-ups that remove the copy-paste from a week.', demos: [['tool', 'data-cleaner'], ['tool', 'lookup-formula-builder'], ['tool', 'csv-group-sum'], ['tool', 'vba-snippet']] },
  { id: 'ppt', name: 'PowerPoint and presentations', level: 'demonstrated', blurb: 'Decks with a clear storyline: pitch decks, proposals, company profiles and training.', demos: [['tool', 'startup-pitch-deck'], ['tool', 'sales-proposal-deck'], ['tool', 'company-profile-deck']] },
  { id: 'writing', name: 'Report and assignment writing', level: 'demonstrated', blurb: 'Structured research, technical and business write-ups, properly sectioned and referenced.', demos: [['tool', 'research-findings-report'], ['tool', 'technical-design-report'], ['tool', 'executive-summary-onepager']] },
  { id: 'web-apps', name: 'Web apps and SaaS', level: 'demonstrated', blurb: 'Full products with accounts, dashboards, AI and payments, built and launched on free hosting.', demos: [['app', 'postloom'], ['app', 'workora'], ['app', 'oneflow-ai'], ['tool', 'pipeline-crm']] },
  { id: 'websites', name: 'Websites and online stores', level: 'demonstrated', blurb: 'Fast, phone-friendly sites and stores with carts, Urdu and SEO built in.', demos: [['app', 'ah-and-brothers'], ['app', 'the-finance-ledger'], ['tool', 'fashion-store-demo'], ['tool', 'construction-contractor-site']] },
  { id: 'ai', name: 'AI features in apps', level: 'developing', blurb: 'AI coaches, writers and document answers wired into real products.', demos: [['app', 'jurrat'], ['app', 'mahir'], ['tool', 'text-summarizer']] },
  { id: 'games', name: '3D games for the browser', level: 'developing', blurb: 'A full 3D survival game that installs as an app and plays offline.', demos: [['app', 'skarnhold']] },
  { id: 'electronics', name: 'Electronics and IoT', level: 'demonstrated', blurb: 'Circuit, sensor and control tools backed by an electronic engineering degree.', demos: [['tool', 'electronics-calculator'], ['tool', 'iot-monitor'], ['tool', 'pid-simulator']] },
  { id: 'industrial', name: 'Industrial and electrical engineering tools', level: 'developing', blurb: 'OEE, vibration, motor and cable calculations for plants and sites.', demos: [['tool', 'oee-calculator'], ['tool', 'vibration-analyzer'], ['tool', 'voltage-drop']] },
  { id: 'teaching', name: 'Tutoring and e-learning', level: 'developing', blurb: 'Lessons, quizzes and practice that help students learn the method, not just the answer.', demos: [['app', 'mahir'], ['tool', 'quiz-maker'], ['tool', 'flashcards']] },
  { id: 'design', name: 'UI and graphic design', level: 'developing', blurb: 'Accessible colours, layouts and simple brand assets.', demos: [['tool', 'contrast-checker'], ['tool', 'brand-palette'], ['tool', 'logo-maker']] },
  { id: 'seo', name: 'SEO and digital marketing', level: 'developing', blurb: 'Search checks, snippets and campaign numbers for small businesses.', demos: [['tool', 'seo-checker'], ['tool', 'serp-preview'], ['tool', 'campaign-roi']] },
  { id: 'security', name: 'Website security checks', level: 'conceptual', blurb: 'Defensive checks only: passwords and security headers. Not audits or penetration testing.', demos: [['tool', 'password-auditor'], ['tool', 'security-headers']] }
];
