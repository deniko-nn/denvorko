import { useEffect, useState } from 'react'
import { Topography } from './Topography'

export function PageBackground() {
  const [t, setT] = useState({ color: '#c5f36b', light: false })
  useEffect(() => {
    const read = () => {
      const el = document.documentElement
      setT({ color: getComputedStyle(el).getPropertyValue('--accent-text').trim() || '#c5f36b', light: el.dataset.theme === 'light' })
    }
    read()
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [])
  return (
    <div aria-hidden="true" className="page-background">
      <Topography color={t.color} lightMode={t.light} opacity={0.15} lineCount={34} lineWidth={1.2} elevation={0.5} foreground={0.2} tilt={90} speed={0.45}
        direction="backward" depthOfField={0.4} fog={0.35} majorLines={false} scale={1.8} detail={0.15} glow={0} mouseInteraction={false} clickEffect="none" dpr={1} />
    </div>
  )
}
