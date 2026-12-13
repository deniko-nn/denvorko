import { useEffect, useRef } from 'react'

const FONT = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'

/** Ночное небо и луг из ascii-символов (луна, звёзды, цветы). Рисуется один раз на canvas и перерисовывается при смене размера, без анимации. */
export function AsciiNight({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cw = w < 640 ? 8 : 10, ch = cw * 1.6
      const cols = Math.ceil(w / cw), rows = Math.ceil(h / ch)
      let seed = 20240607
      const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
      const pick = (s: string) => s[Math.floor(rnd() * s.length)]
      const grid: ({ c: string; col: string } | undefined)[] = new Array(cols * rows)
      const put = (x: number, y: number, c: string, col: string) => {
        if (x >= 0 && x < cols && y >= 0 && y < rows) grid[y * cols + x] = { c, col }
      }
      const horizon = Math.round(rows * 0.6)
      // звёзды
      for (let y = 0; y < horizon; y++) for (let x = 0; x < cols; x++) if (rnd() < 0.012) put(x, y, pick('.*x,:'), 'rgba(160,175,205,0.55)')
      // луна: диск из плотных символов, по краю символы легче
      const narrow = w < 640
      const mx = Math.round(cols * (narrow ? 0.8 : 0.82)), my = Math.round(rows * (narrow ? 0.07 : 0.2)), mr = Math.max(4, Math.round(rows * (narrow ? 0.05 : 0.12)))
      for (let y = -mr - 2; y <= mr + 2; y++) for (let x = -mr * 2 - 4; x <= mr * 2 + 4; x++) {
        const d = Math.hypot(x / 1.7, y) / mr
        if (d < 1) put(mx + x, my + y, d < 0.82 ? (rnd() < 0.1 ? 'x' : '@') : pick('xo;:'), 'rgba(235,228,200,0.9)')
        else if (d < 1.25 && rnd() < 0.22) put(mx + x, my + y, pick(':.;'), 'rgba(235,228,200,0.28)')
      }
      // луг: цветы, чем ниже, тем крупнее и ярче; стебли тянутся до низа
      const flowers: { x: number; y: number; r: number; hero: boolean }[] = []
      for (let i = 0; i < Math.round(cols / 7); i++) {
        const t = Math.pow(rnd(), 0.8)
        flowers.push({ x: Math.round(rnd() * cols), y: horizon + Math.round(t * (rows - horizon - 2)), r: 2 + Math.round(t * 5), hero: false })
      }
      flowers.push({ x: Math.round(cols * 0.5), y: Math.round(rows * 0.8), r: Math.max(7, Math.round(rows * 0.11)), hero: true })
      flowers.sort((a, b) => a.y - b.y)
      for (const f of flowers) {
        const depth = (f.y - horizon) / Math.max(1, rows - horizon)
        for (let y = f.y; y < rows; y++) if (rnd() < 0.85) put(f.x, y, pick('|!'), `rgba(90,130,110,${0.12 + depth * 0.25})`)
        const col = f.hero ? 'rgba(197,243,107,0.95)' : `rgba(122,162,255,${0.3 + depth * 0.55})`
        for (let y = -f.r; y <= f.r; y++) for (let x = -f.r * 2; x <= f.r * 2; x++) {
          const d = Math.hypot(x / 1.7, y) / f.r
          if (d < 1 && !(f.hero && d < 0.28 && rnd() < 0.8)) put(f.x + x, f.y + y, d < 0.8 ? pick('@@@Y[]&') : pick('?|(*'), col)
        }
      }
      // трава
      for (let y = horizon; y < rows; y++) for (let x = 0; x < cols; x++) if (!grid[y * cols + x] && rnd() < 0.025) put(x, y, pick("|'`/"), 'rgba(90,130,110,0.3)')
      ctx.clearRect(0, 0, w, h)
      ctx.font = `${cw * 1.5}px ${FONT}`
      ctx.textBaseline = 'top'
      for (let i = 0; i < grid.length; i++) {
        const g = grid[i]
        if (!g) continue
        ctx.fillStyle = g.col
        ctx.fillText(g.c, (i % cols) * cw, Math.floor(i / cols) * ch)
      }
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [])
  return <canvas ref={ref} aria-hidden="true" className={`block size-full ${className}`} />
}
