import './FAQ.css'

const faqs = [
  {
    q: 'Como funcionam as aulas do curso?',
    a: 'As aulas desse curso já estão gravadas e disponíveis para que você possa assistir quando e quantas vezes quiser pelo tempo de acesso. E as aulas ficam dentro de uma área de membros protegida com senha. Assim que você fizer sua inscrição você receberá seu acesso e pode começar a ver as aulas imediatamente.',
  },
  {
    q: 'Como funciona o acompanhamento individualizado?',
    a: 'Abaixo de cada aula, na nossa área de membros, terá um espaço para você escrever sua dúvida, seu caso e suas dificuldades. Seus questionamentos serão lidos e estudados individualmente. Faremos de tudo para responder no mesmo dia (de segunda a sexta) ou no máximo em 2 dias úteis.',
  },
  {
    q: 'Para quem é o Curso do Sono do Bebê Dorminhoco?',
    a: 'Bom, se seu filho de 0 a 2 anos e tem dado trabalho para dormir, acorda muitas vezes durante à noite e parece lutar contra o sono. SIM esse curso é pra você. Assim como foi para mais de 100 mil alunas. Mas eu entendo sua preocupação, pois é uma compra pela internet. Então você tem todo direito de entrar para a turma, ver as aulas, participar da comunidade e tirar suas dúvidas. Se mesmo assim eu não te ajudar você poderá pedir o reembolso integral dentro do período de 7 dias.',
  },
  {
    q: 'Você realmente devolve o dinheiro caso eu não goste?',
    a: 'Sim, e vou te dizer o motivo: Eu não quero alunas insatisfeitas! Eu quero que esse seja transformador para cada mãe que ficar com ele. Somente assim esse trabalho conseguirá sobreviver por mais tempo. Além disso, a Plataforma Hotmart retém seu pagamento e assegura que seu dinheiro seja devolvido dentro do prazo de garantia, caso você peça.',
  },
  {
    q: 'Em quanto tempo vou começar a ver resultados?',
    a: 'Depende muito do tempo que você vai demorar para assistir ao curso e tirar suas dúvidas com as especialistas. Mas de maneira geral, você já deverá perceber resultados de 7 a 15 dias!',
  },
  {
    q: 'É seguro realizar a compra do Bebê Dorminhoco?',
    a: 'Sim, 100% seguro! A Hotmart é uma das maiores intermediadoras de pagamentos online da América Latina, que opera transações em diversos países. Essa empresa garante a segurança e a entrega de sua compra, assim como o total sigilo dos dados que você usou no pagamento. Além disso, a própria Hotmart assegura que a GARANTIA de 7 DIAS que estou de oferecendo seja cumprida, então é sossego total para você durante a compra.',
  },
  {
    q: 'Como será enviado o material?',
    a: 'Assim que o pagamento for confirmado, as instruções de acesso serão enviadas no e-mail que você cadastrou durante a compra na Hotmart. Logo, preste atenção na digitação, em especial se estiver usando celular, ok? Em instantes, você receberá os dados de acesso ao curso. Caso tenha qualquer dificuldade, é só mandar um e-mail para [email protected] que a gente responde bem rápido para você, com tudo o que você precisar para acessar.',
  },
  {
    q: 'Por quanto tempo eu terei acesso ao curso e ao acompanhamento?',
    a: 'O Curso e o Acompanhamento ficam disponíveis pelo tempo de acesso escolhido. Esse período é mais que suficiente para aplicar todas as técnicas, tirar todas as dúvidas e aproveitar ao máximo todo o conteúdo. Tenho certeza que você irá se apaixonar, assim como outras mamães!',
  },
  {
    q: 'Eu não te conheço, posso confiar?',
    a: 'Apesar de eu ser bem conhecida em Belo Horizonte, eu sei que muitas mamães não vão me conhecer no Brasil todo, mas não se preocupe, você pode me seguir no Instagram @bebedorminhoco e acompanhar o meu trabalho. Além disso hoje podemos contar com reconhecimento nacional de algumas mídias como a Exame, Veja, Pais&Filhos, além das mais de 100 mil mamães que o curso já ajudou (famosas e não famosas).',
  },
]

export default function FAQ() {
  return (
    <section className="faq">
      <div className="container">
        <h2 className="faq-title">FAQ</h2>
        <p className="faq-subtitle">Veja as principais dúvidas que recebemos.</p>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <div key={i} className="faq-item">
              <h3 className="faq-question">{item.q}</h3>
              <div className="faq-answer">
                <p>{item.a}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="faq-link">
                    {item.linkText}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
