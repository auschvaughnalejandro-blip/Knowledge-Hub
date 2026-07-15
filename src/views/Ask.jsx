import { useEffect, useRef, useState } from 'react'
import {
  WELCOME,
  FALLBACK,
  EXCHANGES,
  ASK_FLARE_POINTS,
  MEET_TEAM_POINTS,
} from '../data/chatScript'
import { isLiveAIEnabled, askFlareLive } from '../ai/askFlareLive'
import { Sparkle } from '../components/Brand'
import { SendIcon, ChatIcon, UsersIcon, ArrowRightIcon } from '../components/Icons'

const LIVE_ERROR_PARAGRAPH =
  "Flare Spark couldn't reach the live AI just now — check your connection or API key and try again."

// Recognizes café-starting intent in free-typed text so the curated 'cafe'
// exchange (and its CTA into the interactive LaunchPath checklist) fires
// reliably, independent of whether live AI is configured or has credits.
const CAFE_INTENT_PATTERN = /\bcaf[eé]s?\b/i

// Ask — Flare Spark. Chips still play curated exchanges with citations and
// deep-link CTAs. Free-typed questions go to a live Anthropic call grounded
// in the real trackers (src/ai/askFlareLive.js) whenever a dev API key is
// configured; otherwise they get an honest "this is a preview" reply.
export default function Ask({ navigate }) {
  const liveAI = isLiveAIEnabled()
  const [messages, setMessages] = useState([{ role: 'bot', paragraphs: [WELCOME] }])
  const [typing, setTyping] = useState(false)
  const [usedIds, setUsedIds] = useState([])
  const [draft, setDraft] = useState('')
  const logRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages, typing])

  const reply = (userText, botMessage) => {
    if (typing) return
    setMessages((m) => [...m, { role: 'user', paragraphs: [userText] }])
    setTyping(true)
    timerRef.current = setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, botMessage])
    }, 950)
  }

  const playExchange = (exchange) => {
    setUsedIds((ids) => [...ids, exchange.id])
    reply(exchange.question, {
      role: 'bot',
      paragraphs: exchange.answer,
      cta: exchange.cta,
      sources: exchange.sources,
    })
  }

  const sendDraft = async (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text || typing) return
    setDraft('')

    const cafeExchange = EXCHANGES.find((ex) => ex.id === 'cafe')
    if (cafeExchange && CAFE_INTENT_PATTERN.test(text)) {
      setUsedIds((ids) => (ids.includes(cafeExchange.id) ? ids : [...ids, cafeExchange.id]))
      reply(text, {
        role: 'bot',
        paragraphs: cafeExchange.answer,
        cta: cafeExchange.cta,
        sources: cafeExchange.sources,
      })
      return
    }

    if (!liveAI) {
      reply(text, { role: 'bot', paragraphs: [FALLBACK] })
      return
    }

    const history = messages
      .filter((m) => m.role === 'user' || m.role === 'bot')
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.paragraphs.join('\n\n') }))

    setMessages((m) => [...m, { role: 'user', paragraphs: [text] }])
    setTyping(true)
    try {
      const answer = await askFlareLive(text, history)
      setTyping(false)
      setMessages((m) => [...m, { role: 'bot', paragraphs: answer.split('\n\n') }])
    } catch (err) {
      console.error('askFlareLive failed:', err)
      setTyping(false)
      setMessages((m) => [...m, { role: 'bot', paragraphs: [LIVE_ERROR_PARAGRAPH] }])
    }
  }

  return (
    <div className="container section">
      <span className="eyebrow">Ask</span>
      <h1 className="slide-title">Flare Spark</h1>
      <p className="slide-kicker">
        Personalized guidance for Qatar-specific questions — anytime, with sources.
      </p>

      <div className="ask-grid">
        <div className="card chat-card">
          <div className="card-head">
            <Sparkle />
            Flare Spark
          </div>
          <div className="chat-log" ref={logRef} aria-live="polite">
            {messages.map((msg, i) => (
              <div key={i} className={`msg msg-${msg.role}`}>
                {msg.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {msg.cta && (
                  <button className="btn" onClick={() => navigate(msg.cta.view, msg.cta.params)}>
                    {msg.cta.label}
                    <ArrowRightIcon />
                  </button>
                )}
                {msg.sources && <span className="msg-sources">{msg.sources}</span>}
              </div>
            ))}
            {typing && (
              <div className="msg msg-bot typing" aria-label="Flare Spark is typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>
          <div className="chips">
            {EXCHANGES.map((ex) => (
              <button
                key={ex.id}
                className="chip-btn"
                disabled={usedIds.includes(ex.id) || typing}
                onClick={() => playExchange(ex)}
              >
                {ex.question}
              </button>
            ))}
          </div>
          <form className="chat-input" onSubmit={sendDraft}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about starting up in Qatar…"
              aria-label="Ask Flare Spark a question"
            />
            <button className="btn" type="submit" aria-label="Send question">
              <SendIcon />
            </button>
          </form>
          <p className="disclaimer">
            {liveAI
              ? 'Suggested questions are scripted; anything you type goes to a live AI grounded in the real trackers.'
              : 'Scripted preview — live AI guidance is a later phase of the Knowledge Hub.'}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-card-gap)' }}>
          <div className="card">
            <div className="card-head">
              <ChatIcon />
              Ask Flare AI
            </div>
            <div className="card-body">
              <ul className="dot-list">
                {ASK_FLARE_POINTS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="card">
            <div className="card-head">
              <UsersIcon />
              Meet the Flare Team
            </div>
            <div className="card-body">
              <ul className="dot-list">
                {MEET_TEAM_POINTS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
