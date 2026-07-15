import { Logo } from './Brand'
import { HomeIcon, BookIcon, ChatIcon, CompassIcon } from './Icons'

const LINKS = [
  { view: 'home', label: 'Home', Icon: HomeIcon },
  { view: 'learn', label: 'Learn', Icon: BookIcon },
  { view: 'ask', label: 'Ask', Icon: ChatIcon },
  { view: 'build', label: 'Build', Icon: CompassIcon },
]

export default function Navbar({ view, navigate }) {
  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="container nav-inner">
        <button onClick={() => navigate('home')} aria-label="Flare Knowledge Hub home">
          <Logo />
        </button>
        <div className="nav-links">
          {LINKS.map(({ view: v, label, Icon }) => (
            <button
              key={v}
              className={`nav-link${view === v ? ' active' : ''}`}
              aria-current={view === v ? 'page' : undefined}
              onClick={() => navigate(v)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
