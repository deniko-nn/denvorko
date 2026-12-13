import { useRef } from 'react'
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { skills } from '../content/text'
import { Button } from '../components/ui'
import { ease, enter as fade } from '../lib/motion'

function Art() {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rx = useSpring(useTransform(py, [-1, 1], [12, -12]), { stiffness: 80, damping: 18 })
  const ry = useSpring(useTransform(px, [-1, 1], [-14, 14]), { stiffness: 80, damping: 18 })
  const box = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect()
    px.set(((e.clientX - r.left) / r.width) * 2 - 1)
    py.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const reset = () => { px.set(0); py.set(0) }
  return (
    <div ref={box} onPointerMove={move} onPointerLeave={reset} aria-hidden="true" className="hero-art">
      <m.div style={{ rotateX: rx, rotateY: ry }} className="hero-art__scene">
        <div className="hero-art__orbit spin-slow" />
        <div className="hero-art__ring" />
        <div className="hero-art__plate" />
        <div className="hero-art__card">
          <div className="hero-art__bar" />
          <div className="hero-art__lines">
            <div className="hero-art__line" />
            <div className="hero-art__line" />
            <div className="hero-art__line" />
          </div>
          <div className="hero-art__blocks">
            <div className="hero-art__block" />
            <div className="hero-art__block" />
            <div className="hero-art__block" />
          </div>
        </div>
        <span className="hero-art__chip hero-art__chip--web float">web</span>
        <span className="hero-art__chip hero-art__chip--seo float">seo</span>
        <span className="hero-art__chip hero-art__chip--crm float">crm</span>
        <span className="hero-art__chip hero-art__chip--ads float">ads</span>
      </m.div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="hero">
      <div aria-hidden="true" className="hero__glow hero__glow--left drift" />
      <div aria-hidden="true" className="hero__glow hero__glow--right drift" />
      <div className="container hero__inner">
        <div>
          <m.h1 {...fade(0.05)} className="hero__title">
            создаю digital-решения, которые двигают бизнес вперёд
          </m.h1>
          <m.p {...fade(0.2)} className="hero__lead">
            разработка сайтов, интеграции, реклама и seo. объединяю дизайн, технологии и маркетинг для достижения реальных бизнес-целей.
          </m.p>
          <m.div {...fade(0.28)} className="hero__actions">
            <Button to="/#contact">обсудить проект</Button>
            <Button to="/#projects" variant="ghost">смотреть проекты</Button>
          </m.div>
          <m.ul {...fade(0.36)} className="hero__skills" aria-label="компетенции">
            {skills.map((s) => <li key={s} className="hero__skill"><Check size={16} className="hero__skill-icon" aria-hidden="true" />{s}</li>)}
          </m.ul>
        </div>
        <m.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease, delay: 0.2 }} className="hero__art">
          <Art />
        </m.div>
      </div>
    </section>
  )
}
