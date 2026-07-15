import { useEffect, useMemo, useState } from 'react'
import { CUSTOMER_TYPE_OPTIONS, STAGE_OPTIONS, buildFounderRoadmap } from '../logic/matchPathway'
import { VALIDATE_MILESTONES } from '../data/founderMilestones'
import { CAFE_ROADMAP } from '../data/cafeRoadmap'
import { reactToCount, reactToNote } from '../logic/mockAdaptiveEngine'
import {
  CheckCircleIcon,
  AlertIcon,
  InfoIcon,
  LockIcon,
  ArrowRightIcon,
} from '../components/Icons'

const MILESTONE_STORAGE_KEY = 'flare-validate-milestones-v1'

function loadMilestoneState() {
  try {
    const raw = localStorage.getItem(MILESTONE_STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // corrupt or inaccessible storage — start fresh
  }
  return { checked: {}, counts: {}, insertedSteps: [] }
}

// Interactive Validate checklist — a mocked stand-in for adaptive AI
// reasoning (see mockAdaptiveEngine.js header for the honest limits of that).
// Scoped to PATH-001 (café / local-public) via the caller.
function ValidateChecklist() {
  const [state, setState] = useState(loadMilestoneState)
  const [noteDraft, setNoteDraft] = useState('')
  const [reaction, setReaction] = useState(null)

  useEffect(() => {
    localStorage.setItem(MILESTONE_STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const allMilestones = [...VALIDATE_MILESTONES, ...state.insertedSteps]
  const byId = (id) => allMilestones.find((m) => m.id === id)

  const isSatisfied = (m) =>
    m.kind === 'counter' ? (state.counts[m.id] || 0) >= m.goal : Boolean(state.checked[m.id])

  const isLocked = (m) => {
    if (!m.requires) return false
    const dep = byId(m.requires)
    return dep ? !isSatisfied(dep) : false
  }

  const toggleCheck = (m) => {
    if (isLocked(m)) return
    setState((s) => ({ ...s, checked: { ...s.checked, [m.id]: !s.checked[m.id] } }))
  }

  const increment = (m) => {
    if (isLocked(m)) return
    const next = Math.min((state.counts[m.id] || 0) + 1, m.goal)
    setState((s) => ({ ...s, counts: { ...s.counts, [m.id]: next } }))
    setReaction(reactToCount(m, next))
  }

  const submitNote = (e) => {
    e.preventDefault()
    const text = noteDraft.trim()
    if (!text) return
    setNoteDraft('')
    const hit = reactToNote(text)
    setState((s) => ({
      ...s,
      insertedSteps:
        hit?.insertStep && !s.insertedSteps.some((x) => x.id === hit.insertStep.id)
          ? [...s.insertedSteps, hit.insertStep]
          : s.insertedSteps,
    }))
    setReaction(
      hit?.response ??
        "Logged — that doesn't match a pattern this mock reacts to yet. That's the honest limit of a rule-based demo; the live AI path in Ask would actually read this.",
    )
  }

  return (
    <div className="resource-group">
      <span className="eyebrow">Validate checklist — interactive mock</span>
      <ul className="task-list">
        {allMilestones.map((m) => {
          const locked = isLocked(m)
          const satisfied = isSatisfied(m)
          return (
            <li className="task" key={m.id}>
              {m.kind === 'checkbox' ? (
                <input
                  type="checkbox"
                  checked={Boolean(state.checked[m.id])}
                  disabled={locked}
                  onChange={() => toggleCheck(m)}
                  aria-label={m.text}
                />
              ) : (
                <CheckCircleIcon style={{ opacity: satisfied ? 1 : 0.35 }} />
              )}
              <span>
                {m.text}
                {m.kind === 'counter' && ` — ${state.counts[m.id] || 0}/${m.goal}`}
              </span>
              {m.kind === 'counter' && !locked && (
                <button type="button" className="link-btn" onClick={() => increment(m)}>
                  +1
                </button>
              )}
              {locked && (
                <span className="partner-lock">
                  <LockIcon />
                  complete the previous step first
                </span>
              )}
            </li>
          )
        })}
      </ul>

      <form className="chat-input" onSubmit={submitNote}>
        <input
          type="text"
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          placeholder="Log what happened (e.g. a customer said the price was too high)"
          aria-label="Log a validation update"
        />
        <button className="btn" type="submit">
          Log
        </button>
      </form>

      {reaction && (
        <div className="complexity-note">
          <InfoIcon />
          <span>{reaction}</span>
        </div>
      )}
    </div>
  )
}

// Normalizes a content / funding / ops row into a common shape for the
// resource-list renderer below — the underlying trackers use different
// field names (purpose vs overview vs covers) for the same idea.
function normalize(kind, item) {
  if (kind === 'content') {
    return { id: item.id, title: item.title, desc: item.purpose, meta: item.format }
  }
  if (kind === 'funding') {
    return { id: item.id, title: item.program, desc: item.overview, meta: item.entry }
  }
  return { id: item.id, title: item.area, desc: item.covers, meta: item.timelineCost }
}

function ResourceGroup({ label, kind, items, emptyNote }) {
  if (!items.length) {
    return emptyNote ? (
      <div className="resource-group">
        <span className="eyebrow">{label}</span>
        <p className="review-line" style={{ border: 'none', padding: 0, margin: 0 }}>
          {emptyNote}
        </p>
      </div>
    ) : null
  }
  return (
    <div className="resource-group">
      <span className="eyebrow">{label}</span>
      {items.map((raw) => {
        const r = normalize(kind, raw)
        return (
          <div className="resource-item" key={r.id}>
            <span className="id-badge">{r.id}</span>
            <div>
              <span className="resource-item-title">{r.title}</span>
              {r.desc && <p className="resource-item-desc">{r.desc}</p>}
              {r.meta && <p className="resource-item-meta">{r.meta}</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function PartnerGroup({ items, navigate }) {
  if (!items.length) return null
  return (
    <div className="resource-group">
      <span className="eyebrow">Ecosystem partners</span>
      {items.map((p) => (
        <div className="resource-item" key={p.id}>
          <span className="id-badge">{p.id}</span>
          <div>
            <span className="resource-item-title">
              {p.name} <span className="chip">{p.category}</span>
            </span>
            {p.services && <p className="resource-item-desc">{p.services}</p>}
            <p className="partner-lock">
              <LockIcon />
              Contact details are held by the Flare team —{' '}
              <button className="link-btn" onClick={() => navigate('ask')}>
                book a consultation
              </button>{' '}
              for an introduction.
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

// Flare LaunchPath — the flagship screen. This is a deterministic matching
// engine, not a live AI call: two real intake questions run against the
// actual Pathway Tracker's own "Recommended When" text, and the roadmap is
// assembled from real PATH-/OPS-/CONT-/PART- rows. See src/logic/matchPathway.js.
export default function Build({ params, navigate }) {
  const [customerTypeId, setCustomerTypeId] = useState(params?.customerTypeId ?? 'local-public')
  const [stageId, setStageId] = useState(params?.stageId ?? 'idea')
  const [activeStage, setActiveStage] = useState('validate')
  const [editingIntake, setEditingIntake] = useState(false)

  const { pathway, matchedOn, stages } = useMemo(
    () => buildFounderRoadmap({ customerTypeId, stageId }),
    [customerTypeId, stageId],
  )
  const stageData = stages.find((s) => s.key === activeStage)

  // The café sample roadmap drives the primary content whenever the intake
  // lands on PATH-001 — the demo's flagship "I want to establish a café"
  // story. Other pathways keep the sparser tracker-assembled view.
  const cafe = pathway.id === CAFE_ROADMAP.pathwayId ? CAFE_ROADMAP : null
  const cafeStage = cafe ? cafe.stages[activeStage] : null

  const customerLabel = CUSTOMER_TYPE_OPTIONS.find((o) => o.id === customerTypeId).label
  const stageLabel = STAGE_OPTIONS.find((o) => o.id === stageId).label

  return (
    <div className="container section">
      <span className="eyebrow">Flare LaunchPath</span>
      <h1 className="slide-title">Your personalized roadmap</h1>
      {cafe && <p className="slide-kicker">“{cafe.prompt}”</p>}

      <div className="intake-summary">
        <span>
          <strong>Your answers:</strong> {customerLabel} · {stageLabel}
        </span>
        <button className="link-btn" onClick={() => setEditingIntake((v) => !v)}>
          {editingIntake ? 'Done' : 'Change'}
        </button>
      </div>

      {editingIntake && (
        <>
          <div className="intake-block">
            <h3>What will your business primarily do?</h3>
            <div className="intake-options" role="radiogroup" aria-label="Business activity">
              {CUSTOMER_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  className={`intake-option${customerTypeId === opt.id ? ' selected' : ''}`}
                  role="radio"
                  aria-checked={customerTypeId === opt.id}
                  onClick={() => setCustomerTypeId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="intake-block">
            <h3>What stage are you at?</h3>
            <div className="intake-options intake-options-2col" role="radiogroup" aria-label="Founder stage">
              {STAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  className={`intake-option${stageId === opt.id ? ' selected' : ''}`}
                  role="radio"
                  aria-checked={stageId === opt.id}
                  onClick={() => setStageId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="match-result fade-swap" key={pathway.id}>
        <span className="eyebrow">Snapshot</span>
        <h2>
          {pathway.name} <span className="id-badge">{pathway.id}</span>
        </h2>

        {cafe ? (
          <>
            <div className="snapshot-grid">
              {cafe.snapshot.facts.map((f) => (
                <div className="snapshot-fact" key={f.label}>
                  <span className="eyebrow">{f.label}</span>
                  <p>{f.value}</p>
                </div>
              ))}
            </div>
            <div className="complexity-note future-ready">
              <InfoIcon />
              <span>
                <strong>Today’s priority — </strong>
                {cafe.snapshot.todaysPriority}
              </span>
            </div>
          </>
        ) : (
          <p className="snapshot-overview">{pathway.overview}</p>
        )}

        <details className="pathway-details">
          <summary>Why this pathway matched · advantages & limitations</summary>
          <blockquote className="match-quote">
            "{matchedOn}"
            <cite>— Pathway Tracker, Recommended When</cite>
          </blockquote>
          <div className="advantage-chips">
            {pathway.advantages.split('; ').map((a) => (
              <span className="chip" key={a}>{a}</span>
            ))}
          </div>
          <div className="complexity-note" style={{ marginTop: '0.85rem' }}>
            <AlertIcon />
            <span>{pathway.limitations}</span>
          </div>
          <p className="review-line">
            Authorities involved: {pathway.authoritiesInvolved} · Last reviewed: {pathway.lastReviewed}
          </p>
        </details>
      </div>

      <div className="stepper" role="tablist" aria-label="Journey stages">
        {stages.map((s) => (
          <button
            key={s.key}
            className="step"
            role="tab"
            aria-selected={activeStage === s.key}
            aria-pressed={activeStage === s.key}
            onClick={() => setActiveStage(s.key)}
          >
            <span className="step-shape serif">{s.name}</span>
            <span className="step-q">{s.question}</span>
          </button>
        ))}
      </div>

      <div className="stage-panel fade-swap" key={`${pathway.id}-${stageId}-${activeStage}`} role="tabpanel">
        <h3>
          {stageData.name}
          <span className="q">{stageData.question}</span>
        </h3>

        {cafe ? (
          <CafeStageBody
            activeStage={activeStage}
            cafeStage={cafeStage}
            showChecklist={activeStage === 'validate'}
          />
        ) : (
          <TrackerStageBody
            activeStage={activeStage}
            stageId={stageId}
            pathway={pathway}
            stageData={stageData}
            navigate={navigate}
          />
        )}
      </div>

      {cafe ? (
        <p className="sources-note">{cafe.sourcesNote}</p>
      ) : (
        <div className="complexity-note future-ready" style={{ marginBottom: '2.5rem' }}>
          <InfoIcon />
          <span>
            Every item above cites a real tracker ID — click through to Learn to see the full source
            row.{' '}
            <button className="link-btn" onClick={() => navigate('learn')}>
              Open the Pathway Library <ArrowRightIcon style={{ width: 14, height: 14, display: 'inline' }} />
            </button>
          </span>
        </div>
      )}
    </div>
  )
}

// Clean, document-style rendering of the café sample roadmap for one stage:
// guidance points, an optional numbered licensing sequence, a "This week"
// action list, and a "Today's priority" callout — no tracker resource lists.
function CafeStageBody({ activeStage, cafeStage, showChecklist }) {
  if (!cafeStage) return null
  return (
    <>
      {cafeStage.intro && <p className="stage-intro">{cafeStage.intro}</p>}

      {cafeStage.points && (
        <ul className="stage-points">
          {cafeStage.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}

      {cafeStage.sequence && (
        <ol className="stage-sequence">
          {cafeStage.sequence.map((step) => {
            const [head, ...rest] = step.split(' — ')
            return (
              <li key={step}>
                <strong>{head}</strong>
                {rest.length ? ` — ${rest.join(' — ')}` : ''}
              </li>
            )
          })}
        </ol>
      )}

      {showChecklist && (
        <div className="primary-zone">
          <ValidateChecklist />
        </div>
      )}

      {cafeStage.thisWeek && (
        <div className="this-week">
          <span className="eyebrow">This week</span>
          <ul className="stage-points">
            {cafeStage.thisWeek.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      {cafeStage.todaysPriority && (
        <div className="complexity-note future-ready">
          <InfoIcon />
          <span>
            <strong>Today’s priority — </strong>
            {cafeStage.todaysPriority}
          </span>
        </div>
      )}
    </>
  )
}

// The original tracker-assembled view — kept for the non-café pathways
// (PATH-002 / PATH-003), which don't have an authored sample roadmap.
function TrackerStageBody({ activeStage, stageId, pathway, stageData, navigate }) {
  return (
    <>
      {activeStage === 'launch' && pathway.steps && (
        <div className="primary-zone">
          <div className="resource-group">
            <span className="eyebrow">Registration steps — {pathway.id}</span>
            <ul className="task-list">
              {pathway.steps.map((step, i) => (
                <li className="task" key={i}>
                  <CheckCircleIcon />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeStage === 'operate' && stageData.ops.length > 0 && (
        <div className="primary-zone">
          <ResourceGroup label="Operations to set up" kind="ops" items={stageData.ops} />
        </div>
      )}

      {(stageData.funding.length > 0 ||
        stageData.partners.length > 0 ||
        (activeStage === 'grow' && stageId === 'idea')) && (
        <div className="secondary-panel">
          <span className="eyebrow">Resources for this stage</span>
          <ResourceGroup
            label="Funding & programs"
            kind="funding"
            items={stageData.funding}
            emptyNote={
              activeStage === 'grow' && stageId === 'idea'
                ? 'Established-stage funding (Al Dhameen, Startup Qatar GROW, QBIC LAP, Invest Qatar Gateway) unlocks once you mark yourself as Established above.'
                : null
            }
          />
          <PartnerGroup items={stageData.partners} navigate={navigate} />
        </div>
      )}

      {stageData.content.length > 0 && (
        <p className="guide-footer-link">
          <InfoIcon style={{ width: 14, height: 14 }} />
          {stageData.content.length} recommended guide{stageData.content.length > 1 ? 's' : ''} for this
          stage —{' '}
          <button className="link-btn" onClick={() => navigate('learn', { tab: 'content' })}>
            open in the Content Library{' '}
            <ArrowRightIcon style={{ width: 12, height: 12, display: 'inline' }} />
          </button>
        </p>
      )}

      {!stageData.ops.length &&
        !stageData.funding.length &&
        !stageData.partners.length &&
        activeStage !== 'launch' && (
          <div className="complexity-note">
            <InfoIcon />
            <span>Nothing tracked for this stage yet under the current answers.</span>
          </div>
        )}
    </>
  )
}
