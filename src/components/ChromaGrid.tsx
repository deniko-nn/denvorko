import { Link } from 'react-router-dom'
import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react'
import '../styles/chroma.css'

export type ChromaItem = { image: string; alt?: string; title: string; subtitle?: string; accent?: string; url?: string; to?: string }

type Props = {
  items: ChromaItem[]
  columns?: number
  minCardWidth?: number
  gap?: number
  radius?: number // радиус прожектора, px
  softness?: number // 0..1, мягкость края
  damping?: number // инерция прожектора, с
  fadeOut?: number // затухание после ухода курсора, с
  grayscale?: number
  dim?: number
  glow?: number
  borderGlow?: number
  aspectRatio?: string
  cardRadius?: number
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

// Плавный спад маски: 13 стопов вместо резкого края.
const falloffStops = (softness: number) => {
  const core = clamp(1 - softness, 0, 0.95)
  const stops: string[] = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    const u = clamp((t - core) / Math.max(0.0001, 1 - core), 0, 1)
    const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10)
    stops.push(`rgba(0, 0, 0, ${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`)
  }
  return stops.join(', ')
}

/** Сетка карточек: чёрно-белые, цвет проявляется под курсором (радиус `radius`). Только маски и opacity, анимация идёт, пока курсор двигается. */
export function ChromaGrid({
  items, columns = 3, minCardWidth = 180, gap = 16, radius = 260, softness = 0.6, damping = 0.45, fadeOut = 0.6,
  grayscale = 1, dim = 0.12, glow = 0.5, borderGlow = 1, aspectRatio = '8 / 5', cardRadius = 8,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const settingsRef = useRef({ damping, fadeOut })
  const placeRef = useRef<(() => void) | null>(null)
  settingsRef.current = { damping, fadeOut }

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const state = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0, primed: false }
    let raf = 0
    let last = 0

    // Смещение каждой карточки относительно сетки: маска у каждой своя, прожектор общий.
    const place = () => {
      const box = root.getBoundingClientRect()
      root.querySelectorAll<HTMLElement>('[data-chroma-area]').forEach((node) => {
        const rect = node.getBoundingClientRect()
        node.style.setProperty('--chroma-ox', `${rect.left - box.left}px`)
        node.style.setProperty('--chroma-oy', `${rect.top - box.top}px`)
      })
    }
    placeRef.current = place

    const frame = (now: number) => {
      raf = 0
      const s = settingsRef.current
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      const follow = reduce ? 1 : 1 - Math.exp(-dt / Math.max(0.01, s.damping * 0.32))
      state.x += (state.tx - state.x) * follow
      state.y += (state.ty - state.y) * follow
      const span = state.target > state.power ? 0.1 : Math.max(0.02, s.fadeOut * 0.35)
      state.power += (state.target - state.power) * (reduce ? 1 : 1 - Math.exp(-dt / span))
      root.style.setProperty('--chroma-x', `${state.x.toFixed(2)}px`)
      root.style.setProperty('--chroma-y', `${state.y.toFixed(2)}px`)
      root.style.setProperty('--chroma-power', state.power.toFixed(4))
      const settled = Math.abs(state.tx - state.x) < 0.1 && Math.abs(state.ty - state.y) < 0.1 && Math.abs(state.target - state.power) < 0.002
      if (settled) {
        state.power = state.target
        root.style.setProperty('--chroma-power', state.power.toFixed(4))
        last = 0
      } else raf = requestAnimationFrame(frame)
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame) }

    const onMove = (e: PointerEvent) => {
      const box = root.getBoundingClientRect()
      state.tx = e.clientX - box.left
      state.ty = e.clientY - box.top
      if (!state.primed || state.power < 0.02) { state.x = state.tx; state.y = state.ty; state.primed = true }
      state.target = 1
      wake()
    }
    const onLeave = () => { state.target = 0; wake() }

    const ro = new ResizeObserver(place)
    ro.observe(root)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerdown', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointercancel', onLeave)
    place()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointercancel', onLeave)
      placeRef.current = null
    }
  }, [])

  useLayoutEffect(() => { placeRef.current?.() })

  const style = {
    '--chroma-cols': Math.max(1, Math.round(columns)),
    '--chroma-min': `${Math.max(80, minCardWidth)}px`,
    '--chroma-gap': `${Math.max(0, gap)}px`,
    '--chroma-r': `${Math.max(20, radius)}px`,
    '--chroma-stops': falloffStops(clamp(softness, 0, 1)),
    '--chroma-gray': clamp(grayscale, 0, 1),
    '--chroma-dim': clamp(dim, 0, 0.9),
    '--chroma-glow': clamp(glow, 0, 1),
    '--chroma-border': clamp(borderGlow, 0, 1),
    '--chroma-ratio': aspectRatio,
    '--chroma-radius': `${Math.max(0, cardRadius)}px`,
  } as CSSProperties

  return (
    <div ref={rootRef} className="chroma-grid" style={style}>
      <div className="chroma-grid-inner">
        {items.map((item) => {
          const body = (
            <>
              <span className="chroma-wash" aria-hidden="true" />
              <div className="chroma-media" data-chroma-area="">
                <img className="chroma-mono" src={item.image} alt={item.alt ?? item.title} width={1280} height={800} loading="lazy" decoding="async" />
                <img className="chroma-color" src={item.image} alt="" aria-hidden="true" width={1280} height={800} loading="lazy" decoding="async" />
                <span className="chroma-media-rim" aria-hidden="true" />
              </div>
              <div className="chroma-info">
                <span className="chroma-title">{item.title}{item.url && !item.to && <span className="sr-only">, откроется в новой вкладке</span>}</span>
                {item.subtitle && <span className="chroma-subtitle">{item.subtitle}</span>}
              </div>
              <span className="chroma-card-rim" aria-hidden="true" />
              <span className="chroma-card-glow" aria-hidden="true" />
            </>
          )
          const cardStyle = { '--chroma-accent': item.accent ?? 'var(--accent)' } as CSSProperties
          if (item.to) return <Link key={item.title} className="chroma-card" data-chroma-area="" style={cardStyle} to={item.to}>{body}</Link>
          return item.url ? (
            <a key={item.title} className="chroma-card" data-chroma-area="" style={cardStyle} href={item.url} target="_blank" rel="noopener noreferrer">{body}</a>
          ) : (
            <article key={item.title} className="chroma-card" data-chroma-area="" style={cardStyle}>{body}</article>
          )
        })}
      </div>
    </div>
  )
}
