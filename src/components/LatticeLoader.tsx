// @ts-nocheck
// LatticeLoader (React Bits style): сетка точек + таймер. Порт без изменений логики.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './LatticeLoader.css'

const PATTERNS: any = {
  orbit: { 3: { cells: [0, 1, 2, 7, null, 3, 6, 5, 4], loop: 8, scale: 1.2 } },
}
const MARKS: any = { 3: { done: [2, 3, 5, 7], error: [0, 2, 4, 6, 8] } }
const fmt = (ds: number) => (ds < 600 ? `${(ds / 10).toFixed(1)}s` : `${Math.floor(ds / 600)}m ${((ds % 600) / 10).toFixed(1)}s`)
const spoken = (ds: number) => (ds < 600 ? `${(ds / 10).toFixed(1)} с` : `${Math.floor(ds / 600)} мин ${((ds % 600) / 10).toFixed(1)} с`)

export default function LatticeLoader({
  label = 'denvorko', doneLabel = 'готово за', errorLabel = 'сбой через', status = 'working',
  shape = 'round', color = 'currentColor', doneColor = '#710014', errorColor = '#710014',
  cellSize = 6, gap = 2, fontSize = 14, step = 90, idleOpacity = 0.15, glow = false, glowColor = '',
  showTimer = true, className = '', style,
}: any) {
  const pat = PATTERNS.orbit[3]
  const marks = MARKS[3]
  const d = step * pat.scale
  const cycle = Math.round(pat.loop * d)
  const timerRef = useRef<HTMLSpanElement>(null)
  const dsRef = useRef(0)
  const markRef = useRef('done')
  const mark = status === 'working' ? markRef.current : status
  markRef.current = mark
  const [announce, setAnnounce] = useState(`${label}, загрузка`)

  const paint = (ds: number) => {
    dsRef.current = ds
    if (timerRef.current) timerRef.current.textContent = fmt(ds)
  }
  useLayoutEffect(() => {
    if (status !== 'working') return undefined
    const t0 = performance.now()
    paint(0)
    const id = setInterval(() => paint(Math.floor((performance.now() - t0) / 100)), 100)
    return () => clearInterval(id)
  }, [status])
  useEffect(() => {
    setAnnounce(status === 'working' ? `${label}, загрузка` : `${status === 'done' ? doneLabel : errorLabel}${showTimer ? ` ${spoken(dsRef.current)}` : ''}`)
  }, [status])

  return (
    <span role="status" className={`lattice-loader${className ? ` ${className}` : ''}`} data-status={status} data-shape={shape} data-glow={glow ? '' : undefined}
      style={{ '--ll-n': 3, '--ll-cell': `${cellSize}px`, '--ll-gap': `${gap}px`, '--ll-font': `${fontSize}px`, '--ll-color': color,
        '--ll-mark': status === 'error' ? errorColor : doneColor, '--ll-idle': idleOpacity, '--ll-glow': glowColor || color,
        '--ll-mark-glow': glowColor || (status === 'error' ? errorColor : doneColor), '--ll-cycle': `${cycle}ms`, ...style }}>
      <span className="lattice-loader__grid" aria-hidden="true">
        <span className="lattice-loader__layer lattice-loader__run">
          {pat.cells.map((unit: any, i: number) => (
            <span key={i} className="lattice-loader__cell" data-hole={unit == null ? '' : undefined}
              style={unit == null ? undefined : { animationDelay: `${Math.round(unit * d)}ms` }} />
          ))}
        </span>
        <span className="lattice-loader__layer lattice-loader__mark">
          {pat.cells.map((_: any, i: number) => (
            <span key={i} className="lattice-loader__cell" data-on={marks[mark].includes(i) ? '' : undefined} />
          ))}
        </span>
      </span>
      <span className="lattice-loader__label" aria-hidden="true">
        <span className="lattice-loader__text" data-active={status === 'working' ? '' : undefined}>{label}</span>
        <span className="lattice-loader__text" data-active={status === 'done' ? '' : undefined}>{doneLabel}</span>
        <span className="lattice-loader__text" data-active={status === 'error' ? '' : undefined}>{errorLabel}</span>
      </span>
      {showTimer ? <span ref={timerRef} className="lattice-loader__timer" aria-hidden="true">0.0s</span> : null}
      <span className="lattice-loader__sr">{announce}</span>
    </span>
  )
}
