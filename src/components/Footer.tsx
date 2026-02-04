import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-info">
          Bebê Dorminhoco | Sono do Bebe Cursos LTDA | CNPJ: 53.340.510/0001-74 | 
          Endereço: Rua Expedicionario Alicio, 145, Comiteco, Belo Horizonte, MG, CEP 30.315-220, Brasil | 
          Email: [email protected]
        </p>
        <div className="footer-links">
          <a href="#">Termos de uso</a>
          <span>|</span>
          <a href="#">Políticas de Privacidade</a>
        </div>
      </div>
    </footer>
  )
}
