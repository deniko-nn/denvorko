import { Outlet } from 'react-router-dom'
import { SiteNav } from './SiteNav'

/** Каркас всех страниц: шапка с навигацией и пустое поле под будущие блоки. */
export function Layout() {
  return (
    <>
      <header className="top"><SiteNav /></header>
      <main><Outlet /></main>
    </>
  )
}
