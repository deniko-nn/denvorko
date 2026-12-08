import { useEffect, useState } from 'react'
import AsteroidBeltPlanet from './AsteroidBeltPlanet'
import StarBorder from './StarBorder'

const LINES = ['Привет, меня зовут Дэн', 'занимаюсь разработкой сайтов и их продвижением']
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

/** Одна бегущая строка: полный текст невидимо держит место (без прыжков вёрстки) и читается скринридером, печатаемый поверх. */
const Line = ({ text, count, tag: Tag, className }: { text: string; count: number; tag: 'h1' | 'p'; className: string }) => (
  <Tag className={className}>
    <span className="typed__full">{text}</span>
    <span className="typed__now" aria-hidden="true">{text.slice(0, count)}{count > 0 && count < text.length && <i className="typed__caret" />}</span>
  </Tag>
)

/** Хиро: планета с поясом астероидов, слева печатающийся текст, после него кнопка. */
export function Home() {
  const typed = useTyped(LINES)
  const done = typed[1] >= LINES[1].length // кнопка только после того, как текст целиком открылся
  return (
    <AsteroidBeltPlanet height="100svh" params={{ ink: '#f2f1ed', background: '#161616' }}>
      <div className="copy">
        <Line tag="h1" className="copy__title" text={LINES[0]} count={typed[0]} />
        <Line tag="p" className="copy__text" text={LINES[1]} count={typed[1]} />
        <div className={`copy__btn${done ? ' copy__btn--on' : ''}`} inert={!done}>
          <StarBorder className="cursor-target" color="#710014" trailColor="#710014" duration={6} direction="clockwise" stars={1} trailLength={0.3} thickness={1} radius={12} glow={0.7} hover="lap" sparkle clickPulse theme="light" backgroundColor="#f2f1ed" textColor="#161616">
            в путешествие
          </StarBorder>
        </div>
      </div>
    </AsteroidBeltPlanet>
  )
}
