import React from 'react'
import ReactDOM from 'react-dom/client'
import { applyTokens } from './brand/applyTokens'
import App from './App.jsx'
import './index.css'

// Brand tokens (src/brand/tokens.json) → CSS custom properties, before first paint.
applyTokens()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
