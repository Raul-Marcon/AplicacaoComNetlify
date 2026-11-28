import { APP_NAME } from '../config.js'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <h1>Teste seus disparos de <span className="nowrap">e-mail</span> em minutos</h1>
        <p>
          Preencha o formulário do {APP_NAME} e confira a notificação chegando na
          sua caixa de entrada, sem precisar de servidor próprio.
        </p>
        <a href="#contato" className="button">Fazer um teste</a>
      </div>
    </section>
  )
}
