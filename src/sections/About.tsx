import { Check } from 'lucide-react'
import site from '../../site.config.json'
import { aboutPoints } from '../content/text'
import { Logo, Section } from '../components/ui'
import { Item, Reveal, Stagger } from '../lib/motion'

export function About() {
  return (
    <Section id="about" title="технологии должны решать задачи бизнеса">
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg border border-line bg-surface">
            {site.photo ? (
              <img src={`${import.meta.env.BASE_URL}${site.photo}`} alt="Дэн, digital-специалист" width={800} height={1000} loading="lazy" decoding="async" className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center [background:radial-gradient(circle_at_30%_20%,var(--surface-2),transparent_70%)]">
                <Logo className="size-1/3 text-fg" />
              </div>
            )}
          </div>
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
