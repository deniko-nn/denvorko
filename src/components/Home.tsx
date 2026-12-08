import { useEffect, useState } from 'react'
import AsteroidBeltPlanet from './AsteroidBeltPlanet'
import StarBorder from './StarBorder'

// на компьютере строки разбиты вручную (\n), на телефоне переносятся сами; всё со строчной буквы, кроме имён
const MOBILE = ['привет, меня зовут Дэн', 'занимаюсь разработкой сайтов и их продвижением']
const DESKTOP = ['привет,\nменя зовут Дэн', 'занимаюсь разработкой сайтов\nи их продвижением']
const SPEED = [70, 38] // мс на символ: заголовок печатается медленнее

/** Печатает строки по очереди: следующая начинается, когда закончилась предыдущая.
    Число символов считается от времени, а не от числа тиков: под нагрузкой (WebGL) текст не отстаёт, а «догоняет». */
function useTyped(lines: string[]) {
  const [typed, setTyped] = useState<number[]>(() => lines.map(() => 0))
  useEffect(() => {
    const t0 = performance.now() + 500
    const id = window.setInterval(() => {
      let t = performance.now() - t0
      const next = lines.map((l, i) => {
        const n = Math.max(0, Math.min(l.length, Math.floor(t / SPEED[i])))
        t -= l.length * SPEED[i] + 350
        return n
      })
      setTyped((old) => (old.every((v, i) => v === next[i]) ? old : next))
      if (next[next.length - 1] >= lines[lines.length - 1].length) clearInterval(id)
    }, 40)
    return () => clearInterval(id)
  }, [lines])
  return typed
}

/** Пока кнопка не появилась, страница не прокручивается (колесо, касание, клавиши). */
function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const el = document.documentElement
    window.scrollTo(0, 0)
    el.style.overflow = 'hidden'
    return () => { el.style.overflow = '' }
  }, [locked])
}

/** Текст и кнопка берут левый край и ширину у навигации (CSS-переменные --nav-l и --nav-w) и не выходят за её длину. */
function useNavBox() {
  useEffect(() => {
    const nav = document.querySelector('.gooey-nav')
    if (!nav) return
    const root = document.documentElement.style
    const sync = () => {
      const r = nav.getBoundingClientRect()
      root.setProperty('--nav-l', `${r.left}px`)
      root.setProperty('--nav-w', `${r.width}px`)
    }
    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(nav)
    return () => ro.disconnect()
  }, [])
}

const goNext = () => document.getElementById('next')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

/** Одна бегущая строка. Напечатанная часть и ещё не напечатанная (прозрачная) лежат в одном потоке: перенос строк и выравнивание по правому краю не прыгают.
    Скринридер читает полный текст сразу. */
const Line = ({ text, count, tag: Tag, className }: { text: string; count: number; tag: 'h1' | 'p'; className: string }) => (
  <Tag className={className}>
    <span className="sr">{text.replace('\n', ' ')}</span>
    <span aria-hidden="true">{text.slice(0, count)}{count > 0 && count < text.length && <i className="typed__caret" />}<span className="typed__rest">{text.slice(count)}</span></span>
  </Tag>
)

/** Хиро: планета с поясом астероидов на светлом фоне, слева печатающийся текст, после него кнопка (до неё скролл закрыт). Ниже пустой блок-цель. */
export function Home() {
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const m = matchMedia('(min-width: 900px)')
    const update = () => setDesktop(m.matches)
    update()
    m.addEventListener('change', update)
    return () => m.removeEventListener('change', update)
  }, [])
  const LINES = desktop ? DESKTOP : MOBILE
  const typed = useTyped(LINES)
  const done = typed[1] >= LINES[1].length // кнопка только после того, как текст целиком открылся
  useScrollLock(!done)
  useNavBox()
  return (
    <>
    <AsteroidBeltPlanet height="100svh" params={desktop ? { ink: '#161616', background: '#f2f1ed', center: [0.74, 0.5], size: 0.8 } : { ink: '#161616', background: '#f2f1ed' }}>
      <div className="copy">
        <Line tag="h1" className="copy__title" text={LINES[0]} count={typed[0]} />
        <Line tag="p" className="copy__text" text={LINES[1]} count={typed[1]} />
        <div className={`copy__btn${done ? ' copy__btn--on' : ''}`} inert={!done}>
          <StarBorder className="cursor-target" color="#710014" trailColor="#710014" duration={6} direction="clockwise" stars={1} trailLength={0.3} thickness={1} radius={12} glow={0.7} hover="lap" sparkle clickPulse theme="light" backgroundColor="#161616" textColor="#f2f1ed" onClick={goNext}>
            полетели
          </StarBorder>
        </div>
      </div>
    </AsteroidBeltPlanet>
    <section id="next" className="next" aria-label="следующий блок" />
    </>
  )
}
