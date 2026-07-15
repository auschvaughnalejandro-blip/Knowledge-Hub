import { useState } from 'react'
import { PATHWAYS_LEGAL } from '../data/real/pathwaysLegal'
import { OPERATIONS } from '../data/real/operations'
import { PATHWAYS_FUNDING } from '../data/real/pathwaysFunding'
import { CONTENT } from '../data/real/content'
import { PARTNERS } from '../data/real/partners'
import { ArrowLeftIcon, ArrowRightIcon, LockIcon } from '../components/Icons'

const TABS = [
  { id: 'legal', label: 'Legal Structures' },
  { id: 'operations', label: 'Operations' },
  { id: 'funding', label: 'Incubators & Funding' },
  { id: 'content', label: 'Content Library' },
  { id: 'partners', label: 'Partners' },
]

function opsFor(ids) {
  return ids.map((id) => OPERATIONS.find((o) => o.id === id)).filter(Boolean)
}

function LegalDetail({ pathway, onBack }) {
  return (
    <div className="fade-swap">
      <button className="btn btn-ghost" onClick={onBack} style={{ marginBottom: '1.5rem' }}>
        <ArrowLeftIcon />
        Back to the library
      </button>

      <div className="pathway-meta" style={{ marginBottom: '0.75rem' }}>
        <span className="id-badge">{pathway.id}</span>
        <span className="chip">Start a Business</span>
        <span className="chip">Business Structures</span>
      </div>
      <h1 className="slide-title">{pathway.name}</h1>
      <p className="slide-kicker">{pathway.whoFor}</p>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-body">
          <div className="qa-block">
            <span className="eyebrow">What?</span>
            <h3>Overview</h3>
            <p>{pathway.overview}</p>
          </div>

          <div className="qa-block">
            <span className="eyebrow">Why?</span>
            <h3>Who it's for &amp; advantages</h3>
            <p style={{ marginBottom: '0.75rem' }}>
              <strong>Recommended when:</strong> {pathway.recommendedWhen}
            </p>
            <ul className="dot-list">
              {pathway.advantages.split('; ').map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <div className="qa-block">
            <span className="eyebrow">How?</span>
            <h3>Process</h3>
            {pathway.steps ? (
              <ol className="steps-ol">
                {pathway.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            ) : (
              <p>
                {pathway.requiredDocuments
                  ? `Required documents: ${pathway.requiredDocuments}.`
                  : 'Detailed step-by-step process not yet documented in the tracker for this pathway.'}
              </p>
            )}
            <div className="complexity-note" style={{ marginTop: '1rem' }}>
              <span>
                <strong>Limitations:</strong> {pathway.limitations}
              </span>
            </div>
          </div>

          <div className="qa-block" style={{ marginBottom: 0 }}>
            <span className="eyebrow">What's next?</span>
            <h3>Related operations &amp; FAQ</h3>
            <div className="related-list" style={{ marginBottom: pathway.faq ? '1rem' : 0 }}>
              {opsFor(pathway.relatedOps).map((op) => (
                <span key={op.id} className="related-item">
                  <span className="id-badge">{op.id}</span>
                  {op.area}
                </span>
              ))}
            </div>
            {pathway.faq && (
              <p style={{ margin: 0 }}>
                <strong>Q: {pathway.faq.q}</strong>
                <br />
                {pathway.faq.a}
              </p>
            )}
            <p className="review-line">
              Authorities involved: {pathway.authoritiesInvolved} · Last reviewed: {pathway.lastReviewed} ·
              Sources: {pathway.sources.join(', ')} · Tracker status: {pathway.status}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function LegalGrid({ onOpen }) {
  return (
    <div className="pathway-grid">
      {PATHWAYS_LEGAL.map((p) => (
        <div key={p.id} className="card pathway-card card-clickable">
          <div className="card-body">
            <div className="pathway-meta">
              <span className="id-badge">{p.id}</span>
            </div>
            <h3>{p.name}</h3>
            <p style={{ margin: 0, flex: 1 }}>{p.whoFor}</p>
            <button className="btn" onClick={() => onOpen(p.id)}>
              Read the full pathway
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

function OperationsTab() {
  return (
    <div className="card">
      <div className="card-body">
        <div className="resource-group" style={{ marginBottom: 0 }}>
          <span className="eyebrow">Mandatory once registered — not a separate way in</span>
          {OPERATIONS.map((o) => (
            <div className="resource-item" key={o.id}>
              <span className="id-badge">{o.id}</span>
              <div>
                <span className="resource-item-title">{o.area}</span>
                <p className="resource-item-desc">{o.covers}</p>
                <p className="resource-item-meta">
                  {o.keyPoint}
                  {o.timelineCost ? ` · ${o.timelineCost}` : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FundingTab() {
  const idea = PATHWAYS_FUNDING.filter((f) => f.stage === 'Idea-Stage')
  const established = PATHWAYS_FUNDING.filter((f) => f.stage === 'Established')
  const Group = ({ title, items }) => (
    <div className="card" style={{ marginBottom: '1.5rem' }}>
      <div className="card-head">{title}</div>
      <div className="card-body">
        <div className="resource-group" style={{ marginBottom: 0 }}>
          {items.map((f) => (
            <div className="resource-item" key={f.id}>
              <span className="id-badge">{f.id}</span>
              <div>
                <span className="resource-item-title">
                  {f.program} <span className="chip">{f.type}</span>
                </span>
                <p className="resource-item-desc">{f.overview}</p>
                <p className="resource-item-meta">
                  {f.entry}
                  {f.timeline ? ` · ${f.timeline}` : ''}
                  {f.resources ? ` · ${f.resources}` : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
  return (
    <>
      <Group title="Idea-Stage" items={idea} />
      <Group title="Established" items={established} />
    </>
  )
}

function ContentTab() {
  const sections = [...new Set(CONTENT.map((c) => c.section))]
  return (
    <>
      {sections.map((section) => (
        <div className="card" key={section} style={{ marginBottom: '1.5rem' }}>
          <div className="card-head">{section}</div>
          <div className="card-body">
            <div className="resource-group" style={{ marginBottom: 0 }}>
              {CONTENT.filter((c) => c.section === section).map((c) => (
                <div className="resource-item" key={c.id}>
                  <span className="id-badge">{c.id}</span>
                  <div>
                    <span className="resource-item-title">
                      {c.title} <span className="chip">{c.category}</span>
                    </span>
                    <p className="resource-item-desc">{c.purpose}</p>
                    <p className="resource-item-meta">
                      {c.format}
                      {c.status ? ` · Tracker status: ${c.status}` : ' · Not yet researched (Content Tracker)'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

function PartnersTab({ navigate }) {
  return (
    <div className="pathway-grid">
      {PARTNERS.map((p) => (
        <div key={p.id} className="card">
          <div className="card-body">
            <div className="pathway-meta">
              <span className="id-badge">{p.id}</span>
              <span className="chip">{p.category}</span>
            </div>
            <h3 style={{ fontSize: '1.02rem' }}>{p.name}</h3>
            <p style={{ margin: 0 }}>{p.services || 'Details not yet researched (Partner Tracker).'}</p>
            <p className="partner-lock">
              <LockIcon />
              Contact details are held by the Flare team —{' '}
              <button className="link-btn" onClick={() => navigate('ask')}>
                book a consultation
              </button>
              .
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

// Learn — a browsable view over all five real trackers. Every ID cited
// elsewhere in the app (Build's roadmap, Ask's chat) resolves to a real row
// somewhere in here.
export default function Learn({ params, navigate }) {
  const [tab, setTab] = useState(params?.pathwayId ? 'legal' : params?.tab ?? 'legal')
  const [openId, setOpenId] = useState(params?.pathwayId ?? null)
  const open = PATHWAYS_LEGAL.find((p) => p.id === openId)

  if (open) {
    return (
      <div className="container section">
        <LegalDetail pathway={open} onBack={() => setOpenId(null)} />
      </div>
    )
  }

  return (
    <div className="container section">
      <span className="eyebrow">Learn</span>
      <h1 className="slide-title">Knowledge Hub Library</h1>
      <p className="slide-kicker">
        Every pathway, partner, and content asset below is transcribed from Flare's own trackers —
        including the rows that are still incomplete.
      </p>

      <div className="chips" style={{ padding: 0, marginBottom: '2rem' }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            className="chip-btn"
            aria-pressed={tab === t.id}
            style={tab === t.id ? { background: 'var(--c-ocean-600)', color: '#fff' } : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="fade-swap" key={tab}>
        {tab === 'legal' && <LegalGrid onOpen={setOpenId} />}
        {tab === 'operations' && <OperationsTab />}
        {tab === 'funding' && <FundingTab />}
        {tab === 'content' && <ContentTab />}
        {tab === 'partners' && <PartnersTab navigate={navigate} />}
      </div>
    </div>
  )
}
