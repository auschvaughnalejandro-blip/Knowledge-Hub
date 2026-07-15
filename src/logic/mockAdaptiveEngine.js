// Stands in for real AI reasoning about roadmap progress until live AI
// credits are available (see src/ai/askFlareLive.js for the actual path).
// This reacts to a fixed set of recognized situations — a progress ratio, or
// a short list of keyword patterns — it does not understand arbitrary text
// the way a live model call would.

export function reactToCount(milestone, count) {
  if (milestone.kind !== 'counter' || count <= 0) return null
  const ratio = count / milestone.goal
  if (ratio >= 1) {
    return `All ${milestone.goal} done — that's enough signal to move on to the next step.`
  }
  if (ratio < 0.25) {
    return `${count} of ${milestone.goal} logged. One or two conversations rarely tell you much — most founders find their real objection somewhere around the fifth.`
  }
  return `${count} of ${milestone.goal} logged — good momentum. Keep noting what you actually hear, not just the count.`
}

// Each entry: a pattern to match a logged note against, a canned response,
// and an optional new milestone to insert into the checklist — the closest
// this mock gets to "adapting" the roadmap.
const NOTE_REACTIONS = [
  {
    pattern: /price|expensive|too much|cost/i,
    response:
      "That's a pricing objection — common at this stage. Consider testing a lower price point or smaller portion before assuming demand is the problem.",
    insertStep: {
      id: 'm-price-test',
      kind: 'checkbox',
      text: 'Test an alternate price point with your next few conversations',
    },
  },
  {
    pattern: /no.?one (showed|came)|nobody (showed|came)|empty|quiet/i,
    response:
      'A quiet turnout is data too — it usually points to location or timing, not the idea itself. Try a different day or a busier spot before ruling anything out.',
  },
  {
    pattern: /love|interested|sign.?up|yes please|would buy/i,
    response:
      "That's a strong signal — log it and keep going. One enthusiastic response isn't enough to scale a conclusion from yet.",
  },
]

export function reactToNote(text) {
  return NOTE_REACTIONS.find((r) => r.pattern.test(text)) || null
}
