import { useEffect, useRef, useState } from 'react'
import { Services } from './Services'
import { Projects } from './Projects'
import { Seo } from './Seo'
import StarBorder from './StarBorder'

// на компьютере строки разбиты вручную (\n), на телефоне переносятся сами; всё со строчной буквы, кроме имён
type PlanetComponent = typeof import('./AsteroidBeltPlanet').default

/** Планета (three.js) загружается и запускается, только когда хиро реально на экране:
    переход на главную сразу к блоку услуг не тратит секунду на WebGL, которого пользователь не видит. */
function LazyPlanet({ children, ...props }: { children: React.ReactNode; params: object; height: string }) {
  const [Planet, setPlanet] = useState<PlanetComponent | null>(null)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || Planet) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio <= 0) return
      io.disconnect()
      import('./AsteroidBeltPlanet').then((m) => setPlanet(() => m.default))
    }, { threshold: [0, 0.01] })
    io.observe(el)
    return () => io.disconnect()
  }, [Planet])
  if (Planet) return <Planet {...props}>{children}</Planet>
  return <section ref={ref} className="abp" style={{ height: props.height }}><div className="abp__over">{children}</div></section>
}

const MOBILE = ['привет, меня зовут Дэн', 'занимаюсь разработкой сайтов и их продвижением']
const DESKTOP = ['привет,\nменя зовут Дэн', 'занимаюсь разработкой сайтов\nи их продвижением']
const SPEED = [70, 38] // мс на символ: заголовок печатается медленнее

/** Печатает строки по очереди: следующая начинается, когда закончилась предыдущая.
    Число символов считается от времени, а не от числа тиков: под нагрузкой (WebGL) текст не отстаёт, а «догоняет». */
function useTyped(lines: string[]) {
  const [typed, setTyped] = useState<number[]>(() => lines.map(() => 0))
  useEffect(() => {
    // печатаем только при первом заходе на сайт (пока идёт заставка, html[data-pre]); дальше текст сразу готов
    const root = document.documentElement
    if (!root.hasAttribute('data-pre')) {
      setTyped(lines.map((l) => l.length))
      return
    }
    let id = 0
    const start = () => {
    const t0 = performance.now() + 500
    id = window.setInterval(() => {
      let t = performance.now() - t0
      const next = lines.map((l, i) => {
        const n = Math.max(0, Math.min(l.length, Math.floor(t / SPEED[i])))
        t -= l.length * SPEED[i] + 350
        return n
      })
      setTyped((old) => (old.every((v, i) => v === next[i]) ? old : next))
      if (next[next.length - 1] >= lines[lines.length - 1].length) clearInterval(id)
    }, 40)
    }
    const mo = new MutationObserver(() => { if (!root.hasAttribute('data-pre')) { mo.disconnect(); start() } }) // начинаем, когда заставка ушла
    mo.observe(root, { attributes: true, attributeFilter: ['data-pre'] })
    return () => { mo.disconnect(); clearInterval(id) }
  }, [lines])
  return typed
}

const goNext = () => document.getElementById('services')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

/** Одна бегущая строка. Напечатанная часть и ещё не напечатанная (прозрачная) лежат в одном потоке: перенос строк и выравнивание по правому краю не прыгают.
    Скринридер читает полный текст сразу. */
const Line = ({ text, count, tag: Tag, className }: { text: string; count: number; tag: 'h1' | 'p'; className: string }) => (
  <Tag className={className}>
    <span className="sr">{text.replace('\n', ' ')}</span>
    <span aria-hidden="true">{text.slice(0, count)}{count > 0 && count < text.length && <i className="typed__caret" />}<span className="typed__rest">{text.slice(count)}</span></span>
  </Tag>
)

/** Хиро: планета с поясом астероидов на светлом фоне, слева печатающийся текст, после него кнопка. Ниже пустой блок-цель. */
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
  return (
    <>
    <Seo title="denvorko — разработка сайтов и продвижение" description="дэн: делаю сайты под ключ и занимаюсь seo. лендинги, сайты компаний, интернет-магазины, веб-приложения." path="/" />
    <LazyPlanet height="100svh" params={desktop ? { ink: '#efe9fb', background: '#140a24', center: [0.74, 0.5], size: 0.8 } : { ink: '#efe9fb', background: '#140a24' }}>
      <div className="copy">
        <Line tag="h1" className="copy__title" text={LINES[0]} count={typed[0]} />
        <Line tag="p" className="copy__text" text={LINES[1]} count={typed[1]} />
        <div className={`copy__btn${done ? ' copy__btn--on' : ''}`} inert={!done}>
          <StarBorder className="cursor-target" color="#ff6b1a" trailColor="#ff6b1a" duration={6} direction="clockwise" stars={1} trailLength={0.3} thickness={1} radius={12} glow={0.7} hover="lap" sparkle clickPulse theme="dark" backgroundColor="#ff6b1a" textColor="#140a24" onClick={goNext}>
            полетели
          </StarBorder>
        </div>
      </div>
    </LazyPlanet>
    <Services />
    <Projects />
    </>
  )
}
