import { useEffect, useRef, useState } from 'react'
import { steps } from '../content/text'
import { Section } from '../components/ui'
import { Reveal } from '../lib/motion'

const pad = (n: number) => String(n + 1).padStart(2, '0')

export function Workflow() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.5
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
    <Section id="workflow" title="от идеи до работающего решения" tinted>
      <div className="workflow">
        <div>
          <div className="workflow__sticky">
            <div aria-hidden="true" className="workflow__numbers">
              {steps.map((s, i) => (
                <span key={s.title} className={`workflow__number ${i === active ? 'is-current' : i < active ? 'is-past' : 'is-upcoming'}`}>{pad(i)}</span>
              ))}
            </div>
            <p className="workflow__counter">этап {active + 1} из {steps.length}</p>
            <div aria-hidden="true" className="workflow__bar">
              {steps.map((s, i) => <span key={s.title} className={i <= active ? 'workflow__segment is-done' : 'workflow__segment'} />)}
            </div>
          </div>
        </div>
        <ol className="workflow__steps">
          {steps.map((s, i) => (
            <li key={s.title} ref={(el) => { items.current[i] = el }} className={i === active ? 'workflow__step is-current' : 'workflow__step'}>
              <span aria-hidden="true" className="workflow__step-line" />
              <Reveal className="workflow__step-body">
                <h3 className="workflow__step-title">{s.title}</h3>
                <p className="workflow__step-text">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
