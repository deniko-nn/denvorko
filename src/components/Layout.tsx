import { Outlet } from 'react-router-dom'
import { SiteNav } from './SiteNav'
import TargetCursor from './TargetCursor'
import DitherVeil from './DitherVeil'

/** Каркас всех страниц: шапка с навигацией и пустое поле под будущие блоки. */
export function Layout() {
  return (
    <>
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn />
      <header className="top"><SiteNav /></header>
      <div className="veil">
        <DitherVeil
          src={`${import.meta.env.BASE_URL}assets/img/photo.webp`}
          fit="cover"
          pattern="bayer"
          pixelSize={2}
          inkColor="#ffffff"
          paperColor="#000000"
          revealRadius={200}
          softness={0.6}
          linger={2}
          rimColor="#ffffff"
          wander
        />
      </div>
      <main><Outlet /></main>
    </>
  )
}
