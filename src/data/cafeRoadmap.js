// The café LaunchPath sample — the "I want to establish a café in Qatar"
// walkthrough, transcribed from the team's sample-output document.
//
// Unlike src/data/real/* this is authored narrative content with its own
// source list (2026 market/licensing guides), not tracker rows — figures are
// consolidated estimates, and the UI shows that caveat verbatim. Scoped to
// PATH-001 / local-public, the demo's flagship story.

export const CAFE_ROADMAP = {
  pathwayId: 'PATH-001',
  prompt: 'I want to establish a café in Qatar.',

  snapshot: {
    facts: [
      {
        label: 'Business type',
        value: 'Café — "Cafeteria" activity code, Mainland WLL. 100% foreign ownership currently permitted for most F&B activities; the exact split depends on your activity code — confirm at CR stage.',
      },
      {
        label: 'Estimated setup time',
        value: '6–10 weeks from registration to opening — faster than a full restaurant, since a café’s kitchen and dining requirements are lighter.',
      },
      {
        label: 'Estimated initial cost',
        value: 'QAR 80,000–150,000, covering registration, licensing, kitchen fit-out, and first-month costs.',
      },
    ],
    todaysPriority:
      'Reserve your trade name and lock your legal structure — every later approval references it.',
  },

  stages: {
    validate: {
      points: [
        'Confirm the concept: café with a light food offering (lighter MoPH kitchen requirements) vs. full-kitchen café (same food-handler rules, heavier inspection).',
        'Decide structure: mainland WLL is the standard route for a café serving local walk-in customers. Free zones (QFZA/QFC) suit trading and services businesses more than a neighbourhood café — don’t default into one without a reason.',
        'Scope location requirements before signing anything: the unit must be zoned for F&B, and later inspections check building code, accessibility, parking, and drainage (grease trap).',
      ],
      thisWeek: [
        'Talk to 2–3 leasing agents about zoned F&B units in your target area.',
        'Decide: light café or full-kitchen café — this determines your MoPH track.',
      ],
    },
    plan: {
      points: [
        'Reserve your trade name through the MOCI e-services portal.',
        'Draft and notarise the Memorandum of Association (QAR 500–1,000, notarised at the Qatar courts in Adliya).',
        'Prepare your kitchen floor plan and process-flow diagram now — MoPH will require these later, and it’s far cheaper to design around them than to retrofit a signed lease.',
        'Set your budget: QAR 80,000–150,000 for a straightforward café setup.',
      ],
      thisWeek: [
        'Submit trade name reservation.',
        'Start kitchen layout drafting alongside your lease search, not after it.',
      ],
    },
    launch: {
      intro:
        'This is where most founders lose time — not because any single step is hard, but because the order matters and a few of these run in parallel, not sequentially.',
      sequence: [
        'Commercial Registration (CR) — MOCI, using the reserved trade name, notarised MOA, and shareholder IDs.',
        'Trade License — MOCI, listing the correct F&B activity code ("Café"/"Cafeteria").',
        'Lease agreement — in the company’s name, on a unit zoned for F&B.',
        'MoPH food establishment approval — via the Wathiq portal: kitchen layout, process-flow diagram, a food safety management plan (HACCP-based), and a pest-control contract. An on-site inspection follows before approval.',
        'Civil Defence approval — fire safety inspection: extinguishers, emergency exits, gas safety, sprinklers where applicable.',
        'Grease trap installation — mandatory if your kitchen fries or cooks with oil/fat.',
        'Municipality (Baladiya) trade license — the final approval, requiring CR, lease, and MoPH sign-off already in hand. Also triggers signboard approval for your café’s name and exterior branding.',
        'Food handler health cards — every staff member who touches food needs an individual medical exam and card before they can work.',
      ],
      todaysPriority:
        'Start your Kahramaa (electricity/water) connection request in parallel with the MoPH, Civil Defence, and grease-trap steps — it queues, so leaving it until the end adds weeks for no reason.',
    },
    operate: {
      points: [
        'Staffing: MADLSA computer card, a visa block request, sponsored work visas for kitchen and front-of-house staff, and health insurance arranged before QID issuance.',
        'Halal: no separate certificate is typically required, but your MoPH application includes a Halal-supply declaration. Most independent cafés operate dry — alcohol licensing is restricted to 5-star hotels and isn’t realistic for this pathway.',
        'Suppliers: line up at least two suppliers per key ingredient category so one delivery failure doesn’t shut you down.',
        'Go-live: Kahramaa activation, POS/payment setup, final inspection sign-off.',
      ],
      thisWeek: [
        'Post your first hiring listings once the visa block is approved.',
        'Confirm supplier delivery schedules before opening week, not during it.',
      ],
    },
    grow: {
      points: [
        'Recommended opportunities: QDB SME support programs for F&B, Flare’s own tenant and partner network for foot-traffic events and cross-promotion, local-sourcing partnerships with nearby producers.',
        'Future Ready (Qatar National Vision 2030): food-waste reduction and local sourcing connect to the Environmental Development pillar; local hiring and staff training connect to Human Development. Practical upside, not a compliance checklist.',
      ],
    },
  },

  sourcesNote:
    'Figures are consolidated estimates from 2026 Qatar company-formation and F&B licensing guides (Ayam Groups, Agents Group, RA Group, QCF Global) — verify current fees and processing times before using this as live guidance.',
}
