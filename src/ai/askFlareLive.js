// Live AI for Ask Flare — dev-only. Calls the Anthropic API directly from the
// browser using a key read from a local .env (never committed, never part of
// the built dist/index.html unless you explicitly define it at build time).
//
// This uses the `anthropic-dangerous-direct-browser-access` header, which
// exists for exactly this kind of local prototyping — it is NOT safe for a
// publicly shipped build, because any page that can read this bundle can read
// the key. Keep this dev-only, per the project's capstone scope. A real
// deployment should move this call behind a small server that holds the key.

import { KNOWLEDGE_BASE } from './knowledgeBase'

// import.meta.env.VITE_* is Vite's own client-env mechanism — read from
// .env.local in dev. .env.production (committed, see its comment) forces
// this blank specifically for `vite build`'s default mode, regardless of
// what .env.local holds, so it can't end up in the shipped dist/index.html.
// The `?.` guard keeps this safe when bundled outside Vite (e.g. the
// esbuild-based smoke test), where import.meta.env doesn't exist at all.
const API_KEY = import.meta.env?.VITE_ANTHROPIC_API_KEY
const MODEL = import.meta.env?.VITE_ANTHROPIC_MODEL || 'claude-haiku-4-5-20251001'
const API_URL = 'https://api.anthropic.com/v1/messages'

export const isLiveAIEnabled = () => Boolean(API_KEY)

const SYSTEM_PROMPT = `You are Flare Spark, the AI guide inside the Flare Knowledge Hub — a startup support platform for founders launching a business in Qatar.

Answer using ONLY the tracker data provided below (Flare's real Pathway, Operations, Funding, Content, and Partner trackers). Cite the relevant row ID inline (e.g. PATH-001, OPS-002, CONT-013, PART-004) whenever you use one.

Rules:
- If the data doesn't cover something, say so plainly rather than guessing or inventing legal, tax, or financial specifics.
- Never provide named contacts, emails, or phone numbers for any partner — that information is intentionally excluded from this data. If asked, tell the founder to book a consultation with the Flare team for an introduction.
- Keep answers concise and founder-friendly, like a knowledgeable startup advisor, not a legal filing.
- Qatar-specific startup and business questions are your job; politely decline anything unrelated.

TRACKER DATA (JSON):
${JSON.stringify(KNOWLEDGE_BASE)}`

// history: [{ role: 'user' | 'bot', text }, ...] — prior turns for context.
export async function askFlareLive(question, history = []) {
  if (!API_KEY) {
    throw new Error('Live AI is not configured (missing VITE_ANTHROPIC_API_KEY).')
  }

  const messages = [
    ...history.map((h) => ({ role: h.role === 'bot' ? 'assistant' : 'user', content: h.text })),
    { role: 'user', content: question },
  ]

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 700,
      system: SYSTEM_PROMPT,
      messages,
    }),
  })

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Flare Spark couldn't reach the AI (HTTP ${res.status}). ${body.slice(0, 200)}`)
  }

  const data = await res.json()
  const text = (data.content || []).map((c) => c.text).filter(Boolean).join('\n\n')
  return text || "I didn't get a usable response back — try rephrasing your question."
}
