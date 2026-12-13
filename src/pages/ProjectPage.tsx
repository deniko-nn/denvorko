import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Button, wrap } from '../components/ui'
import { Reveal, enter } from '../lib/motion'
import { projects } from '../content/projects'
import type { Project } from '../content/projects'

/** Страница проекта: вступление, скриншот и история по главам. Без story страницы нет (см. main.tsx), поэтому здесь story всегда есть. */
export function ProjectPage({ project: p }: { project: Project }) {
  const story = p.story!
  const list = projects.filter((x) => x.story)
  const next = list[(list.findIndex((x) => x.slug === p.slug) + 1) % list.length] // по кругу: после последнего снова первый
  return (
    <>
      <Seo title={`${p.name}: ${p.category}. как я делал проект — denvorko`} description={story.lead.slice(0, 180)} path={`/projects/${p.slug}/`} />
      <article className={`${wrap} pb-20 pt-28 md:pt-36`}>
        <m.div {...enter(0)}><Link to="/#projects" className="inline-flex items-center gap-2 py-2 text-sm font-bold text-muted transition-colors duration-150 hover:text-fg"><ArrowLeft size={16} aria-hidden="true" />все проекты</Link></m.div>
        <m.p {...enter(0.05)} className="mt-6 text-sm font-bold text-accent-text">{p.category}, {p.works.join(', ')}</m.p>
        <m.h1 {...enter(0.1)} className="mt-3 text-[clamp(2.25rem,7vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight">{p.name}</m.h1>
        <m.p {...enter(0.18)} className="mt-6 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl">{story.lead}</m.p>

        <Reveal className="mt-12 overflow-hidden rounded-lg border border-line bg-surface">
          <img src={`${import.meta.env.BASE_URL}assets/projects/${p.slug}.jpg`} alt={`главная страница сайта ${p.name}`} width={1280} height={800} decoding="async" className="block w-full" />
        </Reveal>

        <div className="mt-16 divide-y divide-line border-y border-line md:mt-24">
          {story.chapters.map((c) => (
            <Reveal key={c.title}>
              <section className="grid gap-4 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
                <h2 className="text-2xl font-extrabold md:text-3xl">{c.title}</h2>
                <div className="grid max-w-3xl gap-4 text-lg leading-relaxed text-fg/90 md:text-xl">{c.text.split('\n\n').map((t) => <p key={t}>{t}</p>)}</div>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-4">
          <Button to={p.url} target="_blank" rel="noopener noreferrer" variant="ghost">открыть сайт<ArrowUpRight size={18} aria-hidden="true" /></Button>
          <Button to="/#contact">обсудить ваш проект</Button>
        </Reveal>
        {next.slug !== p.slug && <Reveal className="mt-12 border-t border-line pt-8"><Link to={`/projects/${next.slug}/`} className="group inline-flex items-center gap-2 text-xl font-extrabold">дальше: {next.name}<ArrowUpRight size={20} aria-hidden="true" className="text-accent-text transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link></Reveal>}
      </article>
    </>
  )
}
