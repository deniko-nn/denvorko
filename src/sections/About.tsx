import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import site from '../../site.config.json'
import { aboutPoints } from '../content/text'
import { Cubes } from '../components/Cubes'
import { Logo, Section } from '../components/ui'
import { Item, Reveal, Stagger } from '../lib/motion'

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
      <div className="about">
        <Reveal>
          {site.photo ? (
            <div className="about__photo">
              <img src={`${import.meta.env.BASE_URL}${site.photo}`} alt="Дэн, digital-специалист" width={800} height={1000} loading="lazy" decoding="async" className="about__photo-img" />
            </div>
          ) : (
            <div className="about__cubes">
              <Cubes gridSize={10} gap={0.3} radius={3} maxAngle={45} edgeStyle="dotted" pattern={D} faceColor={colors.face} edgeColor={colors.edge} litColor={colors.fg} rippleColor={colors.accent}
                fallback={<Logo className="about__logo" />} />
            </div>
          )}
        </Reveal>
        <div>
          <Reveal>
            <p className="about__lead">
              я Дэн, digital-специалист. помогаю бизнесу развиваться в интернете: делаю сайты, подключаю интеграции, настраиваю рекламу и seo. вместо нескольких исполнителей вы работаете с одним человеком, который отвечает за результат целиком.
            </p>
          </Reveal>
          <Stagger className="about__points" gap={0.07}>
            {aboutPoints.map((p) => (
              <Item key={p}>
                <div className="about__point">
                  <span className="about__point-icon"><Check size={14} aria-hidden="true" /></span>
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
