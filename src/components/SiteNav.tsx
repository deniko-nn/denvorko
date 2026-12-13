import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { nav } from '../data/site'
import GooeyNav from './GooeyNav'

const items = [{ href: '/', label: 'главная' }, ...nav.map((n) => ({ href: n.to, label: n.label }))]

/** Навигация-пилюля. «услуги» — якорь на блок главной, сами услуги живут на отдельных страницах. */
export function SiteNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [section, setSection] = useState(0) // 0 хиро, 1 услуги, 2 проекты

  // на главной подсвечиваем «услуги» и «проекты», когда блок дошёл до середины экрана
  useEffect(() => {
    if (pathname !== '/') { setSection(0); return }
    const onScroll = () => {
      const passed = (id: string) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.5
      setSection(passed('projects') ? 2 : passed('services') ? 1 : 0)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [pathname])

  // на главной «главная» и «услуги» просто прокручивают страницу, с других страниц — переход
  const go = (href: string) => {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    if (pathname === '/' && href === '/') { window.scrollTo({ top: 0, behavior }); navigate('/', { replace: true }) }
    else if (pathname === '/' && href.startsWith('/#')) document.getElementById(href.slice(2))?.scrollIntoView({ behavior })
    else navigate(href)
  }

  const active = pathname.startsWith('/about') ? 3 : pathname.startsWith('/contact') ? 4 : pathname.startsWith('/services') ? 1 : section
  return (
    <>
      <GooeyNav items={items} activeIndex={active} theme="dark" color="#ff6b1a" activeTextColor="#140a24" onChange={(_: number, item: { href: string }) => go(item.href)} />
      <Link className="top__cta cursor-target" to="/contact">заявка</Link>
    </>
  )
}
