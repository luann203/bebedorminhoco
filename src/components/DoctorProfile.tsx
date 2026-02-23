import './DoctorProfile.css'

export default function DoctorProfile() {
  return (
    <section className="doctor-profile">
      <div className="container">
        <p className="doctor-intro">Mom to Edu, Gugu, and Dani.</p>
        <h2 className="doctor-title">Who am I to help you?</h2>
        <p className="doctor-bio">
          I'm a neuroscientist, nutritionist, and master's student in Education at the University of Florida
          (USA). I'm also trained in systemic integral coaching, behavioral profile analysis,
          infant sleep specialist, and neuropsychopedagogy.
        </p>
        <img src="/1.jpg" alt="Karlinha" className="doctor-photo" />
      </div>
    </section>
  )
}
