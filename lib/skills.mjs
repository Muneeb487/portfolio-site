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
