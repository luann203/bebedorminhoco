import './FAQ.css'

const faqs = [
  {
    q: 'How do the course lessons work?',
    a: 'The lessons are pre-recorded and available for you to watch whenever you want, as many times as you want, for the duration of your access. The lessons are in a password-protected members\' area. As soon as you sign up you\'ll receive your access and can start watching right away.',
  },
  {
    q: 'How does the one-on-one support work?',
    a: 'Below each lesson in our members\' area there\'s a space for you to write your questions, your situation, and your challenges. Your questions will be read and answered individually. We do our best to reply the same day (Monday through Friday) or within 2 business days at most.',
  },
  {
    q: 'Who is the Sleepy Baby Sleep Course for?',
    a: 'If your child is 0 to 2 years old and has been hard to put to sleep, wakes often at night, and seems to fight sleep—YES, this course is for you. Just like it was for over 100,000 families. I understand your concern—it\'s an online purchase. So you have every right to join, watch the lessons, take part in the community, and ask questions. If I still don\'t help you, you can request a full refund within 7 days.',
  },
  {
    q: 'Do you really refund my money if I\'m not happy?',
    a: 'Yes, and here\'s why: I don\'t want unhappy students! I want this to be life-changing for every parent who stays. Only then can this work last. Plus, the Hotmart platform holds your payment and ensures your money is refunded within the guarantee period if you request it.',
  },
  {
    q: 'How soon will I see results?',
    a: 'It depends on how quickly you watch the course and get your questions answered by the specialists. In general, you should notice results within 7 to 15 days!',
  },
  {
    q: 'Is it safe to purchase Sleepy Baby?',
    a: 'Yes, 100% safe! Hotmart is one of the largest online payment platforms in Latin America, operating in many countries. They guarantee the security and delivery of your purchase, as well as complete confidentiality of your payment data. Hotmart also ensures that the 7-DAY GUARANTEE I offer is honored—so you can buy with peace of mind.',
  },
  {
    q: 'How will I receive the material?',
    a: 'As soon as your payment is confirmed, access instructions will be sent to the email you used when purchasing through Hotmart. So double-check your spelling, especially on mobile. In no time you\'ll get your course access. If you have any trouble, just email [email protected] and we\'ll reply quickly with everything you need to access.',
  },
  {
    q: 'How long do I have access to the course and support?',
    a: 'The course and support are available for the access period you chose. That\'s more than enough time to apply all the techniques, get all your questions answered, and make the most of the content. I\'m sure you\'ll love it, just like other parents!',
  },
  {
    q: 'I don\'t know you—can I trust you?',
    a: 'Although I\'m well known in Belo Horizonte, I know many parents won\'t know me across the country. No worries—you can follow me on Instagram @bebedorminhoco and see my work. We also have national recognition from media like Exame, Veja, Pais&Filhos, plus the 100,000+ families the course has already helped (famous and not).',
  },
]

export default function FAQ() {
  return (
    <section className="faq">
      <div className="container">
        <h2 className="faq-title">FAQ</h2>
        <p className="faq-subtitle">See the most common questions we get.</p>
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
