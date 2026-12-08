import { Outlet } from 'react-router-dom'
import { SiteNav } from './SiteNav'
import TargetCursor from './TargetCursor'

/** Каркас всех страниц: шапка с навигацией и пустое поле под будущие блоки. */
export function Layout() {
  return (
    <>
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn />
      <header className="top"><SiteNav /></header>
      <main><Outlet /></main>
    </>
  )
}
