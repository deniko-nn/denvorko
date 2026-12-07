import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav } from '../data/site'

/** Размеры и позиции взяты с референса (панель 600×105, центры пунктов по x). */
const W = 600
const H = 105
const centers = [166, 273, 361, 447, 531]
const items = [{ to: '/', label: 'Главная' }, ...nav]

const icons: Record<string, ReactNode> = {
  '/': <path d="M3.5 11.2L12 4l8.5 7.2V20a1 1 0 01-1 1H15v-5.5H9V21H4.5a1 1 0 01-1-1z" />,
  '/services': <><circle cx="10.5" cy="10.5" r="6" /><path d="M15 15l5 5" /></>,
  '/work': <path d="M12 4v16M4 12h16" />,
  '/about': <><circle cx="12" cy="8" r="3.6" /><path d="M5 20.5a7 7 0 0114 0z" /></>,
  '/contact': <path d="M5 5h14a2 2 0 012 2v7a2 2 0 01-2 2h-6l-4.5 4v-4H5a2 2 0 01-2-2V7a2 2 0 012-2z" />,
}

/** Контур активного пункта: «горка» с красной линией, дальше линия вдоль низа панели. */
const hump = (c: number) => {
  const L = c - 51, R = c + 51
  const up = `M ${L - 28} 85 C ${L - 10} 85 ${L - 4} 70 ${L + 2} 52 C ${L + 10} 25 ${L + 16} 7 ${L + 38} 7 L ${R - 38} 7 C ${R - 16} 7 ${R - 10} 25 ${R - 2} 52 C ${R + 4} 70 ${R + 10} 86 ${R + 30} 88`
  return { line: `${up} C ${R + 60} 91 ${R + 120} 92 ${Math.max(R + 140, 590)} 92`, fill: `${up} L ${L - 28} 85 Z` }
}

const activeIndex = (pathname: string) =>
  items.findIndex((n) => (n.to === '/' ? pathname === '/' || pathname === '' : pathname.startsWith(n.to)))

/** Навигация по референсу: наклонённая тёмная панель, выпуклая кнопка-логотип, «горка» у активного пункта, которая плавно переезжает. */
export function TopBar() {
  const { pathname } = useLocation()
  const idx = activeIndex(pathname)
  const target = idx >= 0 ? centers[idx] : -400
  const line = useRef<SVGPathElement>(null)
  const fill = useRef<SVGPathElement>(null)
  const cur = useRef(target)

  useLayoutEffect(() => {
    const draw = (c: number) => {
      const h = hump(c)
      line.current?.setAttribute('d', h.line)
      fill.current?.setAttribute('d', h.fill)
    }
    const from = cur.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || from === target) { cur.current = target; draw(target); return }
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 520)
      const e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2) // easeOutBack
      cur.current = from + (target - from) * e
      draw(cur.current)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target])

  const h0 = hump(target)
  return (
    <header className="topbar">
      <nav className="nav" aria-label="Основное меню" style={{ width: W, height: H }}>
        <svg className="nav__bg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <linearGradient id="nav-fade" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#c1122f" stopOpacity="0" />
              <stop offset="0.06" stopColor="#c1122f" />
              <stop offset="0.7" stopColor="#c1122f" />
              <stop offset="1" stopColor="#c1122f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path ref={fill} d={h0.fill} fill="#0d0d0d" />
          <path ref={line} d={h0.line} fill="none" stroke="url(#nav-fade)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <Link className="nav__logo" to="/" aria-label="denvorko — на главную"><span>d</span></Link>
        <ul className="nav__list">
          {items.map((n, i) => (
            <li key={n.to} style={{ left: centers[i] - 44 }}>
              <NavLink to={n.to} end={n.to === '/'} className={i === idx ? 'is-active' : undefined}>
                <svg viewBox="0 0 24 24" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[n.to]}</svg>
                {n.to === '/contact' && <i className="nav__badge" />}
                <b className="nav__dot" />
                <span>{n.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
