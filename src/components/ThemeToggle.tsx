import { useLayoutEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

type Theme = 'dark' | 'light'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark')
  useLayoutEffect(() => { setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark') }, [])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theme-anim')
    root.dataset.theme = next
    window.setTimeout(() => root.classList.remove('theme-anim'), 300)
    document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = next === 'dark' ? '#0B0D12' : '#F5F6F8'
    try { localStorage.setItem('theme', next) } catch {}
    setTheme(next)
  }

  return (
    <button type="button" onClick={toggle} aria-label={theme === 'dark' ? 'включить светлую тему' : 'включить тёмную тему'}
      className="theme-toggle">
      <AnimatePresence mode="wait" initial={false}>
        <m.span key={theme} initial={{ opacity: 0, rotate: -60, scale: 0.6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 60, scale: 0.6 }} transition={{ duration: 0.15 }} className="theme-toggle__icon">
          {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </m.span>
      </AnimatePresence>
    </button>
  )
}
