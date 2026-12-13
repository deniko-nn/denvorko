import { advantages } from '../content/text'
import { Section } from '../components/ui'
import { Item, Stagger } from '../lib/motion'

export function Advantages() {
  return (
    <Section id="advantages" title="почему комплексный подход эффективнее">
      <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {advantages.map((a, i) => (
          <Item key={a.title} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
            <div className="h-full rounded-lg border border-line bg-surface p-6 md:p-8">
              <a.icon size={28} className="text-accent-text" aria-hidden="true" />
              <h3 className="mt-6 text-xl font-extrabold leading-snug">{a.title}</h3>
              <p className="mt-3 text-muted">{a.text}</p>
              <div aria-hidden="true" className="mt-8 h-px w-12 bg-accent" />
            </div>
          </Item>
        ))}
      </Stagger>
    </Section>
  )
}
