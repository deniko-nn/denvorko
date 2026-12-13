import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '../content/services'
import { landingFor } from '../content/landings'
import { Section } from '../components/ui'
import { Item, Stagger } from '../lib/motion'

export function Services({ onPick }: { onPick: (id: string) => void }) {
  return (
    <Section id="services" title="комплексный подход к развитию бизнеса" text="пять направлений, которые можно заказать вместе или по отдельности.">
      <Stagger className="services">
        {services.map((s, i) => {
          const landing = landingFor(s.id)
          const arrow = <ArrowUpRight size={18} aria-hidden="true" className="service-card__arrow" />
          return (
            <Item key={s.id} className={s.wide ? 'services__item services__item--wide' : 'services__item'}>
              <article className="service-card">
                <div aria-hidden="true" className={`service-card__pattern service-card__pattern--${i + 1}`} />
                <div className="service-card__body">
                  <span className="service-card__icon"><s.icon size={22} aria-hidden="true" /></span>
                  <h3 className="service-card__title">{s.name}</h3>
                  <p className="service-card__text">{s.text}</p>
                  <ul className="service-card__tags">
                    {s.items.map((it) => <li key={it} className="service-card__tag"><Check size={14} className="service-card__tag-icon" aria-hidden="true" />{it}</li>)}
                  </ul>
                  {landing
                    ? <Link to={`/${landing.slug}/`} className="service-card__more">подробнее {arrow}</Link>
                    : <a href="#contact" onClick={() => onPick(s.id)} className="service-card__more">подробнее {arrow}</a>}
                </div>
              </article>
            </Item>
          )
        })}
      </Stagger>
    </Section>
  )
}
