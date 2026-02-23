import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content container">
        <div className="hero-head">
          <h1 className="hero-title">Your sleepless nights are coming to an end!</h1>
          <h2 className="hero-subtitle">
            Discover how to get your baby sleeping more than 10 hours straight (naturally and gently)
            and enjoy peaceful nights of sleep again!
          </h2>
        </div>
        <div className="hero-method-block">
          <h3 className="hero-method">Discover the method</h3>
        <h2 className="hero-brand">Sleepy Baby</h2>
        <p className="hero-tagline">for babies 0 to 2 years old</p>
        <div className="hero-text">
          <p>
            Chronic sleep deprivation can trigger anxiety, attention deficits,
            irritability—not to mention endless nights with exhausted parents and fussy babies.
            <strong> It takes a real toll</strong> on your family's quality of life.
          </p>
          <p>
            That's why we created the Sleepy Baby method, fully online and video-based, so
            the peace of a good night's sleep can return to your home. Besides the online course, you
            get access to a <strong>certified Sleep Consultant</strong> to answer your
            questions throughout the entire process inside the members' area!
          </p>
        </div>
        <a href="https://pay.hotmart.com/I103988905G?checkoutMode=10" className="btn-primary hero-cta" target="_blank" rel="noopener noreferrer">
          Yes, I want my sleepy baby
        </a>
        </div>
      </div>
    </section>
  )
}
