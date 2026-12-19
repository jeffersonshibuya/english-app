import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const standalone = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

// "Install the app" button: uses the browser's own prompt where there is one, otherwise shows the steps.
export default function InstallButton({ fallback = null }) {
  const [ready, setReady] = useState(() => !!window.__installPrompt)
  const [help, setHelp] = useState(false)
  useEffect(() => {
    const on = () => setReady(true)
    window.addEventListener('eq-install-ready', on)
    return () => window.removeEventListener('eq-install-ready', on)
  }, [])
  if (standalone() || window.top !== window.self) return fallback

  const install = async () => {
    const p = window.__installPrompt
    if (p) {
      p.prompt()
      await p.userChoice.catch(() => {})
      window.__installPrompt = null
      setReady(false)
    } else setHelp(true)
  }

  return (
    <>
      <motion.button className="install-btn" whileTap={{ scale: 0.94 }} onClick={install}>
        📲 {ready ? 'Instalar o app' : 'Como instalar o app'}
      </motion.button>
      <AnimatePresence>
        {help && (
          <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setHelp(false)}>
            <motion.div className="modal" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <h2>📲 Colocar na tela inicial</h2>
                <button className="icon-btn dark" onClick={() => setHelp(false)} aria-label="Fechar">✕</button>
              </div>
              {isIOS() ? (
                <ol className="install-steps">
                  <li>Abra este jogo no <b>Safari</b>.</li>
                  <li>Toque no botão <b>Compartilhar</b> (o quadrado com a seta ⬆️).</li>
                  <li>Escolha <b>Adicionar à Tela de Início</b> e toque em <b>Adicionar</b>.</li>
                  <li>Abra pelo ícone da coruja 🦉: o jogo fica em tela cheia, como um app.</li>
                </ol>
              ) : (
                <ol className="install-steps">
                  <li>Abra este jogo no <b>Chrome</b>.</li>
                  <li>Toque no menu <b>⋮</b> (canto de cima).</li>
                  <li>Escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li>
                  <li>Abra pelo ícone da coruja 🦉 na tela do celular.</li>
                </ol>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
