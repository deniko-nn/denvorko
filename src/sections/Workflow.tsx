import { useRef } from 'react'
import { m, useInView, useScroll, useSpring } from 'framer-motion'
import { steps } from '../content/text'
import { Section } from '../components/ui'
import { Reveal } from '../lib/motion'

function Step({ n, title, text }: { n: number; title: string; text: string }) {
  const ref = useRef<HTMLLIElement>(null)
  const reached = useInView(ref, { margin: '-45% 0px -45% 0px', amount: 'some' })
  return (
    <li ref={ref} className="relative pl-16 md:pl-24">
      <span aria-hidden="true" className={`absolute left-0 top-0 grid size-12 place-items-center rounded-full border text-sm font-extrabold tabular-nums transition-colors duration-300 md:size-14 md:text-base ${reached ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-surface text-muted'}`}>{String(n).padStart(2, '0')}</span>
      <Reveal>
        <h3 className="text-2xl font-extrabold md:text-3xl">{title}</h3>
        <p className="mt-2 max-w-xl text-muted">{text}</p>
      </Reveal>
    </li>
  )
}

/** Вертикальная последовательность этапов; линия прогресса растёт с прокруткой (scaleY). */
export function Workflow() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })
  return (
    <Section id="workflow" title="от идеи до работающего решения" className="bg-surface/40">
      <div className="relative">
        <span aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-px bg-line md:left-7" />
        <m.span aria-hidden="true" style={{ scaleY }} className="absolute bottom-0 left-6 top-0 w-px origin-top bg-accent md:left-7" />
        <ol ref={ref} className="relative grid gap-12 md:gap-16">
          {steps.map((s, i) => <Step key={s.title} n={i + 1} {...s} />)}
        </ol>
      </div>
    </Section>
  )
}
