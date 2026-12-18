import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui'
import { Reveal, enter } from '../lib/motion'
import { projects } from '../content/projects'
import type { Project, Shot } from '../content/projects'

function Figure({ shot, tag }: { shot: Shot; tag?: 'before' | 'after' }) {
  return (
    <figure className="project__figure">
      <img src={`${import.meta.env.BASE_URL}assets/projects/${shot.src}`} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" className="project__figure-img" />
      <figcaption className="project__figcaption">
        {tag && <span className={tag === 'after' ? 'project__tag project__tag--after' : 'project__tag'}>{tag === 'after' ? 'стало' : 'было'}</span>}
        {shot.caption}
      </figcaption>
    </figure>
  )
}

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

        {story.facts && (
          <Reveal className="project__block">
            <h2 className="project__subtitle">в цифрах</h2>
            <table className="project__facts">
              <thead><tr><th scope="col">главная страница</th><th scope="col">Tilda</th><th scope="col">код</th></tr></thead>
              <tbody>
                {story.facts.map((f) => <tr key={f.name}><th scope="row">{f.name}</th><td>{f.before}</td><td className="project__facts-after">{f.after}</td></tr>)}
              </tbody>
            </table>
            <p className="project__note">замеры 14 декабря 2026 в Chromium без кэша: старый сайт на Tilda перед переездом и новый. вес считается без сжатия, время зависит от канала, это ориентир.</p>
          </Reveal>
        )}

        {story.compare && (
          <div className="project__block">
            <Reveal><h2 className="project__subtitle">было и стало</h2></Reveal>
            {story.compare.map((pair) => (
              <Reveal key={pair.after.src} className={pair.phone ? 'project__pair project__pair--phone' : 'project__pair'}>
                <Figure shot={pair.before} tag="before" />
                <Figure shot={pair.after} tag="after" />
              </Reveal>
            ))}
          </div>
        )}

        {story.audit && (
          <Reveal className="project__block">
            <h2 className="project__subtitle">как проверен новый сайт</h2>
            <dl className="project__audit">
              {story.audit.map((x) => <div key={x.name} className="project__audit-row"><dt>{x.name}</dt><dd>{x.value}</dd></div>)}
            </dl>
            <p className="project__note">проверка рабочего сайта avtobit24.kz в декабре 2026: замеры Chromium, разбор заголовков ответа и разметки всех десяти страниц.</p>
          </Reveal>
        )}

        {story.shots && (
          <div className="project__block">
            <Reveal><h2 className="project__subtitle">что внутри нового сайта</h2></Reveal>
            <Reveal className="project__shots">{story.shots.map((x) => <Figure key={x.src} shot={x} />)}</Reveal>
          </div>
        )}

        <Reveal className="project__actions">
          <Button to={p.url} target="_blank" rel="noopener noreferrer" variant="ghost">открыть сайт<ArrowUpRight size={18} aria-hidden="true" /></Button>
          <Button to="/#contact">обсудить ваш проект</Button>
        </Reveal>
        {next.slug !== p.slug && <Reveal className="project__next"><Link to={`/projects/${next.slug}/`} className="project__next-link">дальше: {next.name}<ArrowUpRight size={20} aria-hidden="true" className="project__next-arrow" /></Link></Reveal>}
      </article>
    </>
  )
}
