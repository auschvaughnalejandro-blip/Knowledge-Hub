import tokens from './tokens.json'

// Resolve "{color.navy-700}" style references inside semantic tokens.
const resolveRef = (value) =>
  typeof value === 'string'
    ? value.replace(/\{color\.([\w-]+)\}/g, (_, key) => tokens.color[key] || value)
    : value

// Map tokens.json onto :root CSS custom properties so the JSON stays the
// single source of truth for the whole look.
export function applyTokens() {
  const root = document.documentElement

  Object.entries(tokens.color).forEach(([key, value]) => {
    root.style.setProperty(`--c-${key}`, value)
  })

  Object.entries(tokens.semantic).forEach(([key, value]) => {
    root.style.setProperty(`--s-${key}`, resolveRef(value))
  })

  const type = tokens.typography
  root.style.setProperty('--font-display', type.display.family)
  root.style.setProperty('--font-heading', type.heading.family)
  root.style.setProperty('--font-body', type.body.family)

  Object.entries(type.scale).forEach(([key, value]) => {
    // "eyebrow" is a composite spec (size + case + tracking), styled in CSS directly.
    if (key === 'eyebrow') return
    root.style.setProperty(`--fs-${key}`, value)
  })

  Object.entries(tokens.radius).forEach(([key, value]) => {
    root.style.setProperty(`--r-${key}`, value)
  })

  Object.entries(tokens.shadow).forEach(([key, value]) => {
    root.style.setProperty(`--sh-${key}`, value)
  })

  Object.entries(tokens.spacing).forEach(([key, value]) => {
    root.style.setProperty(`--sp-${key}`, value)
  })
}

export default tokens
