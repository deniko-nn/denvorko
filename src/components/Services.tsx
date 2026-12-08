import { Link } from 'react-router-dom'
import { services } from '../data/services'

/** Блок услуг на главной: каждая строка целиком ведёт на страницу услуги. */
export function Services() {
  return (
    <section id="services" className="svc" aria-labelledby="svc-title">
      <h2 id="svc-title" className="svc__title">услуги</h2>
      <ol className="svc__list">
        {services.map((s) => (
          <li key={s.slug} className="svc__row">
            <span className="svc__body">
              <Link className="svc__name cursor-target" to={`/services/${s.slug}`}>{s.name}</Link>
              <span className="svc__text">{s.text}</span>
              <span className="svc__term">{s.term}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
