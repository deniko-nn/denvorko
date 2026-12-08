import { Link } from 'react-router-dom'
import { services } from '../data/services'
import PixelCard from './PixelCard'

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
          <PixelCard key={p.name} className="pkg" colors={["#161616", "#710014", "#8a8a86"]} glowColor="#710014" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={0} clickPulse intro theme="light">
            <div className="pkg__in">
            <h2 id={`pkg-${i}`} className="pkg__name">{p.name}</h2>
            <p className="pkg__price">{p.price}</p>
            <ul className="pkg__list">
              {i > 0 && <li className="pkg__prev">всё из {prev[i]} пакета, плюс:</li>}
              {p.items.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <Link className="pkg__btn cursor-target" to="/contact">работаем</Link>
          </div>
          </PixelCard>
        ))}
      </div>
    </article>
  )
}
