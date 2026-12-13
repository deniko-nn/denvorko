import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useInView } from 'framer-motion'
import { steps } from '../content/text'
import { Section } from '../components/ui'
import { Reveal } from '../lib/motion'

const pad = (n: number) => String(n + 1).padStart(2, '0')

function Step({ i, title, text, on, onReach }: { i: number; title: string; text: string; on: boolean; onReach: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null)
  const reached = useInView(ref, { margin: '-45% 0px -45% 0px', amount: 'some' })
  useEffect(() => { if (reached) onReach(i) }, [reached, i, onReach])
  return (
    <li ref={ref} className="relative border-t border-line py-10 md:py-14">
      {/* линия над активным этапом проявляется по scaleX */}
      <span aria-hidden="true" className={`absolute -top-px left-0 h-px w-full origin-left bg-accent transition-transform duration-500 motion-reduce:transition-none ${on ? 'scale-x-100' : 'scale-x-0'}`} />
      <Reveal>
        <span className="text-sm font-extrabold tabular-nums text-accent-text lg:hidden">{pad(i)}</span>
        <h3 className={`mt-2 text-balance text-3xl font-extrabold transition-colors duration-300 motion-reduce:transition-none md:text-5xl lg:mt-0 ${on ? 'text-accent-text' : 'text-fg'}`}>{title}</h3>
        <p className="mt-4 max-w-xl text-pretty text-lg text-muted">{text}</p>
      </Reveal>
    </li>
  )
}

/** Слева закреплён крупный контурный номер текущего этапа, справа список этапов. Номер меняется по прокрутке (opacity и transform). На телефоне номер стоит над заголовком этапа. */
export function Workflow() {
  const [active, setActive] = useState(0)
  return (
    <Section id="workflow" title="от идеи до работающего решения" className="bg-surface/40">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="hidden lg:block">
          <div className="sticky top-32">
            <div aria-hidden="true" className="relative h-[clamp(9rem,15vw,14rem)] overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <m.span key={active} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -32 }} transition={{ duration: 0.2 }}
                  className="absolute inset-0 text-[clamp(9rem,15vw,14rem)] font-extrabold leading-none tabular-nums text-transparent [-webkit-text-stroke:2px_var(--accent-text)]">{pad(active)}</m.span>
              </AnimatePresence>
            </div>
            <p className="mt-6 text-sm font-bold tabular-nums text-muted">этап {active + 1} из {steps.length}</p>
            <div aria-hidden="true" className="mt-3 flex gap-1">
              {steps.map((s, i) => <span key={s.title} className={`h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${i <= active ? 'bg-accent' : 'bg-line'}`} />)}
            </div>
          </div>
        </div>
        <ol className="border-b border-line">
          {steps.map((s, i) => <Step key={s.title} i={i} title={s.title} text={s.text} on={i === active} onReach={setActive} />)}
        </ol>
      </div>
    </Section>
  )
}
