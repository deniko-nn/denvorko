import { useEffect, useRef } from 'react'
import { projects } from '../data/projects'

const img = (slug: string) => `${import.meta.env.BASE_URL}assets/projects/${slug}.jpg`

/** Блок «проекты»: карточки встают друг за другом в глубину, пока блок прокручивается (sticky + 3D-transform, без библиотек).
    Ссылки под ними дублируют карточки для клавиатуры и поисковиков, сами карточки вне порядка табуляции. */
export function Projects() {
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = track.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = [...el.querySelectorAll<HTMLElement>('.pc')]
    let raf = 0
    const draw = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(Math.max(-r.top / Math.max(r.height - innerHeight, 1), 0), 1) * (cards.length - 1)
      cards.forEach((c, i) => {
        const d = i - p // 0 — карточка впереди, >0 ждёт позади, <0 уже улетела к зрителю
        c.style.transform = `translate3d(0, ${d * 7}vh, ${-d * 280}px) rotateX(${Math.max(d, 0) * -3}deg)`
        c.style.opacity = String(Math.max(0, d < 0 ? 1 + d * 3 : 1 - d * 0.45))
        c.style.zIndex = String(cards.length - Math.round(Math.abs(d)))
        c.style.pointerEvents = Math.abs(d) < 0.5 ? 'auto' : 'none'
      })
    }
    const tick = () => { raf ||= requestAnimationFrame(draw) }
    draw()
    addEventListener('scroll', tick, { passive: true })
    addEventListener('resize', tick)
    return () => { removeEventListener('scroll', tick); removeEventListener('resize', tick); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section id="projects" className="prj">
      <h2 className="svc__title">проекты</h2>
      <div ref={track} className="prj__track" style={{ '--n': projects.length } as React.CSSProperties}>
        <div className="prj__stage">
          {projects.map((p) => (
            <a key={p.slug} className="pc cursor-target" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <img src={img(p.slug)} alt="" width="1280" height="800" loading="lazy" decoding="async" />
              <span className="pc__cap"><b>{p.name}</b><i>{p.kind}</i></span>
            </a>
          ))}
        </div>
      </div>
      <ul className="prj__links">
        {projects.map((p) => (
          <li key={p.slug}><a className="cursor-target" href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a><span>{p.text}</span></li>
        ))}
      </ul>
    </section>
  )
}
