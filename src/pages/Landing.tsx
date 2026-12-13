import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { m } from 'framer-motion'
import { Check } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Button, Section } from '../components/ui'
import { Item, Reveal, Stagger } from '../lib/motion'
import { enter } from '../lib/motion'
import { landings } from '../content/landings'
import type { Landing as Page } from '../content/landings'
import { services } from '../content/services'
import { Faq } from '../sections/Faq'
import { Contact } from '../sections/Contact'

export function Landing({ page }: { page: Page }) {
  const [service, setService] = useState(page.service)
  const others = landings.filter((l) => l.slug !== page.slug)
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <>
      <Seo title={page.title} description={page.description} path={`/${page.slug}/`} />
      <Head><script type="application/ld+json">{JSON.stringify(ld)}</script></Head>
      <section className="container landing-hero">
        <m.p {...enter(0)} className="landing-hero__eyebrow">{services.find((s) => s.id === page.service)?.name}</m.p>
        <m.h1 {...enter(0.05)} className="landing-hero__title">{page.h1}</m.h1>
        <m.p {...enter(0.12)} className="landing-hero__lead">{page.lead}</m.p>
        <m.div {...enter(0.2)} className="landing-hero__action"><Button to="#contact">обсудить проект</Button></m.div>
      </section>

      <Section id="include" title="что входит" tinted>
        <Stagger className="landing__cards">
          {page.include.map((x) => (
            <Item key={x.title}>
              <article className="landing__card">
                <h3 className="landing__card-title">{x.title}</h3>
                <p className="landing__card-text">{x.text}</p>
              </article>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Section id="for-whom" title="кому подойдёт">
        <Reveal><ul className="landing__audience">
          {page.forWhom.map((t) => <li key={t} className="landing__audience-item"><Check size={22} className="landing__audience-icon" aria-hidden="true" />{t}</li>)}
        </ul></Reveal>
      </Section>

      <Section id="steps" title="как это проходит" tinted>
        <Stagger className="landing__steps">
          {page.steps.map((x, i) => (
            <Item key={x.title}>
              <div className="landing__card">
                <span className="landing__step-number">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="landing__step-title">{x.title}</h3>
                <p className="landing__card-text">{x.text}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Faq items={page.faq} />
      <Contact service={service} onService={setService} />

      <nav aria-label="другие услуги" className="container landing__more">
        <p className="landing__more-title">другие направления</p>
        <ul className="landing__more-list">
          {others.map((l) => <li key={l.slug}><Link to={`/${l.slug}/`} className="landing__more-link">{services.find((s) => s.id === l.service)?.name}</Link></li>)}
        </ul>
      </nav>
    </>
  )
}
