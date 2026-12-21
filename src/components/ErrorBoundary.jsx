import { Component } from 'react'

// Catches a crash in one screen and shows a friendly message instead of a frozen app.
// resetKey: when it changes (the child goes to another screen), the screen is tried again.
// onHome: back to a safe screen; without it the button reloads the app.
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Tela com erro:', error, info?.componentStack)
  }

  componentDidUpdate(prev) {
    if (this.state.error && prev.resetKey !== this.props.resetKey) this.setState({ error: null })
  }

  home = () => {
    this.setState({ error: null })
    if (this.props.onHome) this.props.onHome()
    else window.location.reload()
  }

  render() {
    if (!this.state.error) return this.props.children
    // A new version was published while the app was open: its files changed, so reload.
    const stale = /dynamically imported module|Loading chunk|Importing a module script failed/i.test(String(this.state.error?.message))
    return (
      <div className="crash" role="alert">
        <div className="crash-card">
          <div className="crash-emoji" aria-hidden>🦉</div>
          <h2>Ops! Algo deu errado aqui.</h2>
          <p>{stale ? 'O jogo foi atualizado. Toque em recarregar para continuar.' : 'Não se preocupe: seu progresso está salvo. Vamos voltar e tentar de novo.'}</p>
          <div className="crash-actions">
            {!stale && <button className="btn btn-primary" onClick={this.home}>Voltar ao início</button>}
            <button className={`btn ${stale ? 'btn-primary' : 'btn-light'}`} onClick={() => window.location.reload()}>Recarregar</button>
          </div>
        </div>
      </div>
    )
  }
}
