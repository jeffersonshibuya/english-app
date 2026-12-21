import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)

// Android/Chrome offers its own install prompt; keep it for the "Instalar o app" button.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  window.__installPrompt = e
  window.dispatchEvent(new Event('eq-install-ready'))
})

// Installable app (PWA): register the service worker where the browser allows it.
// In development (npm run dev) there is no service worker, so changes always show up;
// remove any worker left over from a build opened on the same address.
if (import.meta.env.DEV && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    if (!regs.length) return
    Promise.all(regs.map((r) => r.unregister())).then(() => caches?.keys?.().then((ks) => Promise.all(ks.map((k) => caches.delete(k))))).then(() => location.reload())
  })
}
if (import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext && window.top === window.self) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => reg.active?.postMessage({ cache: [location.href, ...performance.getEntriesByType('resource').map((r) => r.name)] }))
      .catch(() => {})
  })
}
