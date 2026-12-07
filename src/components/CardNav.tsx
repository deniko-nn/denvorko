import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'
import './CardNav.css'

/** Порт React Bits CardNav на TypeScript: панель «Меню» с раскрывающимися карточками (пружинная анимация высоты). Иконки Hugeicons заменены встроенными SVG. */

export type CardNavLink = { label: string; href: string }
export type CardNavItem = { label: string; description?: string; links: CardNavLink[] }

type Props = {
  logo: ReactNode
  logoHref?: string
  items: CardNavItem[]
  cta?: CardNavLink
  surface?: 'glass' | 'solid'
  openOn?: 'click' | 'hover'
  cardEffect?: 'rise' | 'fade' | 'unfold'
  stagger?: number
  bounce?: number
  speed?: number
  cardHeight?: number
  maxWidth?: number
  linkComponent?: ElementType
  ariaLabel?: string
  className?: string
}

/** Тема под палитру сайта: Obsidian Black, Soft Pearl, Crimson Red. */
const THEME: Record<string, string> = {
  '--cn-panel': 'rgba(242, 241, 237, 0.1)',
  '--cn-solid': '#161616',
  '--cn-edge': 'rgba(242, 241, 237, 0.12)',
  '--cn-highlight': 'rgba(242, 241, 237, 0.1)',
  '--cn-shadow': '0 24px 48px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
  '--cn-text': '#f2f1ed',
  '--cn-muted': 'rgba(242, 241, 237, 0.62)',
  '--cn-hover': 'rgba(242, 241, 237, 0.08)',
  '--cn-ring': 'rgba(242, 241, 237, 0.7)',
  '--cn-tile': 'linear-gradient(180deg, #2a2a2a 0%, #1f1f1f 100%)',
  '--cn-tile-rim': 'inset 0 0 0 1px rgba(242, 241, 237, 0.08), inset 0 1px 0 rgba(242, 241, 237, 0.12), 0 4px 10px -4px rgba(0, 0, 0, 0.6)',
  '--cn-cta': '#710014',
  '--cn-cta-ink': '#f2f1ed',
  '--cn-cta-shadow': 'inset 0 1px 0 rgba(242, 241, 237, 0.2), 0 6px 16px -6px rgba(0, 0, 0, 0.6)',
  '--cn-cta-hover': 'brightness(1.25)',
}

const NARROW = 560
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const easeOut = (t: number) => 1 - (1 - t) ** 3

const Arrow = () => (
  <span className="card-nav__arrow" aria-hidden="true">
    {(['out', 'in'] as const).map((k) => (
      <svg key={k} className={`card-nav__arrow-icon card-nav__arrow-icon--${k}`} viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9" /></svg>
    ))}
  </span>
)

export function CardNav({
  logo, logoHref = '/', items, cta, surface = 'glass', openOn = 'click', cardEffect = 'rise',
  stagger = 0.12, bounce = 0.2, speed = 1, cardHeight = 176, maxWidth = 800,
  linkComponent: LinkComponent = 'a', ariaLabel = 'Основное меню', className = '',
}: Props) {
  const contentId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const engineRef = useRef<{ wake: () => void; refresh: () => void } | null>(null)
  const leaveRef = useRef(0)
  const introRef = useRef(true)
  const [open, setOpen] = useState(false)
  const [narrow, setNarrow] = useState(false)
  const [shown, setShown] = useState(false)

  const settingsRef = useRef({ open, cardEffect, stagger: clamp(stagger, 0, 0.3), bounce: clamp(bounce, 0, 1), speed: clamp(speed, 0.2, 3) })
  settingsRef.current = { open, cardEffect, stagger: clamp(stagger, 0, 0.3), bounce: clamp(bounce, 0, 1), speed: clamp(speed, 0.2, 3) }
  const setOpenRef = useRef(setOpen)

  const vars = {
    ...THEME,
    '--cn-max': `${maxWidth}px`, '--cn-bar': '60px', '--cn-inset': '8px', '--cn-gap': '8px', '--cn-radius': '18px', '--cn-card': `${cardHeight}px`,
    '--cn-blur': surface === 'glass' ? 'blur(20px) saturate(1.6)' : 'none',
    ...(surface === 'solid' ? { '--cn-panel': THEME['--cn-solid'] } : {}),
  } as CSSProperties

  // пружинная анимация высоты панели и появления карточек
  useEffect(() => {
    const panel = panelRef.current
    const content = contentRef.current
    if (!panel || !content) return undefined
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = { p: settingsRef.current.open ? 1 : 0, v: 0, height: content.offsetHeight, bar: 60 }
    let raf = 0
    let last = 0

    const render = () => {
      const s = settingsRef.current
      state.bar = parseFloat(getComputedStyle(panel).getPropertyValue('--cn-bar')) || 60
      panel.style.height = `${state.bar + Math.max(0, state.p) * state.height}px`
      const cards = cardRefs.current.filter((c): c is HTMLDivElement => Boolean(c))
      const count = cards.length
      const lag = count > 1 ? Math.min(s.stagger, 0.7 / (count - 1)) : 0
      const span = 1 - lag * (count - 1)
      cards.forEach((card, i) => {
        const local = clamp((state.p - i * lag) / Math.max(span, 0.05), 0, 1)
        const e = easeOut(local)
        if (s.cardEffect === 'unfold') {
          card.style.transform = `translateY(${(1 - e) * -10}px) rotateX(${(1 - e) * -72}deg)`
          card.style.opacity = `${clamp(local * 1.8, 0, 1)}`
          card.style.filter = ''
        } else if (s.cardEffect === 'fade') {
          card.style.transform = `translateY(${(1 - e) * 6}px)`
          card.style.opacity = `${e}`
          card.style.filter = e < 0.999 ? `blur(${(1 - e) * 6}px)` : ''
        } else {
          card.style.transform = `translateY(${(1 - e) * 26}px) scale(${0.97 + 0.03 * e})`
          card.style.opacity = `${e}`
          card.style.filter = ''
        }
      })
    }

    const tick = (now: number) => {
      raf = 0
      const s = settingsRef.current
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      const target = s.open ? 1 : 0
      if (reduce) { state.p = target; state.v = 0 } else {
        const k = 160 * s.speed * s.speed
        const zeta = s.open ? 1 - 0.68 * s.bounce : 1
        const steps = Math.ceil(dt / (1 / 240))
        const h = dt / steps
        for (let i = 0; i < steps; i++) {
          state.v += (-k * (state.p - target) - 2 * zeta * Math.sqrt(k) * state.v) * h
          state.p += state.v * h
        }
      }
      const done = Math.abs(state.p - target) < 0.0005 && Math.abs(state.v) < 0.002
      if (done) { state.p = target; state.v = 0 }
      render()
      if (done && target === 0) setShown(false)
      if (!done) raf = requestAnimationFrame(tick)
    }
    const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick) } }
    engineRef.current = { wake, refresh: () => { state.height = content.offsetHeight; render() } }
    render()
    const observer = new ResizeObserver(() => { state.height = content.offsetHeight; render() })
    observer.observe(content)
    return () => { cancelAnimationFrame(raf); observer.disconnect(); engineRef.current = null }
  }, [items.length, Boolean(cta), narrow])

  useLayoutEffect(() => {
    if (open) setShown(true)
    engineRef.current?.refresh()
    engineRef.current?.wake()
  }, [open])
  useEffect(() => { engineRef.current?.refresh() })

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const measure = () => setNarrow(root.offsetWidth < NARROW)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  // закрытие по клику снаружи и по Escape
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e: PointerEvent) => { if (e.target instanceof Node && rootRef.current?.contains(e.target)) return; setOpenRef.current(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenRef.current(false); menuRef.current?.focus() } }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])
  useEffect(() => () => window.clearTimeout(leaveRef.current), [])

  // вступительная анимация: «капсула» раскрывается в панель
  useLayoutEffect(() => {
    const panel = panelRef.current
    const bar = barRef.current
    if (!panel || !bar || !introRef.current) return
    introRef.current = false
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const w = panel.offsetWidth, h = panel.offsetHeight
    const radius = parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 18
    panel.animate([
      { clipPath: `inset(0px ${Math.max(0, (w - h) / 2)}px round ${h / 2}px)`, opacity: 0 },
      { clipPath: `inset(0px 0px round ${radius}px)`, opacity: 1 },
    ], { duration: 820, easing: EASE_OUT, fill: 'backwards' })
    Array.from(bar.children).forEach((child, i) => {
      child.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 560, delay: 220 + i * 70, easing: EASE_OUT, fill: 'backwards' })
    })
  }, [])

  const hover = openOn === 'hover'
  const onEnter = (e: React.PointerEvent) => { if (!hover || e.pointerType === 'touch') return; window.clearTimeout(leaveRef.current); setOpen(true) }
  const onLeave = (e: React.PointerEvent) => { if (!hover || e.pointerType === 'touch') return; window.clearTimeout(leaveRef.current); leaveRef.current = window.setTimeout(() => setOpen(false), 160) }

  const ctaButton = (wide: boolean) => cta && (
    <LinkComponent href={cta.href} className={wide ? 'card-nav__cta card-nav__cta--wide' : 'card-nav__cta'} tabIndex={wide && !open ? -1 : undefined} onClick={() => wide && setOpen(false)}>{cta.label}</LinkComponent>
  )

  return (
    <div ref={rootRef} className={['card-nav', className].filter(Boolean).join(' ')} data-open={open ? '' : undefined} data-shown={shown || open ? '' : undefined} data-narrow={narrow ? '' : undefined} style={vars} onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <nav ref={panelRef} className="card-nav__panel" aria-label={ariaLabel}>
        <div ref={barRef} className="card-nav__bar">
          <button ref={menuRef} type="button" className="card-nav__menu" aria-expanded={open} aria-controls={contentId} onClick={() => setOpen(!open)}>
            <span className="card-nav__burger" aria-hidden="true"><span className="card-nav__line card-nav__line--top" /><span className="card-nav__line card-nav__line--bottom" /></span>
            <span className="card-nav__menu-label">
              <span className="card-nav__word card-nav__word--open" aria-hidden={open}>Меню</span>
              <span className="card-nav__word card-nav__word--close" aria-hidden={!open}>Закрыть</span>
            </span>
          </button>
          <LinkComponent href={logoHref} className="card-nav__logo" aria-label="denvorko — на главную">{logo}</LinkComponent>
          {cta && !narrow && ctaButton(false)}
        </div>

        <div ref={contentRef} id={contentId} className="card-nav__content" aria-hidden={!open}>
          <div className="card-nav__cards">
            {items.map((item, index) => (
              <div key={item.label} ref={(el) => { cardRefs.current[index] = el }} className="card-nav__card">
                <div className="card-nav__card-head">
                  <span className="card-nav__label">{item.label}</span>
                  {item.description && <p className="card-nav__description">{item.description}</p>}
                </div>
                <ul className="card-nav__links">
                  {item.links.map((link) => (
                    <li key={link.label}>
                      <LinkComponent href={link.href} className="card-nav__link" tabIndex={open ? undefined : -1} onClick={() => setOpen(false)}><Arrow />{link.label}</LinkComponent>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {cta && narrow && <div ref={(el) => { cardRefs.current[items.length] = el }}>{ctaButton(true)}</div>}
        </div>
        <span className="card-nav__rim" />
      </nav>
    </div>
  )
}
