import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { nav } from '../data/site'
import GooeyNav from './GooeyNav'

const items = [{ href: '/', label: 'главная' }, ...nav.map((n) => ({ href: n.to, label: n.label }))]

/** Навигация-пилюля. «услуги» — якорь на блок главной, сами услуги живут на отдельных страницах. */
export function SiteNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [atServices, setAtServices] = useState(false)

  // на главной подсвечиваем «услуги», когда блок дошёл до середины экрана
  useEffect(() => {
    if (pathname !== '/') { setAtServices(false); return }
    const onScroll = () => {
      const el = document.getElementById('services')
      setAtServices(!!el && el.getBoundingClientRect().top < innerHeight * 0.5)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [pathname])

  // на главной «главная» и «услуги» просто прокручивают страницу, с других страниц — переход
  const go = (href: string) => {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    if (pathname === '/' && href === '/') { window.scrollTo({ top: 0, behavior }); navigate('/', { replace: true }) }
    else if (pathname === '/' && href === '/#services') document.getElementById('services')?.scrollIntoView({ behavior })
    else if (href.startsWith('http')) window.open(href, '_blank', 'noopener')
    else navigate(href)
  }

  const active = pathname.startsWith('/about') ? 2 : pathname.startsWith('/contact') ? 3 : pathname.startsWith('/services') || atServices ? 1 : 0
  return <GooeyNav items={items} activeIndex={active} theme="light" onChange={(_: number, item: { href: string }) => go(item.href)} />
}
