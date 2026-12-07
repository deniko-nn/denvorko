import { NavLink } from 'react-router-dom'
import { nav } from '../data/site'

const items = [{ to: '/', label: 'Главная' }, ...nav]

/** Пилюля-навигация: активный пункт — светлая плашка. Используется в hero главной и в шапке остальных страниц. */
export function SiteNav() {
  return (
    <nav className="pillnav" aria-label="Основное меню">
      {items.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.label}</NavLink>)}
    </nav>
  )
}
