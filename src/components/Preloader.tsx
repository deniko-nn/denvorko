import { useEffect, useState } from 'react'
import LatticeLoader from './LatticeLoader'

const KEY = 'dv-seen'
const MIN = 900 // мс: чтобы лоадер не мигал на быстрой загрузке

/** Заставка на весь сайт, только при первом заходе (флаг в localStorage).
 *  Показывается атрибутом html[data-pre], который ставит скрипт в index.html до первой отрисовки. */
export function Preloader() {
  const [phase, setPhase] = useState<'working' | 'done' | 'out' | 'gone'>('working')

  useEffect(() => {
    const root = document.documentElement
    if (!root.hasAttribute('data-pre')) { setPhase('gone'); return }
    // пока заставка закрывает сайт, до него нельзя дотянуться табом и скринридером
    const behind = document.querySelectorAll('header.top, main, footer')
    behind.forEach((e) => e.setAttribute('inert', ''))
    const t0 = performance.now()
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise<void>((r) => addEventListener('load', () => r(), { once: true }))
    const timers: number[] = []
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      timers.push(window.setTimeout(() => {
        setPhase('done')
        timers.push(window.setTimeout(() => {
          setPhase('out')
          timers.push(window.setTimeout(() => {
            root.removeAttribute('data-pre')
            behind.forEach((e) => e.removeAttribute('inert'))
            try { localStorage.setItem(KEY, '1') } catch { /* приватный режим: покажем снова, не страшно */ }
            setPhase('gone')
          }, 450))
        }, 700))
      }, Math.max(0, MIN - (performance.now() - t0))))
    }
    Promise.all([loaded, document.fonts?.ready]).then(finish)
    timers.push(window.setTimeout(finish, 8000)) // не держим заставку дольше 8 с
    return () => { timers.forEach(clearTimeout); behind.forEach((e) => e.removeAttribute('inert')) }
  }, [])

  if (phase === 'gone') return null
  return (
    <div className={`pre${phase === 'out' ? ' pre--out' : ''}`} aria-hidden={phase === 'out'}>
      <LatticeLoader status={phase === 'working' ? 'working' : 'done'} label="denvorko" doneLabel="готово за" cellSize={8} gap={3} fontSize={16} />
    </div>
  )
}
