import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SiteNav } from './SiteNav'
import TargetCursor from './TargetCursor'
import HoloMosaic from './HoloMosaic'
import GridScan from './GridScan'
import { OrbitBackground } from './OrbitBackground'
import gridImage from '../assets/bg-grid.jpg'
import { Preloader } from './Preloader'

/** Фон всего сайта (фикс, 5%). Чтобы вернуть прежний мозаичный фон, поставьте 'mosaic'. */
const BACKGROUND: 'orbit' | 'image' | 'grid' | 'mosaic' = 'orbit' // orbit — лёгкие орбиты (SVG), image — готовый снимок GridScan (мгновенно), grid — живой GridScan

/** Каркас всех страниц: шапка с навигацией и пустое поле под будущие блоки. */
export function Layout() {
  const { pathname, hash } = useLocation()
  // новая страница открывается сверху, а ссылка с #якорем — на нужном блоке
  const prevPath = useRef(pathname)
  useEffect(() => {
    const fromOtherPage = prevPath.current !== pathname // пришли с другой страницы: без плавной прокрутки через хиро
    prevPath.current = pathname
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: fromOtherPage || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <Preloader />
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn />
      <div className="holo" aria-hidden="true" style={BACKGROUND === 'image' ? { backgroundImage: `url(${gridImage})` } : undefined} data-bg={BACKGROUND}>
        {BACKGROUND === 'orbit' ? <OrbitBackground /> : BACKGROUND === 'image' ? null : BACKGROUND === 'grid' ? (
          <GridScan linesColor="#000000" scanColor="#18181b" cells={10} depth={3} scanDuration={2.4} scanDelay={1.6} clickEffect="none" lineStyle="dashed" shading={0.4} autoScan={false} intro={false} lightMode dpr={1} glow={0} drift={false} />
        ) : (
          <HoloMosaic color="#120f17" metalColor="#710014" spectrum="pearl" tileSize={1.7} gap={0.05} scatter={0.12} tilt={0.12} saturation={0.85} intensity={1} ripple={0.35} glitter={0.25} sheen={0.5} grain={0.08} speed={0.35} filter="dither" intro mouseInteraction flipOnClick={false} roundness={0.35} bevel={0.6} swirl={0.65} bands={0.8} />
        )}
      </div>
      <header className="top"><SiteNav /></header>
      <main><Outlet /></main>
    </>
  )
}
