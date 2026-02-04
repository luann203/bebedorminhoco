import './Pricing.css'

const benefits = [
  'Curso de sono mais validado do Brasil',
  '+100 mil famílias em + de 40 países',
  'Acompanhamento Consultora de Sono',
  'Acesso por 1 ano (Curso e Consultora)',
  'Garantia de 7 dias para reembolso',
]

export default function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <h2 className="pricing-title">Promoção Especial</h2>
        <p className="pricing-subtitle">por tempo limitado</p>
        <div className="pricing-card">
          <ul className="pricing-benefits">
            {benefits.map((item, i) => (
              <li key={i}>✔ {item}</li>
            ))}
          </ul>
          <div className="pricing-values">
            <p className="price-main">R$ 1.570,00</p>
            <p className="price-installments">12x de R$ 59,58</p>
            <p className="price-cash">ou R$ 597,00 à vista</p>
          </div>
          <a href="https://pay.hotmart.com/V89990767F?checkoutMode=10" className="btn-primary pricing-cta" target="_blank" rel="noopener noreferrer">
            COMPRE AGORA
          </a>
        </div>
      </div>
    </section>
  )
}
