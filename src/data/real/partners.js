// Partner Tracker — PUBLIC fields only (name, category, services). This is the
// only partner data the AI matcher / any founder-facing view may import.
// Contact details live in partners.internal.js, which no UI component imports —
// see that file's header for why. Transcribed from Flare_Partner_Tracker_Template.xlsx.

export const PARTNERS = [
  { id: 'PART-001', name: 'Qatar University Center for Entrepreneurship', category: 'Universities', services: 'Student entrepreneurship, pre-incubation' },
  { id: 'PART-002', name: 'Qatar Foundation', category: 'Universities', services: 'Innovation ecosystem, education, research' },
  { id: 'PART-003', name: 'Qatar Chamber', category: 'Legal', services: 'Certificate of Origin, Commercial Attestation, Membership Registration, Legal Support, B2B Networking' },
  { id: 'PART-004', name: 'Qatar Financial Centre', category: 'Legal', services: 'Entity Incorporation, Foreign Ownership Incentives, Judicial Dispute Resolution, Specialized Incubation, Employment and Tax Frameworks' },
  { id: 'PART-005', name: 'Qatar Finance and Business Academy', category: 'Mentors', services: 'Training programs, certifications (CFA, PMP, CMA)' },
  { id: 'PART-006', name: 'Digital Incubation Center', category: 'Technology', services: 'Startup incubation, business mentoring, investor connections, technology support' },
  { id: 'PART-007', name: 'Invest Qatar', category: 'Investors', services: 'Investment promotion, business attraction, investor support, market access' },
  { id: 'PART-008', name: 'Qatar Research, Development and Innovation Council', category: 'Research', services: 'Research funding, innovation programs, R&D support, collaboration opportunities' },
  { id: 'PART-009', name: 'Ministry of Communication and Information Technology', category: 'Government', services: 'Digital transformation, technology programs, innovation support, startup ecosystem development' },
  { id: 'PART-010', name: 'Alchemist Accelerator', category: 'Mentors', services: 'Startup acceleration, founder mentorship, investor access, global networking' },
  { id: 'PART-011', name: 'Cisco Qatar', category: 'Technology', services: 'Networking solutions, cybersecurity, cloud technology, digital transformation' },
  { id: 'PART-012', name: 'Qatar Development Bank', category: 'Funding', services: 'Startup funding, SME support, incubators, training' },
  { id: 'PART-013', name: 'Qatar Business Incubation Center (QBIC)', category: 'Mentors', services: 'Incubation, acceleration, mentoring' },
  { id: 'PART-014', name: 'Qatar Science & Technology Park', category: 'Technology', services: null },
  { id: 'PART-015', name: 'Qatari Businesswomen Association (QBWA)', category: 'Mentors', services: null },
  { id: 'PART-016', name: 'QKONS', category: 'Sustainability / Environment', services: null },
  { id: 'PART-017', name: 'Qommunication', category: 'Branding', services: null },
  { id: 'PART-018', name: 'Ministry of Commerce & Industry (MOCI)', category: 'Government', services: null },
  { id: 'PART-019', name: 'Doha Golf Club', category: 'Corporate / Event Networking', services: 'Hospitality, corporate events, networking opportunities, venue partnerships' },
]
