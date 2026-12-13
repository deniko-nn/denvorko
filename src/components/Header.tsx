import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav } from '../content/text'
import { Button, Logo, wrap } from './ui'
import { ThemeToggle } from './ThemeToggle'

/** Фиксированная шапка: прозрачная вверху, с размытым фоном после прокрутки. На узких экранах меню раскрывается панелью. */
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
    const behind = document.querySelectorAll('main, footer') // фокус не должен уходить под открытое меню
    document.body.style.overflow = 'hidden'
    behind.forEach((el) => el.setAttribute('inert', ''))
    addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; behind.forEach((el) => el.removeAttribute('inert')); removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <m.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'border-b border-transparent'}`}>
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold" aria-label="denvorko, на главную" onClick={() => setOpen(false)}>
          <Logo /> denvorko
        </Link>
        <nav aria-label="основная" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-md px-3 py-2 text-[15px] text-muted transition-colors duration-150 hover:text-fg">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button to="/#contact" className="hidden h-10 whitespace-nowrap md:inline-flex">обсудить проект</Button>
          <button type="button" className="grid size-10 place-items-center rounded-md border border-line lg:hidden" aria-label={open ? 'закрыть меню' : 'открыть меню'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <m.nav id="mobile-menu" aria-label="мобильное меню" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
            className="h-[calc(100dvh-4rem)] overflow-y-auto bg-bg px-5 pb-[max(env(safe-area-inset-bottom),24px)] pt-4 lg:hidden">
            <ul className="flex flex-col">
              {nav.map((n) => (
                <li key={n.to} className="border-b border-line">
                  <Link to={n.to} onClick={() => setOpen(false)} className="flex h-16 items-center text-2xl font-extrabold">{n.label}</Link>
                </li>
              ))}
            </ul>
            <Button to="/#contact" className="mt-8 w-full" onClick={() => setOpen(false)}>обсудить проект</Button>
          </m.nav>
        )}
      </AnimatePresence>
    </m.header>
  )
}
