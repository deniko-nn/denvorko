import { Link } from 'react-router-dom'
import { services } from '../data/services'

/** Список услуг. На главной заголовок h2, на странице /services — h1. */
export function Services({ page = false }: { page?: boolean }) {
  const H = page ? 'h1' : 'h2'
  return (
    <section id="services" className="svc" aria-labelledby="svc-title">
      <H id="svc-title" className="svc__title">услуги</H>
      <ol className="svc__list">
        {services.map((s) => (
          <li key={s.slug} className="svc__row">
            <span className="svc__body">
              <span className="svc__name">{s.name}</span>
              <span className="svc__text">{s.text}</span>
              <span className="svc__term">{s.term}</span>
              <Link className="svc__more cursor-target" to={`/services/${s.slug}`}>подробнее...</Link>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
