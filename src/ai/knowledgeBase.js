// Public grounding data for Ask Flare's live AI. Deliberately built only from
// founder-facing trackers — src/data/real/partners.internal.js (named
// contacts, emails, phones) is never imported here. See that file's header
// for why: the AI must not have access to data it isn't allowed to surface.

import { PATHWAYS_LEGAL } from '../data/real/pathwaysLegal'
import { OPERATIONS } from '../data/real/operations'
import { PATHWAYS_FUNDING } from '../data/real/pathwaysFunding'
import { CONTENT } from '../data/real/content'
import { PARTNERS } from '../data/real/partners'

export const KNOWLEDGE_BASE = {
  pathwaysLegal: PATHWAYS_LEGAL,
  operations: OPERATIONS,
  pathwaysFunding: PATHWAYS_FUNDING,
  content: CONTENT,
  partners: PARTNERS,
}
