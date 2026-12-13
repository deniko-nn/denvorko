import { useEffect, useRef, useState } from 'react'
import { steps } from '../content/text'
import { Section } from '../components/ui'
import { Reveal } from '../lib/motion'

const pad = (n: number) => String(n + 1).padStart(2, '0')

/** Слева закреплён крупный номер текущего этапа, справа список этапов (на телефоне номер меньше, колонка уже). Текущий этап считается по положению на экране, а не по событиям пересечения: при быстрой прокрутке номер не отстаёт и не пропускает. */
export function Workflow() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.5 // этап считается текущим, когда его верх поднялся выше середины экрана
      let now = 0
      items.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= line) now = i })
      setActive(now)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  return (
    <Section id="workflow" title="от идеи до работающего решения" className="bg-surface/40">
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-5 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <div className="sticky top-24 lg:top-32">
            <div aria-hidden="true" className="relative h-[4.5rem] md:h-28 lg:h-[clamp(9rem,15vw,14rem)]">
              {/* все номера лежат друг на друге, виден один: быстрые смены просто перетекают, ничего не стоит в очереди */}
              {steps.map((s, i) => (
                <span key={s.title} className={`absolute inset-0 text-[4.5rem] font-extrabold md:text-[7rem] lg:text-[clamp(9rem,15vw,14rem)] leading-none tabular-nums text-accent-text transition duration-300 ease-out motion-reduce:transition-none ${i === active ? 'translate-y-0 opacity-100' : i < active ? '-translate-y-8 opacity-0' : 'translate-y-8 opacity-0'}`}>{pad(i)}</span>
              ))}
            </div>
            <p className="mt-4 text-xs font-bold tabular-nums text-muted md:text-sm lg:mt-6">этап {active + 1} из {steps.length}</p>
            <div aria-hidden="true" className="mt-2 flex gap-0.5 lg:mt-3 lg:gap-1">
              {steps.map((s, i) => <span key={s.title} className={`h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${i <= active ? 'bg-accent' : 'bg-line'}`} />)}
            </div>
          </div>
        </div>
        <ol className="border-b border-line">
          {steps.map((s, i) => (
            <li key={s.title} ref={(el) => { items.current[i] = el }} className="relative flex border-t border-line min-h-[45svh] items-center py-10 md:py-14 lg:min-h-[60svh]">
              {/* линия над активным этапом проявляется по scaleX */}
              <span aria-hidden="true" className={`absolute -top-px left-0 h-px w-full origin-left bg-accent transition-transform duration-500 motion-reduce:transition-none ${i === active ? 'scale-x-100' : 'scale-x-0'}`} />
              <Reveal className="min-w-0">
                <h3 className={`text-balance text-xl font-extrabold transition-colors duration-300 motion-reduce:transition-none min-[400px]:text-2xl sm:text-3xl md:text-5xl ${i === active ? 'text-accent-text' : 'text-fg'}`}>{s.title}</h3>
                <p className="mt-4 max-w-xl text-pretty text-lg text-muted">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
