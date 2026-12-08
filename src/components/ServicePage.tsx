import { Link } from 'react-router-dom'
import { services } from '../data/services'
import PixelCard from './PixelCard'
import { Seo } from './Seo'
import site from '../../site.config.json'

/** Страница одной услуги: описание и три накопительных пакета. */
export function ServicePage({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug)
  if (!s) return null
  const prev = ['', 'базового', 'продвинутого']
  return (
    <article className="sp">
      <Seo title={`${s.name} — denvorko`} description={s.text} path={`/services/${s.slug}/`} />
      <Link className="sp__back cursor-target" to="/#services">все услуги</Link>
      <h1 className="sp__title">{s.name}</h1>
      <p className="sp__lead">{s.forWhom}</p>
      <p className="sp__term">срок: {s.term}</p>
      <div className="sp__pkgs">
        {s.packages.map((p, i) => (
          <PixelCard key={p.name} className={`pkg${i === 2 ? ' pkg--top' : ''}`} colors={i === 2 ? ['#f2f1ed', '#a1a1aa', '#710014'] : ['#161616', '#710014', '#8a8a86']} glowColor="#710014" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={0} clickPulse intro={false} theme={i === 2 ? 'dark' : 'light'}>
            <div className="pkg__in">
              <span className="pkg__level" role="img" aria-label={`уровень ${i + 1} из 3`}>
                {[0, 1, 2].map((n) => <i key={n} data-on={n <= i ? '' : undefined} />)}
              </span>
              <h2 className="pkg__name">{p.name}</h2>
              <p className="pkg__price">{p.price ?? 'цена по запросу'}</p>
              <p className="pkg__result">{p.result}</p>
              <ul className="pkg__list">
                {i > 0 && <li className="pkg__prev">всё из {prev[i]} пакета и ещё:</li>}
                {p.items.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <a className="pkg__btn cursor-target" href={site.telegram} target="_blank" rel="noopener noreferrer">работаем</a>
            </div>
          </PixelCard>
        ))}
      </div>
    </article>
  )
}
