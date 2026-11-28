export default function Card({ icon, title, className = '', children }) {
  return (
    <article className={`card ${className}`.trim()}>
      {icon && <span className="card__icon" aria-hidden="true">{icon}</span>}
      {title && <h3 className="card__title">{title}</h3>}
      {children}
    </article>
  )
}
