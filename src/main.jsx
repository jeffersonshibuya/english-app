import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Android/Chrome offers its own install prompt; keep it for the "Instalar o app" button.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  window.__installPrompt = e
  window.dispatchEvent(new Event('eq-install-ready'))
})

// Installable app (PWA): register the service worker where the browser allows it.
if ('serviceWorker' in navigator && window.isSecureContext && window.top === window.self) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => reg.active?.postMessage({ cache: [location.href, ...performance.getEntriesByType('resource').map((r) => r.name)] }))
      .catch(() => {})
  })
}
