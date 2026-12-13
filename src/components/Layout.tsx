import { Outlet, ScrollRestoration } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { PageBackground } from './PageBackground'

export function Layout() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="skip-link">к содержимому</a>
        <PageBackground />
        <Header />
        <main id="main"><Outlet /></main>
        <Footer />
        <ScrollRestoration />
      </MotionConfig>
    </LazyMotion>
  )
}
