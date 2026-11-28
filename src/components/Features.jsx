import Card from './Card.jsx'

const features = [
  { icon: '✉️', title: 'Formulário pronto', text: 'Os envios são recebidos pelo Netlify Forms.' },
  { icon: '🔔', title: 'Aviso por e-mail', text: 'Cada envio pode gerar uma notificação na sua caixa de entrada.' },
  { icon: '🛡️', title: 'Filtro de spam', text: 'Um campo oculto ajuda a barrar envios de robôs.' },
]

export default function Features() {
  return (
    <section id="recursos" className="section">
      <div className="container">
        <h2>Recursos</h2>
        <div className="grid">
          {features.map((feature) => (
            <Card key={feature.title} icon={feature.icon} title={feature.title}>
              <p>{feature.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
