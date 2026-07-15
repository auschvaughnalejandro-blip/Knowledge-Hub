import { Logo } from './Brand'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <div>
          <p>Sources: MOCI · QFZA · QFC · Invest Qatar · Startup Qatar — reviewed July 2026</p>
          <p className="demo-note">
            Capstone demo — a clickable preview, not the live product. Content is illustrative.
          </p>
        </div>
      </div>
    </footer>
  )
}
