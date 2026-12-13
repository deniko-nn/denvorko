import { Outlet, ScrollRestoration } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { PageBackground } from './PageBackground'

/** Общий каркас: шапка, страница, подвал. LazyMotion подгружает только нужную часть Framer Motion, reducedMotion уважает системную настройку. */
export function Layout() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">к содержимому</a>
        <PageBackground />
        <Header />
        <main id="main"><Outlet /></main>
        <Footer />
        <ScrollRestoration />
      </MotionConfig>
    </LazyMotion>
  )
}
