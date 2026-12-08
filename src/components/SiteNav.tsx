import { useLocation, useNavigate } from 'react-router-dom'
import { nav } from '../data/site'
import GooeyNav from './GooeyNav'

const items = [{ href: '/', label: 'главная' }, ...nav.map((n) => ({ href: n.to, label: n.label }))]

/** Навигация-пилюля с «жидкой» плашкой; активный пункт берётся из адреса страницы. */
export function SiteNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const active = items.findIndex((n) => (n.href === '/' ? pathname === '/' : pathname.startsWith(n.href)))
  return <GooeyNav items={items} activeIndex={Math.max(0, active)} theme="light" color="#fff" activeTextColor="#000" onChange={(_: number, item: { href: string }) => navigate(item.href)} />
}
