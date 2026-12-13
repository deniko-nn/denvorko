import { Link } from 'react-router-dom'
import { services } from '../data/services'

/** Блок услуг на главной: карточки сеткой, каждая целиком ведёт на страницу услуги. */
export function Services() {
  return (
    <section id="services" className="svc" aria-labelledby="svc-title">
      <h2 id="svc-title" className="svc__title">услуги</h2>
      <ul className="svc__grid">
        {services.map((s) => (
          <li key={s.slug} className="card cursor-target">
            <Link className="card__name" to={`/services/${s.slug}`}>{s.name}</Link>
            <span className="card__text">{s.text}</span>
            <span className="card__tag">{s.term}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
