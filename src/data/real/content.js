// Content Tracker — 30 real content assets. Transcribed from
// Flare_Content_Tracker.xlsx. relatedResources cross-reference real PATH-/OPS-/
// CONT- IDs, exactly as the tracker's own "Related Resources" column does.
//
// Rows 21-30 (owner: Fatima) are genuinely unresearched in the source tracker —
// priority/sources/tags are left blank rather than invented. That gap is real
// data, not a bug: it's shown as-is so the app doesn't quietly launder an
// incomplete tracker into a complete-looking one.

export const CONTENT = [
  {
    id: 'CONT-001', title: 'Business Licensing Compass', section: 'Start a Business', subsection: 'Licensing', category: 'Business guide or glossary term',
    purpose: 'Provides an easy-to-digest breakdown of licensing requirements for each business sector', audience: 'Founders who are looking to legally register their business',
    recommendedWhen: 'Founder has their business idea ready and now needs to legally register it with the government', format: 'Compass infographic',
    relatedResources: ['PATH-001', 'OPS-002'], priority: 'High', lastReviewed: '2026-07-15', sources: ['MOCI', 'Qatar National Vision 2030', 'meembusiness.com'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-002', title: 'Contracts & Agreements Templates Library', section: 'Resources', subsection: 'Templates', category: 'Digital asset / toolkit',
    purpose: 'Ready-made contract and agreements templates to streamline document preparations', audience: 'Founders needing to formalize relationships with co-founders, vendors, landlords, clients, or other stakeholders',
    recommendedWhen: 'Founder is about to form a new business relationship like hiring a vendor or signing a lease', format: 'Template',
    relatedResources: ['PATH-001', 'OPS-001', 'OPS-004'], priority: 'Medium', lastReviewed: '2026-07-15', sources: ['MOCI', 'alwajba-lawfirm.com', 'meembusiness.com'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-003', title: 'VAT, Tax, & Bookkeeping Starter Kit', section: 'Resources', subsection: 'Guides', category: 'Business guide or glossary term',
    purpose: "Contains guides and templates covering Qatari corporate tax and compliant bookkeeping explained in plain language for founders who may not have a background in accounting", audience: "First-time founders who don't have a background in accounting",
    recommendedWhen: 'Founders are about to start their business, or if they have an already established business and are looking to improve their bookkeeping practices', format: 'Word document guides',
    relatedResources: ['OPS-005', 'PATH-001', 'PATH-002'], priority: 'Medium', lastReviewed: '2026-07-15', sources: ['QFC', 'GTA', 'IFRS', 'taxsummaries.pwc.com'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-004', title: 'E-Commerce Launch Guide', section: 'Start a Business', subsection: 'Startup Pathways', category: 'Business guide or glossary term',
    purpose: 'Assists with registering as an eMerchant, a domain name, securing a trademark, obtaining an e-commerce license, etc.', audience: 'Prospective online small business owners',
    recommendedWhen: 'The early stages of founders starting their small business', format: 'Word document guides',
    relatedResources: ['PATH-001', 'OPS-002'], priority: 'Low', lastReviewed: '2026-07-15', sources: ['MOCI eMerchant/e-commerce licensing', 'CRA domain registration'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-005', title: 'Home Business Starter Kit', section: 'Start a Business', subsection: 'Startup Pathways', category: 'Business guide or glossary term',
    purpose: 'Easy-to-digest introductory guide on how to start a business from home', audience: 'Prospective home business owners with no formal background in business',
    recommendedWhen: 'People are interested in starting a home business but are unsure where to begin', format: 'Word document guides',
    relatedResources: ['PATH-001', 'OPS-002'], priority: 'Medium', lastReviewed: '2026-07-15', sources: ['MOCI home-based business licensing and reduced fee structure'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-006', title: 'Export Prep & Tasdeer Toolkit', section: 'Build & Grow', subsection: 'Sales', category: 'Digital asset / toolkit',
    purpose: 'Helps prepare export docs and access financing support to sell outside of Qatar', audience: 'Founders ready to scale beyond the local market',
    recommendedWhen: 'Once a business is operational and is now looking into regional/international sales', format: 'Word document guides, checklists',
    relatedResources: ['PATH-011'], priority: 'Low', lastReviewed: '2026-07-15', sources: ['QDB', 'Tasdeer program'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-007', title: 'Business Structure & Location Decision Guide', section: 'Start a Business', subsection: 'Business Structures', category: 'Business guide or glossary term',
    purpose: 'Compares physical locations to choose the right legal/licensing structure', audience: 'First-time founders deciding where and how to register their business',
    recommendedWhen: 'Before founders have registered their business', format: 'Comparative table',
    relatedResources: ['PATH-001', 'PATH-002', 'PATH-003'], priority: 'Medium', lastReviewed: '2026-07-15', sources: ['MOCI', 'QFC', 'QSTP'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-008', title: 'Cybersecurity & Data Protection Basics', section: 'Resources', subsection: 'FAQs', category: 'FAQ',
    purpose: 'Simplified guides and checklists on how to protect customer and business data', audience: 'Small business owners with little to no IT/security infrastructure',
    recommendedWhen: 'Once a business starts collecting customer data or accepting online payments', format: 'Word document guides, checklists, FAQs',
    relatedResources: ['OPS-005'], priority: 'High', lastReviewed: '2026-07-15', sources: ['NCSA Qatar', 'QDB cybersecurity guidelines'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-009', title: 'Trusted Services Providers Directory', section: 'Resources', subsection: 'Guides', category: 'Digital asset / toolkit',
    purpose: 'Connects founders with vetted accountants, lawyers, consultants, etc.', audience: 'Founders needing professional support for legal, financial, or compliance matters',
    recommendedWhen: 'A founder needs external consultation which is unavailable in-house', format: 'Database',
    relatedResources: ['OPS-001', 'OPS-002', 'OPS-004'], priority: 'High', lastReviewed: '2026-07-15', sources: ['MOCI licensed service provider registries'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-010', title: 'Trademark & IP Protection Starter Guide', section: 'Resources', subsection: 'Guides', category: 'Business guide or glossary term',
    purpose: "Protects brand name, logo, and products from copying under Qatar's trademark and IP registration process", audience: "Founders launching a new brand or good and haven't yet secured legal ownership over it",
    recommendedWhen: 'After choosing a business/brand name but before any public launch', format: 'Word document guides',
    relatedResources: ['PATH-001'], priority: 'Medium', lastReviewed: '2026-07-15', sources: ['MOCI trademarks office / intellectual property protection department'], owner: 'Salsabila', status: 'Not Started',
  },
  {
    id: 'CONT-011', title: 'Qatar Startup Launch Pack', section: 'Resources', subsection: 'Launch & Registration', category: 'Digital asset / toolkit',
    purpose: 'Provides founders with a clear, step-by-step path from business idea to registration, launch, and first operations in Qatar.', audience: 'Aspiring founders and first-time entrepreneurs in Qatar',
    recommendedWhen: 'When a founder has an idea but does not know where to begin', format: 'Downloadable PDF toolkit + editable checklist',
    relatedResources: ['CONT-012', 'CONT-013'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: MOCI', 'QFC', 'Startup Qatar', 'QDB'], owner: 'Ali', status: 'Researching',
  },
  {
    id: 'CONT-012', title: 'Startup Cost & Timeline Planner', section: 'Start a Business', subsection: 'Budgeting & Feasibility', category: 'Digital asset / toolkit',
    purpose: 'Helps founders estimate setup costs, monthly expenses, cash runway, and the time required to launch their business.', audience: 'Founders planning a launch budget or testing financial feasibility',
    recommendedWhen: 'Before committing capital, applying for funding, or finalizing a launch plan', format: 'Excel / Google Sheets calculator + short guide',
    relatedResources: ['CONT-011', 'CONT-014'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: MOCI', 'QFC', 'QDB fee schedules and guidance'], owner: 'Ali', status: 'Drafting',
  },
  {
    id: 'CONT-013', title: 'Founder Decision Guide Series', section: 'Resources', subsection: 'Founder Decisions', category: 'Business guide or glossary term',
    purpose: 'Uses short decision trees to help founders choose between options such as co-founder or solo, freelancer or employee, funding or bootstrapping, and B2B or B2C.', audience: 'Early-stage founders and aspiring entrepreneurs',
    recommendedWhen: 'During idea validation and early business planning', format: 'Interactive quiz + downloadable decision sheets',
    relatedResources: ['CONT-011'], priority: 'Medium', lastReviewed: '2026-07-14', sources: ['Suggested: Flare expert input and official Qatar ecosystem resources'], owner: 'Ali', status: 'Researching',
  },
  {
    id: 'CONT-014', title: 'Investor Readiness Vault', section: 'Build & Grow', subsection: 'Fundraising', category: 'Digital asset / toolkit',
    purpose: 'Prepares startups for fundraising through an investor-readiness assessment, pitch tools, data-room structure, KPI templates, and investor outreach resources.', audience: 'Seed-stage and growth-stage founders preparing to raise capital',
    recommendedWhen: 'Approximately three to six months before approaching investors', format: 'PowerPoint, Word, and Excel template bundle',
    relatedResources: ['CONT-012', 'CONT-020'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: QDB', 'Startup Qatar', 'QFC', 'QRDI'], owner: 'Ali', status: 'Researching',
  },
  {
    id: 'CONT-015', title: 'Qatar Startup HR Starter Kit', section: 'Resources', subsection: 'People & HR', category: 'Digital asset / toolkit',
    purpose: 'Gives startups editable hiring, onboarding, probation, performance, policy, and exit templates for building their first professional team.', audience: 'Startup founders, SME managers, operations leads, and junior HR teams',
    recommendedWhen: 'When hiring the first employee or formalizing people processes', format: 'Word templates + Excel trackers + handbook',
    relatedResources: ['CONT-019'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: Ministry of Labour', 'QFC employment guidance', 'legal review'], owner: 'Ali', status: 'Researching',
  },
  {
    id: 'CONT-016', title: 'The First 100 Customers Playbook', section: 'Resources', subsection: 'Sales & Customer Acquisition', category: 'Digital asset / toolkit',
    purpose: 'Provides customer interview guides, outreach scripts, a simple CRM, follow-up systems, and referral templates to help founders acquire their first customers.', audience: 'Early-stage founders, sales teams, and business development teams',
    recommendedWhen: 'When preparing go-to-market activity or struggling to generate initial traction', format: 'PDF playbook + CRM spreadsheet + script library',
    relatedResources: ['CONT-017', 'CONT-018'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: Flare sales expertise and QDB entrepreneurship resources'], owner: 'Ali', status: 'Researching',
  },
  {
    id: 'CONT-017', title: 'Flare Brand & Content Launch System', section: 'Build & Grow', subsection: 'Brand & Marketing', category: 'Digital asset / toolkit',
    purpose: 'Helps ventures define their positioning, messaging, brand voice, launch campaign, and first 30 days of social media content.', audience: 'Founders, startup marketing teams, and SMEs preparing to launch or rebrand',
    recommendedWhen: 'Before a new brand launch, campaign, product launch, or rebrand', format: 'Workbook + Canva templates + content calendar',
    relatedResources: ['CONT-016', 'CONT-018'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: Flare brand guidelines and internal marketing expertise'], owner: 'Ali', status: 'Not Started',
  },
  {
    id: 'CONT-018', title: 'Partnership & Sponsorship Toolkit', section: 'Build & Grow', subsection: 'Partnerships & Business Development', category: 'Idea generation',
    purpose: 'Provides proposal templates, sponsor packages, outreach scripts, evaluation tools, an MOU checklist, and follow-up trackers for partnership development.', audience: 'Founders, business development teams, event operators, and SMEs',
    recommendedWhen: 'When preparing to approach a partner, sponsor, or strategic collaborator', format: 'PowerPoint, Word, and Excel bundle',
    relatedResources: ['CONT-014', 'CONT-017'], priority: 'Medium', lastReviewed: '2026-07-14', sources: ['Suggested: Flare partnerships expertise and internal legal review'], owner: 'Ali', status: 'Researching',
  },
  {
    id: 'CONT-019', title: 'Founder Operations Handbook', section: 'Resources', subsection: 'Business Operations', category: 'Digital asset / toolkit',
    purpose: 'Supports day-to-day execution through SOP templates, KPI dashboards, meeting agendas, vendor trackers, decision logs, and quarterly planning tools.', audience: 'Founders, operations managers, and growing SME teams',
    recommendedWhen: 'After launch, when the company needs repeatable processes and clearer operating discipline', format: 'Handbook + Notion, Excel, and Word templates',
    relatedResources: ['CONT-015', 'CONT-012'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: Flare operations expertise and QDB SME resources'], owner: 'Ali', status: 'Researching',
  },
  {
    id: 'CONT-020', title: 'Qatar Funding & Support Opportunity Tracker', section: 'Build & Grow', subsection: 'Funding, Incubation & Ecosystem', category: 'Digital asset / toolkit',
    purpose: 'Matches founders with relevant grants, funds, incubators, events, and support programs through a searchable and regularly updated opportunity database.', audience: 'Founders at all stages seeking funding, incubation, events, or specialist support',
    recommendedWhen: 'Whenever a founder is looking for funding, incubation, mentorship, events, or ecosystem support', format: 'Online database + alerts + downloadable tracker',
    relatedResources: ['CONT-014', 'CONT-011'], priority: 'High', lastReviewed: '2026-07-14', sources: ['Suggested: Startup Qatar', 'QDB', 'QBIC', 'QRDI', 'QFC'], owner: 'Ali', status: 'Not Started',
  },
  {
    id: 'CONT-021', title: 'Visa & Residence Permit Flowchart', section: 'Start a Business', subsection: 'Visas', category: 'Digital asset / toolkit',
    purpose: 'Provides a clear, step by step visual guide to obtaining a business visa and sponsoring employee residence permits in Qatar.', audience: 'Business owners hiring employees',
    recommendedWhen: 'Founder is preparing to hire employees or apply for visas', format: 'Flowchart (PDF)',
    relatedResources: ['OPS-004'], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-022', title: 'Annual Compliance Renewal Tracker', section: 'Build & Grow', subsection: 'Operations', category: 'Digital asset / toolkit',
    purpose: 'Helps founders track important renewal dates and avoid penalties from missed deadlines.', audience: 'Active business owners and SMEs',
    recommendedWhen: 'After business registration, when ongoing renewals are required.', format: 'Downloadable calendar',
    relatedResources: ['OPS-005'], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-023', title: 'Foreign Document Attestation Flowchart', section: 'Start a Business', subsection: 'Registration', category: 'Digital asset / toolkit',
    purpose: 'Explains the process of attesting foreign documents so they can be legally used in Qatar.', audience: 'International founders and foreign businesses',
    recommendedWhen: 'When founders need to submit foreign certificates or company documents', format: '1 page PDF flowchart',
    relatedResources: [], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-024', title: 'Business Network Directory', section: 'Ecosystem', subsection: 'Partners', category: 'Digital Directory',
    purpose: 'Provides a curated list of startup events, networking communities, entrepreneur groups, and innovation hubs in Qatar.', audience: 'Founders looking to connect and access opportunities',
    recommendedWhen: 'When founders need mentorship, connections or ecosystem support.', format: 'Online directory',
    relatedResources: [], priority: 'High', lastReviewed: '2026-07-15', sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-025', title: 'Business Name Approval Guide', section: 'Start a Business', subsection: 'Registration', category: 'Step-by-Step Guide',
    purpose: 'Guides founders through choosing, checking, and registering a compliant business name in Qatar.', audience: 'New founders preparing to register a company',
    recommendedWhen: 'When a founder has a business idea and its beginning registration', format: 'PDF Guide',
    relatedResources: ['PATH-001'], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-026', title: 'Founder Self Assessment Quiz', section: 'Ask Flare', subsection: 'Flare LaunchPath Engine', category: 'Interactive assessment',
    purpose: 'Helps founders identify their current stage and recommends relevant next steps and resources.', audience: 'Early stage founders and entrepreneurs',
    recommendedWhen: 'When founders are unsure about their next action', format: 'Interactive quiz (10 questions)',
    relatedResources: [], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-027', title: 'Cybersecurity Essentials for Small Businesses', section: 'Build & Grow', subsection: 'Operations', category: 'Digital asset / toolkit',
    purpose: 'Educates founders on protecting company accounts, customer data, passwords, and digital systems', audience: 'SMEs and startup founders',
    recommendedWhen: 'When founders begin managing digital tools and customer information', format: 'Checklist',
    relatedResources: ['OPS-005'], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-028', title: 'Qatar Startup Success Stories Library', section: 'Ecosystem', subsection: 'Partners', category: 'Case Study Library',
    purpose: 'Shares real founder journeys, challenges, decisions, and lessons from Qatar-based entrepreneurs', audience: 'Aspiring founders and entrepreneurs',
    recommendedWhen: 'When founders need inspiration, practical lessons or ecosystem insights', format: 'Digital case study library',
    relatedResources: [], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-029', title: 'Startup Milestone Tracker', section: 'Resources', subsection: 'Checklists', category: 'Downloadable PDF',
    purpose: 'Helps founders monitor progress through key stages: Idea → Validation → Launch → Growth.', audience: 'Founders at different startup stages',
    recommendedWhen: 'When founders want to track progress and understand their next steps', format: 'Digital tracker',
    relatedResources: [], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
  {
    id: 'CONT-030', title: 'Metrash2 Guide', section: 'Start a Business', subsection: 'Visas', category: 'Visual Guide',
    purpose: 'Helps founders navigate Metrash2 for immigration and government-related services.', audience: 'Founders and business owners in Qatar',
    recommendedWhen: 'When founders need to complete government services digitally', format: 'Screenshot-based PDF guide',
    relatedResources: ['OPS-004'], priority: null, lastReviewed: null, sources: [], owner: 'Fatima', status: null,
  },
]
