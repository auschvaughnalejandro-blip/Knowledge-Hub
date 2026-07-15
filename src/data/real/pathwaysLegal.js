// Table 1 of the Pathway Tracker: Legal Jurisdiction & Business Structures.
// Transcribed from Flare_Pathway_Tracker.xlsx. This is the set the matcher
// selects from — "recommendedWhen" is the tracker's own trigger-condition text.

export const PATHWAYS_LEGAL = [
  {
    id: 'PATH-001',
    name: 'MOCI Mainland Company',
    overview:
      "Registration under Qatar's Ministry of Commerce & Industry (MOCI) — the default route for companies selling to the local public or bidding for government contracts. Governed by Qatari civil law.",
    whoFor: 'Founders selling to the local public or pursuing government contracts.',
    recommendedWhen:
      'You need to sell physical goods or services directly to the local Qatari market, or bid on government work.',
    suitableIndustries: 'Retail, trading, general services, government contracting.',
    advantages:
      'Only structure that can sell directly to the local public; access to government contracts; up to 100% foreign ownership permitted in most sectors under the Foreign Investment Law.',
    limitations:
      '51% Qatari partner required by default (100% foreign allowed in most sectors, but not all); excluded from 100% foreign ownership: banking, insurance, commercial agencies, natural-resource extraction. Requires a municipality-inspected office. Taxed 10% on profit.',
    authoritiesInvolved: 'MOCI; Municipality; Dhareeba (tax); immigration authority (if hiring)',
    requiredDocuments:
      'Reserved trade name; notarized Articles of Association; Commercial Registration (CR); trade license; inspected office lease',
    steps: [
      'Reserve trade name',
      'Notarize Articles of Association',
      'Obtain Commercial Registration (CR)',
      'Get trade license + inspected office',
      'Register on Dhareeba (tax)',
      'Open immigration file (if hiring)',
    ],
    relatedOps: ['OPS-001', 'OPS-002', 'OPS-003', 'OPS-004', 'OPS-005'],
    faq: {
      q: 'Do I need a Qatari partner?',
      a: 'A: 51% Qatari ownership is the default, but up to 100% foreign ownership is allowed in most sectors under the Foreign Investment Law — excluding banking, insurance, commercial agencies, and natural-resource extraction.',
    },
    lastReviewed: '2026-07-01',
    sources: ['moci.gov.qa', 'qatarlaw.com', 'invest.qa', 'qfc.qa', 'sovereigngroup.com', 'qcfglobal.com'],
    status: 'Researching',
  },
  {
    id: 'PATH-002',
    name: 'QFC (Qatar Financial Centre) Company',
    overview:
      "Registration under the Qatar Financial Centre, which operates under English common law with its own courts and regulatory framework. Aimed at international services businesses.",
    whoFor: 'Founders in international services — consulting, IT, finance, legal.',
    recommendedWhen:
      "You run a services/consulting business, want 100% foreign ownership under a common-law framework, and don't need to sell to the local public.",
    suitableIndustries: 'Consulting, IT, finance, legal, international services.',
    advantages:
      '100% foreign ownership guaranteed; English common law with its own courts; tax only on Qatar-sourced profit (10%); no specific physical office requirement — operate from anywhere.',
    limitations: 'Cannot sell physical goods directly to the local public; 10% tax on Qatar-sourced profit.',
    authoritiesInvolved: 'QFC Authority',
    requiredDocuments: null,
    steps: null,
    relatedOps: ['OPS-001', 'OPS-002', 'OPS-004', 'OPS-005'],
    faq: {
      q: 'Can a QFC company sell to the local public?',
      a: 'A: No — selling physical goods directly to the local public requires a MOCI mainland structure.',
    },
    lastReviewed: '2026-07-01',
    sources: ['qfc.qa', 'qcfglobal.com', 'qatarlaw.com', 'invest.qa', 'moci.gov.qa', 'sovereigngroup.com'],
    status: 'Researching',
  },
  {
    id: 'PATH-003',
    name: 'Free Zone Company (Ras Bufontas / Umm Alhoul)',
    overview:
      'Registration inside a Qatar Free Zone (Ras Bufontas or Umm Alhoul) under the Qatar Free Zones Authority (QFZA) framework. Suited to industrial, logistics, and international-trade businesses.',
    whoFor: 'Industrial, logistics, manufacturing, and international-trade businesses.',
    recommendedWhen:
      "You operate in industry, logistics, manufacturing, or international trade and don't need to sell to the local public.",
    suitableIndustries: 'Industrial, logistics, manufacturing, international trade.',
    advantages:
      '100% foreign ownership guaranteed; 0% tax for up to 20 years; no customs duties; own regulatory framework (QFZA).',
    limitations:
      'Must lease space inside the zone; cannot sell directly to the local public. Low relevance for most Flare founders.',
    authoritiesInvolved: 'Qatar Free Zones Authority (QFZA)',
    requiredDocuments: 'In-zone lease',
    steps: null,
    relatedOps: ['OPS-001', 'OPS-004', 'OPS-005'],
    // Editorial QA note from the tracker itself — preserved as a guardrail, never
    // surfaced as founder-facing fact: "Do not repeat the 'trades directly with
    // mainland majors' claim as fact — it is unverified without an official source."
    faq: null,
    lastReviewed: '2026-07-01',
    sources: ['invest.qa', 'qfc.qa', 'qatarlaw.com', 'moci.gov.qa', 'sovereigngroup.com', 'qcfglobal.com'],
    status: 'Researching',
  },
]
