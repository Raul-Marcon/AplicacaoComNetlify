import Card from './Card.jsx'

// Reaproveita o Card e acrescenta a estrutura de um depoimento.
export default function TestimonialCard({ quote, name, role }) {
  const initial = name.charAt(0).toUpperCase()

  return (
    <Card className="testimonial">
      <blockquote className="testimonial__quote">“{quote}”</blockquote>
      <footer className="testimonial__author">
        <span className="testimonial__avatar" aria-hidden="true">{initial}</span>
        <span>
          <strong>{name}</strong>
          <small>{role}</small>
        </span>
      </footer>
    </Card>
  )
}
