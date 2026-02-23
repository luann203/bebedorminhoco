import './Guarantee.css'

export default function Guarantee() {
  return (
    <section className="guarantee">
      <div className="container">
        <div className="guarantee-seal">
          <div className="guarantee-seal-ring">
            <div className="guarantee-seal-body">
              <span className="guarantee-seal-icon">✓</span>
              <span className="guarantee-seal-days">7 days</span>
              <span className="guarantee-seal-label">guarantee</span>
            </div>
          </div>
        </div>
        <h2 className="guarantee-title">I take the risk for you!</h2>
        <p className="guarantee-text">
          Try our method! If within <strong>7 days</strong> you're not satisfied with your
          purchase (which I find very unlikely), we'll refund your investment in full!
        </p>
      </div>
    </section>
  )
}
