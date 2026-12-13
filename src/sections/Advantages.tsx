import { advantages } from '../content/text'
import { Section } from '../components/ui'
import { Item, Stagger } from '../lib/motion'

export function Advantages() {
  return (
    <Section id="advantages" title="почему комплексный подход эффективнее">
      <Stagger className="advantages">
        {advantages.map((a, i) => (
          <Item key={a.title} className={i < 2 ? 'advantages__item advantages__item--wide' : 'advantages__item'}>
            <div className="advantage">
              <a.icon size={28} className="advantage__icon" aria-hidden="true" />
              <h3 className="advantage__title">{a.title}</h3>
              <p className="advantage__text">{a.text}</p>
              <div aria-hidden="true" className="advantage__line" />
            </div>
          </Item>
        ))}
      </Stagger>
    </Section>
  )
}
