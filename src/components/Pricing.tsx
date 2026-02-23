import './Pricing.css'

const benefits = [
  'Most trusted baby sleep course',
  '+100k families in 40+ countries',
  'Certified Sleep Consultant support',
  '1-year access (Course + Consultant)',
  '7-day money-back guarantee',
]

export default function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <h2 className="pricing-title">Special Offer</h2>
        <p className="pricing-subtitle">for a limited time</p>
        <div className="pricing-card">
          <ul className="pricing-benefits">
            {benefits.map((item, i) => (
              <li key={i}>✔ {item}</li>
            ))}
          </ul>
          <div className="pricing-values">
            <p className="price-main">$27</p>
          </div>
          <a href="https://pay.hotmart.com/I103988905G?checkoutMode=10" className="btn-primary pricing-cta" target="_blank" rel="noopener noreferrer">
            BUY NOW
          </a>
        </div>
      </div>
    </section>
  )
}
