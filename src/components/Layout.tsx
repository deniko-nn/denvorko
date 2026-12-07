import { useEffect, useRef } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion'
import { useLocation, useOutlet } from 'react-router-dom'
import { Footer } from './Footer'
import { SiteCardNav } from './SiteCardNav'

const scrollToLocation = (hash: string) => {
  const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
  if (el) el.scrollIntoView()
  else window.scrollTo(0, 0)
}

/**
 * Каркас всех страниц: сетка, HUD-шапка. Смена страниц: старая плавно гаснет, новая появляется.
 */
export function Layout() {
  const outlet = useOutlet()
  const { pathname, hash } = useLocation()
  const prevPath = useRef(pathname)
  const ioRef = useRef<IntersectionObserver | null>(null)
  const hashRef = useRef(hash)
  hashRef.current = hash

  // эффект tilt-shift на заголовках: копия текста для размытых краёв (см. .ts-hover в global.css)
  useEffect(() => {
    const t = setTimeout(() => {
      document.querySelectorAll<HTMLElement>('main h1, main h2').forEach((h) => {
        if (!h.dataset.text && !h.querySelector('[class*="split"]')) h.dataset.text = h.textContent ?? ''
      })
      // на телефоне нет наведения: эффект включается, пока заголовок в середине экрана
      if (!window.matchMedia('(hover: hover)').matches) {
        const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-tilt', e.isIntersecting)), { rootMargin: '-40% 0px -40% 0px' })
        document.querySelectorAll('main h1[data-text], main h2[data-text]').forEach((h) => io.observe(h))
        ioRef.current = io
      }
    }, 400)
    return () => { clearTimeout(t); ioRef.current?.disconnect() }
  }, [pathname])

  useEffect(() => {
    if (prevPath.current === pathname) scrollToLocation(hash) // якорь на той же странице
    prevPath.current = pathname
  }, [pathname, hash])

  // Прямой заход по ссылке с якорем
  useEffect(() => {
    if (hashRef.current) scrollToLocation(hashRef.current)
  }, [])

  return (
    <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Перейти к содержимому</a>
      {pathname !== '/' && <header className="subnav"><SiteCardNav surface="solid" /></header>}
      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onAnimationStart={(def) => { if (typeof def === 'object' && (def as { opacity?: number }).opacity === 1) scrollToLocation(hashRef.current) }}
          >
            {outlet}
          </m.div>
        </AnimatePresence>
      </main>
      <Footer />
    </MotionConfig>
    </LazyMotion>
  )
}
