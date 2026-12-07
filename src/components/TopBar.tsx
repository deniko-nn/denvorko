import { useLayoutEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav } from '../data/site'

const icons: Record<string, string> = {
  '/': 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z',
  '/services': 'M4 6h16M4 12h16M4 18h10',
  '/work': 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  '/about': 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  '/contact': 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm0 1l8 7 8-7',
}
const items = [{ to: '/', label: 'Главная' }, ...nav]

/** Навигация-«таблетка»: тёмная панель, активный пункт подсвечивается рамкой-плашкой, которая плавно переезжает к выбранному пункту. */
export function TopBar() {
  const { pathname } = useLocation()
  const bar = useRef<HTMLElement>(null)
  const pill = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const a = bar.current?.querySelector<HTMLElement>('a[aria-current="page"]')
    const p = pill.current
    if (!p) return
    if (!a) { p.style.opacity = '0'; return }
    p.style.cssText = `opacity:1;width:${a.offsetWidth}px;transform:translateX(${a.offsetLeft}px)`
  }, [pathname])

  return (
    <header className="topbar">
      <nav className="nav" ref={bar} aria-label="Основное меню">
        <Link className="nav__logo" to="/" aria-label="denvorko — на главную">d</Link>
        <ul className="nav__list">
          <span className="nav__pill" ref={pill} aria-hidden="true" />
          {items.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.to === '/'}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[n.to]} /></svg>
                <span>{n.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
