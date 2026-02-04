import './DoctorProfile.css'

export default function DoctorProfile() {
  return (
    <section className="doctor-profile">
      <div className="container">
        <p className="doctor-intro">Mãe do Edu, do Gugu e do Dani.</p>
        <h2 className="doctor-title">Quem sou eu pra te ajudar?</h2>
        <p className="doctor-bio">
          Sou Neurocientista, nutricionista, mestranda em Educação na universidade da Flórida 
          (Estados Unidos). Além disso, tenho formações em coach integral sistêmica, analista de 
          perfil comportamental, especialista em sono infantil e neuropsicopedagogia.
        </p>
        <div className="doctor-photo-placeholder">
          Foto da Karlinha
        </div>
      </div>
    </section>
  )
}
