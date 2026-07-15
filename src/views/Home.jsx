import { IA_SECTIONS } from '../data/iaSections'
import { StarMotif } from '../components/Brand'
import { BookIcon, ChatIcon, CompassIcon, ArrowRightIcon } from '../components/Icons'

const STATS = [
  { num: '#73', label: 'Global Startup Ecosystem Index' },
  { num: '43.5%', label: "Qatar's ecosystem growth rate — among the fastest in the GCC" },
  { num: '97%', label: 'of companies are SMEs' },
  { num: '<1000', label: 'startups in Qatar today' },
]

const LAYERS = [
  {
    view: 'learn',
    title: 'Learn',
    Icon: BookIcon,
    desc: 'Free guides, templates, and resources — every pathway explained the same way.',
    go: 'Browse the Pathway Library',
  },
  {
    view: 'ask',
    title: 'Ask',
    Icon: ChatIcon,
    desc: 'Personalized guidance for Qatar-specific questions, with cited sources.',
    go: 'Chat with Flare Spark',
  },
  {
    view: 'build',
    title: 'Build',
    Icon: CompassIcon,
    desc: 'Consultations, vetted partners, and a personalized roadmap from idea to launch.',
    go: 'Open Flare LaunchPath',
  },
]

const GAP_ROWS = [
  ['Information', 'Guidance'],
  ['Same journey for everyone', 'Personalized journey'],
  ['Public portal', 'Community-backed'],
  ['One-time lookup', 'Ongoing relationship'],
  ['Explains the ecosystem', 'Helps founders execute'],
]

const ECOSYSTEM = ['Startup Qatar', 'MOCI', 'QDB', 'QBIC', 'QRDI / Innolight', 'QFC']

export default function Home({ navigate }) {
  return (
    <>
      <section className="hero">
        <StarMotif className="hero-star" fill="#FFFFFF" />
        <div className="container hero-content">
          <h1 className="hero-title">Flare Knowledge Hub</h1>
          <p className="hero-sub">
            Transforming Qatar's entrepreneurial ecosystem into a guided, personalized founder
            experience.
          </p>
          <div className="hero-actions">
            <button className="btn btn-on-dark" onClick={() => navigate('build')}>
              Build my roadmap
              <ArrowRightIcon />
            </button>
            <button className="btn" onClick={() => navigate('learn')}>
              Explore the Hub
            </button>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="slide-title">Why this matters now</h2>
        <p className="slide-kicker">Information alone isn't enough anymore.</p>
        <div className="stat-row">
          {STATS.map((s) => (
            <div key={s.num}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="stat-takeaway">
          Qatar's startup ecosystem is growing quickly — but founders don't just need information.
          They need guided execution, trusted support, and step-by-step clarity to act on it.
        </p>
      </section>

      <div className="navy-band">
        <div className="container">
          <p className="quote">
            “Google Maps doesn't own the roads. It makes navigating them easier.”
          </p>
          <p className="attribution">
            Startup Qatar provides the roads. Flare Knowledge Hub provides the navigation.
          </p>
        </div>
      </div>

      <section className="container section">
        <h2 className="slide-title">The Solution</h2>
        <p className="slide-kicker">Three layers, one guided experience.</p>
        <div className="layer-grid">
          {LAYERS.map(({ view, title, Icon, desc, go }) => (
            <button
              key={view}
              className="card card-clickable layer-card"
              onClick={() => navigate(view)}
            >
              <div className="card-head">
                <Icon />
                {title}
              </div>
              <div className="card-body">
                <p style={{ margin: 0 }}>{desc}</p>
                <span className="go">
                  {go}
                  <ArrowRightIcon />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <h2 className="slide-title">Why Flare?</h2>
        <p className="slide-kicker">The gap between finding information and getting it done.</p>
        <div className="compare-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Startup Qatar</th>
                <th scope="col">Flare Knowledge Hub</th>
              </tr>
            </thead>
            <tbody>
              {GAP_ROWS.map(([left, right]) => (
                <tr key={left}>
                  <td>{left}</td>
                  <td>{right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <h2 className="slide-title">Inside the Hub</h2>
        <p className="slide-kicker">
          One information architecture — every piece of content has exactly one home.
        </p>
        <div className="pathway-grid">
          {IA_SECTIONS.map((s) => (
            <div key={s.name} className="card">
              <div className="card-body">
                <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.02rem' }}>{s.name}</h3>
                <p style={{ margin: 0, fontSize: 'var(--fs-small)' }}>{s.subs}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <h2 className="slide-title">A strong ecosystem already exists</h2>
        <p className="slide-kicker">
          This initiative isn't about replacing it — it's about helping founders find and use it.
        </p>
        <div className="pill-strip">
          {ECOSYSTEM.map((org) => (
            <span key={org} className="pill">
              {org}
            </span>
          ))}
        </div>
      </section>
    </>
  )
}
