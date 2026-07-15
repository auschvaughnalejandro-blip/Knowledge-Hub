// Table 2 of the Pathway Tracker: Operations — mandatory once registered,
// not a separate "way in." Transcribed from Flare_Pathway_Tracker.xlsx.

export const OPERATIONS = [
  {
    id: 'OPS-001',
    area: 'Corporate Banking Setup',
    covers: 'Opening a corporate bank account so money can move in and out of the business.',
    keyPoint:
      'Where money moves in and out; account opening takes a few weeks. Founders often underestimate this timeline.',
    authoritiesInvolved: 'Corporate bank (requires a completed CR)',
    requirements: 'Commercial Registration (CR); a real (signed) lease',
    timelineCost: 'A few weeks',
  },
  {
    id: 'OPS-002',
    area: 'Permits & Municipal Approvals',
    covers: 'Municipality and sector-specific approvals required to operate legally.',
    keyPoint:
      "A Commercial Registration alone isn't enough — food service, health, fire safety and other regulated sectors each need their own approval.",
    authoritiesInvolved: 'Municipality; sector-specific regulators',
    requirements: 'Obtain Municipality + sector-specific approvals for any regulated activity',
    timelineCost: null,
  },
  {
    id: 'OPS-003',
    area: 'Utilities Setup (Kahramaa)',
    covers: "Connecting electricity and water through Kahramaa, Qatar's sole utilities provider.",
    keyPoint: 'Kahramaa is the only provider — there is no alternative supplier.',
    authoritiesInvolved: 'Kahramaa (Qatar General Electricity & Water Corporation)',
    requirements: 'Apply to Kahramaa and pay a refundable deposit',
    timelineCost: 'Refundable deposit (amount varies)',
  },
  {
    id: 'OPS-004',
    area: 'Hiring & Visas',
    covers: 'Setting up to legally employ staff: Establishment Card → labor quota → per-hire visa/QID.',
    keyPoint:
      'Mandatory health insurance for employees; salaries must be paid via the Wage Protection System.',
    authoritiesInvolved: 'Ministry of Labour; immigration authorities',
    requirements: '1) Obtain Establishment Card  2) Secure labor quota  3) Apply for per-hire visa / QID',
    timelineCost: null,
  },
  {
    id: 'OPS-005',
    area: 'Ongoing Compliance',
    covers: 'Recurring obligations that keep a company in good standing.',
    keyPoint:
      'Recurring, not one-time — tax filing, permit renewals, and workforce reports must be maintained continuously.',
    authoritiesInvolved: 'Dhareeba (tax); Municipality; Ministry of Labour',
    requirements: 'Ongoing tax filing, permit renewals, and workforce reports',
    timelineCost: 'Recurring',
  },
]
