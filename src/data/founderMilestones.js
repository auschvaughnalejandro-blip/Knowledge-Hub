// Validate-stage founder milestones for the interactive LaunchPath checklist.
//
// Unlike src/data/real/*, this is authored sequencing guidance, not a
// transcription of a Flare tracker — there's no PATH-/OPS-/CONT- source ID
// behind it. Scoped to PATH-001 (café / local-public) only, since "run a
// pop-up test" doesn't generalize to the QFC or industrial pathways.
//
// `requires` gates a milestone until the one it names is satisfied —
// a fixed rule, not the AI deciding an order matters.

export const VALIDATE_MILESTONES = [
  {
    id: 'm-swot',
    kind: 'checkbox',
    text: 'Write a one-page SWOT / market analysis for your concept',
  },
  {
    id: 'm-customers',
    kind: 'counter',
    goal: 20,
    text: 'Talk to 20+ potential customers in your target location',
    requires: 'm-swot',
  },
  {
    id: 'm-popup',
    kind: 'checkbox',
    text: 'Run a weekend pop-up or test day at a local market',
    requires: 'm-customers',
  },
]
