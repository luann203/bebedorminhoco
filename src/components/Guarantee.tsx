import './Guarantee.css'

export default function Guarantee() {
  return (
    <section className="guarantee">
      <div className="container">
        <div className="guarantee-seal">
          <div className="guarantee-seal-ring">
            <div className="guarantee-seal-body">
              <span className="guarantee-seal-icon">✓</span>
              <span className="guarantee-seal-days">7 dias</span>
              <span className="guarantee-seal-label">garantia</span>
            </div>
          </div>
        </div>
        <h2 className="guarantee-title">Eu assumo o risco por você!</h2>
        <p className="guarantee-text">
          Conheça nosso método! Se em até <strong>7 dias</strong> não ficar satisfeita com a 
          compra (o que eu acho muito difícil), devolvemos seu investimento integralmente!
        </p>
      </div>
    </section>
  )
}
