import './Testimonials.css'

const testimonials = [
  {
    text: 'In less than 2 weeks my baby started sleeping through the night. I couldn\'t believe it was possible! I got my sleep and my sanity back. Highly recommend.',
    author: 'Ariela',
    role: "Noah's mom",
  },
  {
    text: 'I was exhausted, at my limit. The method gave me clarity and a step-by-step that worked. Now my son sleeps over 10 hours and we all wake up happy.',
    author: 'Deborah',
    role: "Benício's mom",
  },
  {
    text: 'Following the steps calmly, we saw a difference in just a few days. The consultant answered all my questions. Worth every penny!',
    author: 'Margarida',
    role: "Alice's mom",
  },
  {
    text: 'My baby used to wake every 2 hours. After the course, in about 15 days, he was sleeping 11 hours straight. It changed our life at home.',
    author: 'Vanect',
    role: "Luna's mom",
  },
  {
    text: 'I put it off for months, afraid it wouldn\'t work. When I started, I regretted not doing it sooner. A gentle method that really works.',
    author: 'Melinas',
    role: "Theo's mom",
  },
  {
    text: 'I finally managed to organize my baby\'s routine. Naps and nighttime sleep fell into place. I\'m a different person and so is he!',
    author: 'Nat',
    role: "Helena's mom",
  },
  {
    text: 'I had doubts it would work for my case. I followed the lessons, asked questions, and now we have real nights of sleep. So grateful!',
    author: 'Tmello',
    role: "Gael's mom",
  },
  {
    text: 'The sleep environment made all the difference! Following the room and routine tips, my baby started sleeping much better.',
    author: 'Camila',
    role: "Arthur's mom",
  },
  {
    text: 'After months of bad sleep, in 10 days we were in a different place. The support is amazing and the method is super clear. I recommend it to everyone!',
    author: 'Renata',
    role: "Sofia's mom",
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="testimonials-title">Does it really work?</h2>
        <p className="testimonials-intro">
          The method is based on neuroscience and psychopedagogy, using an approach
          that respects each baby's individuality. <strong>Over 100,000 families</strong> have
          raised their sleepy babies—here are some of their stories:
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
          <a href="https://pay.hotmart.com/I103988905G?checkoutMode=10" className="btn-primary testimonials-cta" target="_blank" rel="noopener noreferrer">
            Yes, I want my sleepy baby
          </a>
        </div>
      </div>
    </section>
  )
}
