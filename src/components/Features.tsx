import './Features.css'

export default function Features() {
  return (
    <section className="features">
      <div className="container">
        <h2 className="features-title">What you'll discover:</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-emoji">🌙</span>
            <h3>Myths and truths about baby sleep</h3>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">🧠</span>
            <h3>How to master the 3 mechanisms behind sleep</h3>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">🛏️</span>
            <h3>Strategies for better daytime and nighttime sleep</h3>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">👶</span>
            <h3>How to put it into practice for your reality</h3>
          </div>
        </div>
      </div>
    </section>
  )
}
