import { useRef } from 'react'
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { skills } from '../content/text'
import { Button, wrap } from '../components/ui'
import { ease } from '../lib/motion'

/** Интерактивная 3D-композиция: слои и кольца наклоняются за курсором. Только transform, без тяжёлой графики. */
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
  const chip = 'absolute rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-bold shadow-lg'
  return (
    <div ref={box} onPointerMove={move} onPointerLeave={reset} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[520px] [perspective:1100px]">
      <m.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="absolute inset-0">
        <div className="spin-slow absolute inset-[4%] rounded-full border border-dashed border-line [transform:translateZ(-80px)]" />
        <div className="absolute inset-[16%] rounded-full border border-line [transform:translateZ(-30px)]" />
        <div className="absolute inset-[28%] rounded-lg border border-accent/60 bg-accent/10 [transform:translateZ(10px)_rotate(12deg)]" />
        <div className="absolute inset-[22%] rounded-lg border border-line bg-surface/80 p-5 [transform:translateZ(60px)_rotate(-6deg)]">
          <div className="h-2 w-1/3 rounded-sm bg-accent" />
          <div className="mt-4 space-y-2">
            <div className="h-2 w-full rounded-sm bg-surface-2" />
            <div className="h-2 w-5/6 rounded-sm bg-surface-2" />
            <div className="h-2 w-2/3 rounded-sm bg-surface-2" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="h-10 rounded-sm bg-surface-2" /><div className="h-10 rounded-sm bg-surface-2" /><div className="h-10 rounded-sm bg-accent/80" />
          </div>
        </div>
        <span className={`${chip} float left-[2%] top-[18%] [transform:translateZ(110px)]`}>web</span>
        <span className={`${chip} float right-[4%] top-[34%] [animation-delay:-2s] [transform:translateZ(130px)]`}>seo</span>
        <span className={`${chip} float bottom-[16%] left-[10%] [animation-delay:-4s] [transform:translateZ(90px)]`}>crm</span>
        <span className={`${chip} float bottom-[10%] right-[16%] [animation-delay:-1s] [transform:translateZ(120px)]`}>ads</span>
      </m.div>
    </div>
  )
}

export function Hero() {
  const fade = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease, delay } })
  return (
    <section id="top" className="relative flex min-h-dvh items-center overflow-hidden pb-16 pt-28">
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-40 top-10 size-[640px] rounded-full [background:radial-gradient(closest-side,var(--accent)_0%,transparent_100%)] opacity-[0.08]" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -right-40 bottom-0 size-[560px] rounded-full [animation-direction:alternate-reverse] [background:radial-gradient(closest-side,var(--accent)_0%,transparent_100%)] opacity-[0.06]" />
      <div className={`${wrap} relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]`}>
        <div>
          <m.p {...fade(0.05)} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm">
            <span className="relative grid size-2 place-items-center"><span className="ping-dot absolute size-2 rounded-full bg-accent" /><span className="size-2 rounded-full bg-accent" /></span>
            открыт для новых проектов
          </m.p>
          <m.h1 {...fade(0.12)} className="mt-6 text-[clamp(2.25rem,5.6vw,5.25rem)] font-extrabold leading-[1.02] tracking-tight">
            создаю digital-решения, которые двигают бизнес вперёд
          </m.h1>
          <m.p {...fade(0.2)} className="mt-6 max-w-xl text-lg text-muted md:text-xl">
            разработка сайтов, интеграции, реклама и seo. объединяю дизайн, технологии и маркетинг для достижения реальных бизнес-целей.
          </m.p>
          <m.div {...fade(0.28)} className="mt-9 flex flex-wrap gap-3">
            <Button to="/#contact">обсудить проект</Button>
            <Button to="/#projects" variant="ghost">смотреть проекты</Button>
          </m.div>
          <m.ul {...fade(0.36)} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted" aria-label="компетенции">
            {skills.map((s) => <li key={s} className="inline-flex items-center gap-1.5"><Check size={16} className="text-accent-text" aria-hidden="true" />{s}</li>)}
          </m.ul>
        </div>
        <m.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease, delay: 0.2 }} className="hidden sm:block">
          <Art />
        </m.div>
      </div>
    </section>
  )
}
