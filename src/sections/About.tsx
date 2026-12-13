import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import site from '../../site.config.json'
import { aboutPoints } from '../content/text'
import { Cubes } from '../components/Cubes'
import { Logo, Section } from '../components/ui'
import { Item, Reveal, Stagger } from '../lib/motion'

/** Цвета кубиков берём из CSS-переменных темы и обновляем при её переключении (WebGL не понимает var()). */
function useThemeColors() {
  const [c, setC] = useState({ face: '#171b24', edge: '#9aa3b5', fg: '#f3f5f9', accent: '#c5f36b' })
  useEffect(() => {
    const read = () => {
      const cs = getComputedStyle(document.documentElement)
      const v = (n: string, d: string) => cs.getPropertyValue(n).trim() || d
      setC({ face: v('--surface', '#171b24'), edge: v('--muted', '#9aa3b5'), fg: v('--fg', '#f3f5f9'), accent: v('--accent', '#c5f36b') })
    }
    read()
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [])
  return c
}

// Буква «d» из кубиков (сетка 10×10): '#' горит цветом текста, '*' акцентом (подчёркивание, как в логотипе).
const D = [
  '..........',
  '......#...',
  '......#...',
  '...####...',
  '..#...#...',
  '..#...#...',
  '..#...#...',
  '...####...',
  '......**..',
  '..........',
]

export function About() {
  const colors = useThemeColors()
  return (
    <Section id="about" title="технологии должны решать задачи бизнеса">
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          {site.photo ? (
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg border border-line bg-surface">
              <img src={`${import.meta.env.BASE_URL}${site.photo}`} alt="Дэн, digital-специалист" width={800} height={1000} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
          ) : (
            <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-lg border border-line bg-surface">
              <Cubes gridSize={10} gap={0.3} radius={3} maxAngle={45} edgeStyle="dotted" pattern={D} faceColor={colors.face} edgeColor={colors.edge} litColor={colors.fg} rippleColor={colors.accent}
                fallback={<Logo className="absolute left-1/2 top-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2 text-fg" />} />
            </div>
          )}
        </Reveal>
        <div>
          <Reveal>
            <p className="max-w-2xl text-lg text-muted md:text-xl">
              я Дэн, digital-специалист. помогаю бизнесу развиваться в интернете: делаю сайты, подключаю интеграции, настраиваю рекламу и seo. вместо нескольких исполнителей вы работаете с одним человеком, который отвечает за результат целиком.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-3 sm:grid-cols-2" gap={0.07}>
            {aboutPoints.map((p) => (
              <Item key={p}>
                <div className="flex h-full items-start gap-3 rounded-lg border border-line bg-surface p-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-ink"><Check size={14} aria-hidden="true" /></span>
                  <span>{p}</span>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  )
}
