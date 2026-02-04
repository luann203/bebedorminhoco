import './Testimonials.css'

const testimonials = [
  {
    text: 'Em menos de 2 semanas meu bebê passou a dormir a noite inteira. Eu não acreditava que era possível! Recuperei meu sono e minha sanidade. Recomendo demais.',
    author: 'Ariela',
    role: 'Mãe do Noah',
  },
  {
    text: 'Estava exausta, no limite. O método me deu clareza e um passo a passo que funcionou. Hoje meu filho dorme mais de 10 horas e acordamos todos felizes.',
    author: 'Deborah',
    role: 'Mãe do Benício',
  },
  {
    text: 'Seguindo as etapas com calma, em poucos dias já vimos diferença. A consultora tirou todas as minhas dúvidas. Vale cada centavo!',
    author: 'Margarida',
    role: 'Mãe da Alice',
  },
  {
    text: 'Meu bebê acordava a cada 2 horas. Depois do curso, em cerca de 15 dias, passou a dormir 11h seguidas. Mudou nossa vida em casa.',
    author: 'Vanect',
    role: 'Mãe da Luna',
  },
  {
    text: 'Adiei por meses com medo de não dar certo. Quando comecei, me arrependi de não ter feito antes. Método gentil e que realmente funciona.',
    author: 'Melinas',
    role: 'Mãe do Theo',
  },
  {
    text: 'Finalmente consegui organizar a rotina do meu bebê. As sonecas e o sono noturno se encaixaram. Sou outra pessoa e ele também!',
    author: 'Nat',
    role: 'Mãe da Helena',
  },
  {
    text: 'Tinha dúvidas se ia funcionar pro meu caso. Acompanhei as aulas, tirei dúvidas e hoje temos noites de sono de verdade. Gratidão!',
    author: 'Tmello',
    role: 'Mãe do Gael',
  },
  {
    text: 'O ambiente de sono fez toda a diferença! Seguindo as orientações do quarto e dos rituais, meu bebê passou a dormir muito melhor.',
    author: 'Camila',
    role: 'Mãe do Arthur',
  },
  {
    text: 'Depois de meses dormindo mal, em 10 dias já estávamos em outra. O suporte é incrível e o método é super claro. Indico para todas!',
    author: 'Renata',
    role: 'Mãe da Sofia',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="testimonials-title">Será que funciona mesmo?</h2>
        <p className="testimonials-intro">
          O método é feito com base na neurociência e psicopedagogia, utilizando uma metodologia 
          que respeita a individualidade de cada bebê. <strong>São mais de 100 mil famílias</strong> que 
          criaram os seus bebês dorminhocos, veja alguns relatos:
        </p>
        <div className="testimonials-grid">
          {testimonials.map((item, i) => (
            <div key={i} className="testimonial-card">
              <span className="testimonial-quote">"</span>
              <p className="testimonial-text">{item.text}</p>
              <div className="testimonial-author">
                <span className="testimonial-name">{item.author}</span>
                <span className="testimonial-role">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonials-cta-wrap">
          <a href="https://pay.hotmart.com/V89990767F?checkoutMode=10" className="btn-primary testimonials-cta" target="_blank" rel="noopener noreferrer">
            Sim, quero o meu bebê dorminhoco
          </a>
        </div>
      </div>
    </section>
  )
}
