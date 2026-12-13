import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui'
import { Reveal, enter } from '../lib/motion'
import { projects } from '../content/projects'
import type { Project } from '../content/projects'

export function ProjectPage({ project: p }: { project: Project }) {
  const story = p.story!
  const list = projects.filter((x) => x.story)
  const next = list[(list.findIndex((x) => x.slug === p.slug) + 1) % list.length]
  return (
    <>
      <Seo title={`${p.name}: ${p.category}. как я делал проект — denvorko`} description={story.lead.slice(0, 180)} path={`/projects/${p.slug}/`} />
      <article className="container project">
        <m.div {...enter(0)}><Link to="/#projects" className="project__back"><ArrowLeft size={16} aria-hidden="true" />все проекты</Link></m.div>
        <m.p {...enter(0.05)} className="project__meta">{p.category}, {p.works.join(', ')}</m.p>
        <m.h1 {...enter(0.1)} className="project__title">{p.name}</m.h1>
        <m.p {...enter(0.18)} className="project__lead">{story.lead}</m.p>

        <Reveal className="project__shot">
          <img src={`${import.meta.env.BASE_URL}assets/projects/${p.slug}.jpg`} alt={`главная страница сайта ${p.name}`} width={1280} height={800} decoding="async" className="project__shot-img" />
        </Reveal>

        <div className="project__chapters">
          {story.chapters.map((c) => (
            <Reveal key={c.title}>
              <section className="project__chapter">
                <h2 className="project__chapter-title">{c.title}</h2>
                <div className="project__chapter-text">{c.text.split('\n\n').map((t) => <p key={t}>{t}</p>)}</div>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal className="project__actions">
          <Button to={p.url} target="_blank" rel="noopener noreferrer" variant="ghost">открыть сайт<ArrowUpRight size={18} aria-hidden="true" /></Button>
          <Button to="/#contact">обсудить ваш проект</Button>
        </Reveal>
        {next.slug !== p.slug && <Reveal className="project__next"><Link to={`/projects/${next.slug}/`} className="project__next-link">дальше: {next.name}<ArrowUpRight size={20} aria-hidden="true" className="project__next-arrow" /></Link></Reveal>}
      </article>
    </>
  )
}
