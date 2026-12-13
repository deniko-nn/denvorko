import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { m } from 'framer-motion'
import { Check } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Button, Section, wrap } from '../components/ui'
import { Item, Reveal, Stagger } from '../lib/motion'
import { enter } from '../lib/motion'
import { landings } from '../content/landings'
import type { Landing as Page } from '../content/landings'
import { services } from '../content/services'
import { Faq } from '../sections/Faq'
import { Contact } from '../sections/Contact'

/** Посадочная страница одной услуги под рекламу и seo: суть, состав работ, этапы, вопросы и форма с уже выбранным направлением. */
export function Landing({ page }: { page: Page }) {
  const [service, setService] = useState(page.service)
  const others = landings.filter((l) => l.slug !== page.slug)
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <>
      <Seo title={page.title} description={page.description} path={`/${page.slug}/`} />
      <Head><script type="application/ld+json">{JSON.stringify(ld)}</script></Head>
      <section className={`${wrap} pb-20 pt-32 md:pb-28 md:pt-40`}>
        <m.p {...enter(0)} className="text-sm font-bold text-accent-text">{services.find((s) => s.id === page.service)?.name}</m.p>
        <m.h1 {...enter(0.05)} className="mt-4 max-w-4xl text-[clamp(2.25rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-tight">{page.h1}</m.h1>
        <m.p {...enter(0.12)} className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{page.lead}</m.p>
        <m.div {...enter(0.2)} className="mt-8"><Button to="#contact">обсудить проект</Button></m.div>
      </section>

      <Section id="include" title="что входит" className="bg-surface/40">
        <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {page.include.map((x) => (
            <Item key={x.title}>
              <article className="h-full rounded-lg border border-line bg-surface p-6">
                <h3 className="text-xl font-extrabold">{x.title}</h3>
                <p className="mt-2 text-muted">{x.text}</p>
              </article>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Section id="for-whom" title="кому подойдёт">
        <Reveal><ul className="grid max-w-3xl gap-4">
          {page.forWhom.map((t) => <li key={t} className="flex items-start gap-3 text-lg"><Check size={22} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />{t}</li>)}
        </ul></Reveal>
      </Section>

      <Section id="steps" title="как это проходит" className="bg-surface/40">
        <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {page.steps.map((x, i) => (
            <Item key={x.title}>
              <div className="h-full rounded-lg border border-line bg-surface p-6">
                <span className="text-sm font-extrabold tabular-nums text-accent-text">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl font-extrabold">{x.title}</h3>
                <p className="mt-2 text-muted">{x.text}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Faq items={page.faq} />
      <Contact service={service} onService={setService} />

      <nav aria-label="другие услуги" className={`${wrap} pb-20`}>
        <p className="text-sm font-bold text-muted">другие направления</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {others.map((l) => <li key={l.slug}><Link to={`/${l.slug}/`} className="inline-block py-1 text-lg font-bold text-accent-text">{services.find((s) => s.id === l.service)?.name}</Link></li>)}
        </ul>
      </nav>
    </>
  )
}
