import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav } from '../content/text'
import { Button, Logo } from './ui'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const behind = document.querySelectorAll('main, footer')
    document.body.style.overflow = 'hidden'
    behind.forEach((el) => el.setAttribute('inert', ''))
    addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; behind.forEach((el) => el.removeAttribute('inert')); removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <m.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={scrolled || open ? 'header is-solid' : 'header'}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="denvorko, на главную" onClick={() => setOpen(false)}>
          <Logo /> denvorko
        </Link>
        <nav aria-label="основная" className="header__nav">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="header__link">{n.label}</Link>
          ))}
        </nav>
        <div className="header__actions">
          <ThemeToggle />
          <Button to="/#contact" className="header__cta">обсудить проект</Button>
          <button type="button" className="header__burger" aria-label={open ? 'закрыть меню' : 'открыть меню'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <m.nav id="mobile-menu" aria-label="мобильное меню" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
            className="menu">
            <ul className="menu__list">
              {nav.map((n) => (
                <li key={n.to} className="menu__item">
                  <Link to={n.to} onClick={() => setOpen(false)} className="menu__link">{n.label}</Link>
                </li>
              ))}
            </ul>
            <Button to="/#contact" className="menu__cta" onClick={() => setOpen(false)}>обсудить проект</Button>
          </m.nav>
        )}
      </AnimatePresence>
    </m.header>
  )
}
