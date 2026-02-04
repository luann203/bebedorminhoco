import './Features.css'

export default function Features() {
  return (
    <section className="features">
      <div className="container">
        <h2 className="features-title">O que você vai descobrir nele:</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-emoji">🌙</span>
            <h3>Mitos e verdades sobre o sono dos bebês</h3>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">🧠</span>
            <h3>Como dominar os 3 mecanismos responsáveis pelo sono</h3>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">🛏️</span>
            <h3>Quais as estratégias para o bom sono diurno e noturno</h3>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">👶</span>
            <h3>Como colocar em prática adaptando à sua realidade</h3>
          </div>
        </div>
      </div>
    </section>
  )
}
