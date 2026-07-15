import tokens from '../brand/applyTokens'

const star = tokens.motif['four-point-star']
const sparkle = tokens.motif.sparkle

// The concave four-point diamond from the deck (logo container / watermark).
export function StarMotif({ className, fill = 'currentColor' }) {
  return (
    <svg className={className} viewBox={star.viewBox} aria-hidden="true" focusable="false">
      <path d={star.path} fill={fill} />
    </svg>
  )
}

// The small twinkle that follows the "flare" wordmark.
export function Sparkle({ className, fill = 'currentColor' }) {
  return (
    <svg className={className} viewBox={sparkle.viewBox} aria-hidden="true" focusable="false">
      <path d={sparkle.path} fill={fill} />
    </svg>
  )
}

// Wordmark + Arabic script beside the diamond mark, per the deck's logo lockup.
export function Logo() {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <path d={star.path} fill="#FFFFFF" opacity="0.14" />
        <path d={star.path} fill="none" stroke="#56C1E8" strokeWidth="2" />
      </svg>
      <span className="logo-text">
        <span className="logo-word serif">
          flare
          <Sparkle fill="#56C1E8" />
        </span>
        <span className="logo-arabic" lang="ar" dir="rtl">
          فلير
        </span>
      </span>
    </span>
  )
}
