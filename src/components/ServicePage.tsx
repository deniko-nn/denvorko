import { Link } from 'react-router-dom'
import { services } from '../data/services'

/** Страница одной услуги: описание и три накопительных пакета. */
export function ServicePage({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug)
  if (!s) return null
  const prev = ['', 'базового', 'продвинутого']
  return (
    <article className="sp">
      <Link className="sp__back cursor-target" to="/#services">все услуги</Link>
      <h1 className="sp__title">{s.name}</h1>
      <p className="sp__lead">{s.forWhom}</p>
      <p className="sp__term">срок: {s.term}</p>
      <div className="sp__pkgs">
        {s.packages.map((p, i) => (
          <section key={p.name} className="pkg" aria-labelledby={`pkg-${i}`}>
            <h2 id={`pkg-${i}`} className="pkg__name">{p.name}</h2>
            <p className="pkg__price">{p.price}</p>
            <ul className="pkg__list">
              {i > 0 && <li className="pkg__prev">всё из {prev[i]} пакета, плюс:</li>}
              {p.items.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <Link className="pkg__btn cursor-target" to="/contact">работаем</Link>
          </section>
        ))}
      </div>
    </article>
  )
}
