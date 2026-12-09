import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { SiteNav } from './SiteNav'
import TargetCursor from './TargetCursor'
import { OrbitBackground } from './OrbitBackground'
import { Preloader } from './Preloader'
import { Footer } from './Footer'

/** Каркас всех страниц: шапка с навигацией и пустое поле под будущие блоки. */
export function Layout() {
  const { pathname, hash } = useLocation()
  const navType = useNavigationType()
  // новая страница открывается сверху, а ссылка с #якорем — на нужном блоке
  const prevPath = useRef(pathname)
  useEffect(() => {
    const fromOtherPage = prevPath.current !== pathname // пришли с другой страницы: без плавной прокрутки через хиро
    prevPath.current = pathname
    if (navType === 'POP' && fromOtherPage) return // «назад»: браузер сам вернёт прежнее место на странице
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: fromOtherPage || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <Preloader />
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn />
      <div className="holo" aria-hidden="true"><OrbitBackground /></div>
      <header className="top"><SiteNav /></header>
      <main><Outlet /></main>
      <Footer />
    </>
  )
}
