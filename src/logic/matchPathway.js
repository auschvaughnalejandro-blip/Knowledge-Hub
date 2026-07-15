// The deterministic matching engine behind Flare LaunchPath.
//
// This is NOT a live LLM call — it's a rule-based lookup over the real tracker
// data in src/data/real/. That's a deliberate choice: every recommendation
// below traces to a specific tracker row and can be clicked through and
// verified, which is a stronger grounding story for a demo than a black-box
// AI call would be. A future live-AI phase would sit on top of this same
// contract (structured founder input -> retrieved context -> cited output),
// just with retrieval/generation swapped in for the lookups below.

import { PATHWAYS_LEGAL } from '../data/real/pathwaysLegal'
import { OPERATIONS } from '../data/real/operations'
import { PATHWAYS_FUNDING } from '../data/real/pathwaysFunding'
import { CONTENT } from '../data/real/content'
import { PARTNERS } from '../data/real/partners'

// Intake question 1. Each option's label is the Pathway Tracker's own
// "Recommended When" text, verbatim — the match reasoning IS the source text.
export const CUSTOMER_TYPE_OPTIONS = [
  {
    id: 'local-public',
    pathwayId: 'PATH-001',
    label: 'Sell physical goods or services directly to the local Qatari public, or bid on government work',
  },
  {
    id: 'intl-services',
    pathwayId: 'PATH-002',
    label: "Run a services/consulting business (IT, finance, legal...) and don't need to sell to the local public",
  },
  {
    id: 'industrial-trade',
    pathwayId: 'PATH-003',
    label: "Operate in industry, logistics, manufacturing, or international trade, and don't need to sell to the local public",
  },
]

// Intake question 2 — maps directly onto the Pathway Tracker's own Stage
// column (Idea-Stage / Established) for table 3, funding & incubators.
export const STAGE_OPTIONS = [
  { id: 'idea', label: 'Idea stage — still validating, or about to register' },
  { id: 'established', label: 'Established — already operating, looking to expand' },
]

const contentById = (id) => CONTENT.find((c) => c.id === id)
const opsById = (id) => OPERATIONS.find((o) => o.id === id)
const partnerById = (id) => PARTNERS.find((p) => p.id === id)
const fundingById = (id) => PATHWAYS_FUNDING.find((f) => f.id === id)

// Curated stage buckets: WHICH real content/funding IDs surface at each of
// the five founder-journey stages. Every ID here already exists in a
// tracker; this layer only organizes them into Validate/Plan/Launch/
// Operate/Grow using each asset's own recommendedWhen/audience/stage field —
// it does not invent facts about any of them.
const STAGE_CONTENT = {
  validate: ['CONT-013', 'CONT-007', 'CONT-026'],
  plan: ['CONT-012', 'CONT-011', 'CONT-025'],
  launch: ['CONT-001', 'CONT-002', 'CONT-010'],
  operate: ['CONT-003', 'CONT-009', 'CONT-019', 'CONT-022'],
  grow: ['CONT-014', 'CONT-016', 'CONT-020'],
}

const STAGE_FUNDING = {
  idea: { validate: ['PATH-005', 'PATH-008'], plan: ['PATH-009'] },
  established: { grow: ['PATH-011', 'PATH-012', 'PATH-013', 'PATH-014'] },
}

// The one place a pathway is tied to a specific named institution — QFC's own
// authority for PATH-002, MOCI + Qatar Chamber for PATH-001. Everywhere else,
// partner suggestions come from category matching below, not per-pathway guesses.
const PATHWAY_AUTHORITY_PARTNERS = {
  'PATH-001': ['PART-018', 'PART-003'],
  'PATH-002': ['PART-004'],
  'PATH-003': [],
}

const STAGE_PARTNER_CATEGORIES = {
  validate: ['Universities', 'Mentors'],
  plan: ['Mentors', 'Research'],
  launch: [],
  operate: ['Legal', 'Technology'],
  grow: ['Funding', 'Investors'],
}

const STAGE_LABELS = {
  validate: { name: 'Validate', question: 'Is my idea viable?' },
  plan: { name: 'Plan', question: "What's my model?" },
  launch: { name: 'Launch', question: 'What do I need to register?' },
  operate: { name: 'Operate', question: 'How do I run day-to-day?' },
  grow: { name: 'Grow', question: 'How do I scale up?' },
}

// customerTypeId + stageId -> matched pathway + a five-stage roadmap, every
// item traceable to a real tracker ID. This is the whole "AI" for tonight.
export function buildFounderRoadmap({ customerTypeId, stageId }) {
  const option = CUSTOMER_TYPE_OPTIONS.find((o) => o.id === customerTypeId)
  const pathway = PATHWAYS_LEGAL.find((p) => p.id === option.pathwayId)
  const relatedOps = pathway.relatedOps.map(opsById).filter(Boolean)
  const authorityPartners = (PATHWAY_AUTHORITY_PARTNERS[pathway.id] || [])
    .map(partnerById)
    .filter(Boolean)

  const stages = Object.keys(STAGE_LABELS).map((key) => {
    const content = (STAGE_CONTENT[key] || []).map(contentById).filter(Boolean)
    const fundingIds = (STAGE_FUNDING[stageId] && STAGE_FUNDING[stageId][key]) || []
    const funding = fundingIds.map(fundingById).filter(Boolean)
    const ops = key === 'operate' ? relatedOps : []
    const partners =
      key === 'launch'
        ? authorityPartners
        : PARTNERS.filter((p) => (STAGE_PARTNER_CATEGORIES[key] || []).includes(p.category)).slice(0, 3)

    return { key, ...STAGE_LABELS[key], content, funding, ops, partners }
  })

  return { pathway, matchedOn: option.label, relatedOps, stages }
}
