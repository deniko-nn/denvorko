import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '../content/services'
import { landingFor } from '../content/landings'
import { Section } from '../components/ui'
import { Item, Stagger } from '../lib/motion'

// у каждой карточки свой узор: тонкие линии из переменной темы, гаснущие к краю
const patterns = [
  'repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 28px)',
  'radial-gradient(circle, var(--line) 1.5px, transparent 1.5px) 0 0 / 16px 16px',
  'repeating-radial-gradient(circle at 100% 100%, var(--line) 0 1px, transparent 1px 22px)',
  'repeating-linear-gradient(135deg, var(--line) 0 1px, transparent 1px 14px)',
  'repeating-conic-gradient(from 0deg at 100% 0, var(--line) 0 1deg, transparent 1deg 9deg)',
]

export function Services({ onPick }: { onPick: (id: string) => void }) {
  return (
    <Section id="services" title="комплексный подход к развитию бизнеса" text="пять направлений, которые можно заказать вместе или по отдельности.">
      <Stagger className="grid gap-4 lg:grid-cols-6">
        {services.map((s, i) => (
          <Item key={s.id} className={s.wide ? 'lg:col-span-4' : 'lg:col-span-2'}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-text/60 motion-reduce:transform-none md:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom_left,black,transparent_65%)]" style={{ background: patterns[i] }} />
              <div className="relative flex flex-1 flex-col">
                <span className="grid size-12 place-items-center rounded-lg bg-surface-2 text-accent-text transition duration-200 group-hover:bg-accent group-hover:text-accent-ink"><s.icon size={22} aria-hidden="true" /></span>
                <h3 className="mt-6 text-2xl font-extrabold leading-tight">{s.name}</h3>
                <p className="mt-3 max-w-md text-muted">{s.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((it) => <li key={it} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm"><Check size={14} className="text-accent-text" aria-hidden="true" />{it}</li>)}
                </ul>
                {(() => {
                  const l = landingFor(s.id), cls = 'mt-8 inline-flex w-fit items-center gap-1.5 pt-2 font-bold text-accent-text', icon = <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  // у направления есть своя страница, у остальных «подробнее» ведёт к форме с выбранной услугой
                  return l ? <Link to={`/${l.slug}/`} className={cls}>подробнее {icon}</Link> : <a href="#contact" onClick={() => onPick(s.id)} className={cls}>подробнее {icon}</a>
                })()}
              </div>
            </article>
          </Item>
        ))}
      </Stagger>
    </Section>
  )
}
