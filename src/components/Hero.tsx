import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content container">
        <div className="hero-head">
          <h1 className="hero-title">As suas noites sem dormir estão chegando ao fim!</h1>
          <h2 className="hero-subtitle">
            Descubra como fazer o seu bebê dormir mais de 10 horas seguidas (de forma natural e gentil)
            e recupere o prazer das suas noites de sono tranquilas!
          </h2>
        </div>
        <div className="hero-method-block">
          <h3 className="hero-method">Conheça o método</h3>
        <h2 className="hero-brand">Bebê Dorminhoco</h2>
        <p className="hero-tagline">para bebês de 0 a 2 anos</p>
        <div className="hero-text">
          <p>
            A falta de sono crônica pode desencadear crises de ansiedade, déficit de atenção, 
            irritabilidade, sem falar das noites em claro com pais e bebês irritados. 
            <strong> É um balde de água fria</strong> na qualidade de vida da sua família.
          </p>
          <p>
            Por isso criamos o método Bebê Dorminhoco, totalmente online e em vídeos, para que 
            a harmonia de uma noite bem dormida volte ao seu lar. Além do curso online, você 
            terá acesso a uma <strong>Consultora do Sono certificada</strong> para tirar suas 
            dúvidas durante o todo o processo dentro da área de membros!
          </p>
        </div>
        <a href="https://pay.hotmart.com/V89990767F?checkoutMode=10" className="btn-primary hero-cta" target="_blank" rel="noopener noreferrer">
          Sim, quero o meu bebê dorminhoco
        </a>
        </div>
      </div>
    </section>
  )
}
