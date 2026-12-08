import { services } from '../data/services'

/** Блок «услуги»: крупный заголовок слева, пронумерованный список справа. */
export function Services() {
  return (
    <section id="services" className="svc" aria-labelledby="svc-title">
      <h2 id="svc-title" className="svc__title">услуги</h2>
      <ol className="svc__list">
        {services.map((s, i) => (
          <li key={s.name} className="svc__row cursor-target" tabIndex={0}>
            <span className="svc__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="svc__body">
              <span className="svc__name">{s.name}</span>
              <span className="svc__text">{s.text}</span>
            </span>
            <span className="svc__term">{s.term}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
