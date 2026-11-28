import TestimonialCard from './TestimonialCard.jsx'

const testimonials = [
  { id: 1, name: 'Ana (exemplo)', role: 'Marketing', quote: 'Configurei o formulário e fiz o primeiro teste rapidamente.' },
  { id: 2, name: 'Bruno (exemplo)', role: 'Desenvolvimento', quote: 'Não precisei criar um back-end para receber os envios.' },
  { id: 3, name: 'Carla (exemplo)', role: 'Produto', quote: 'Acompanhar as mensagens no painel facilitou a validação.' },
]

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section section--alt">
      <div className="container">
        <h2>Depoimentos</h2>
        <p className="notice">Depoimentos fictícios, apenas para demonstração.</p>
        <div className="grid">
          {testimonials.map(({ id, ...testimonial }) => (
            <TestimonialCard key={id} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
