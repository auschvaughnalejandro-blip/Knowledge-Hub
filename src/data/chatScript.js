// Flare Spark demo script — pre-written exchanges, no live AI.
// Each exchange ends with a CTA that deep-links into another view.

export const WELCOME =
  "Marhaba! I'm Flare Spark. Ask me anything about starting up in Qatar — or try one of the questions below."

export const FALLBACK =
  'In the live version, Flare Spark answers any Qatar-specific question with cited sources. For this preview, try one of the suggested questions below.'

export const EXCHANGES = [
  {
    id: 'ownership',
    question: "I'm a foreign founder and want 100% ownership of my tech startup — where do I start?",
    answer: [
      'Good news — since Law No. 1 of 2019, most activities on the Qatar mainland allow up to 100% foreign ownership, so you don’t need a local majority partner for a typical tech startup.',
      'Based on your situation — foreign founder, tech, full ownership — the pathway that usually fits best is PATH-001 · Mainland LLC, 100% Foreign Owned. If you’d rather operate under English common law with its own courts, the QFC route (PATH-002) is the main alternative to compare.',
    ],
    cta: { label: 'Open PATH-001 · Mainland LLC', view: 'learn', params: { pathwayId: 'PATH-001' } },
    sources: 'MOCI · Invest Qatar — reviewed July 2026',
  },
  {
    id: 'zones',
    question: 'What’s the difference between mainland, QFC, and free zone?',
    answer: [
      'Think of them as three doors into the same country. Mainland (MOCI) lets you trade anywhere in Qatar — the most flexible for shops, cafés, and services. QFC is a legal and tax platform with English common law — strongest for finance, consulting, and professional services. Free zones (QFZA) offer customs and tax advantages next to the port and airport — built for logistics, manufacturing, and export-oriented tech.',
      'The right door depends on who your customers are and where they sit. The Learn library breaks this down pathway by pathway.',
    ],
    cta: { label: 'Browse the Pathway Library', view: 'learn' },
    sources: 'MOCI · QFC · QFZA — reviewed July 2026',
  },
  {
    id: 'cafe',
    question: 'I want to open a café — what licenses do I need?',
    answer: [
      'A café is a textbook case for PATH-001 (MOCI Mainland) — it\'s the only structure that can sell directly to the local public. You\'ll need a Commercial Registration, a trade license, and municipality + food-safety approval (OPS-002) before serving your first customer.',
      "I won't quote you a setup cost here — regulatory fees are the AI's territory, but fit-out, equipment, and rent are yours to price. Use the Startup Cost & Timeline Planner (CONT-012) for that, and LaunchPath will turn the rest into a stage-by-stage roadmap.",
    ],
    cta: {
      label: 'Build my roadmap in LaunchPath',
      view: 'build',
      params: { customerTypeId: 'local-public', stageId: 'idea' },
    },
    sources: 'MOCI · Pathway Tracker — reviewed 2026-07-01',
  },
]

// From the deck's "Get Personalized Guidance" slide.
export const ASK_FLARE_POINTS = [
  'Ask questions anytime',
  '24/7 guidance',
  'Qatar-specific answers',
  'Updates your LaunchPath recommendations',
]

export const MEET_TEAM_POINTS = [
  'Book virtual or in-person consultations',
  'One-on-one business guidance',
  'Personalized startup support',
  'Referrals to trusted partners & ecosystem organizations',
]
