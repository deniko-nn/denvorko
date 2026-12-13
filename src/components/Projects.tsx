import { projects } from '../data/projects'
import FlexCarousel from './FlexCarousel'

const items = projects.map((p) => ({ src: `${import.meta.env.BASE_URL}assets/projects/${p.slug}.jpg`, alt: `сайт ${p.name}`, title: p.name, subtitle: p.kind }))

/** Блок «проекты» на главной: карусель; клик по выбранной карточке открывает сайт, ссылки под ней дублируют это для клавиатуры и поисковиков. */
export function Projects() {
  return (
    <section id="projects" className="prj">
      <h2 className="svc__title">проекты</h2>
      <div className="prj__stage">
        <FlexCarousel items={items} preset="liquid" intro="rise" cardHeight={0.5} gap={12} squeeze={0.2} focusOnClick={false} captureWheel={false} captions
          onSelect={(i: number) => window.open(projects[i].url, '_blank', 'noopener')} />
      </div>
      <ul className="prj__links">
        {projects.map((p) => (
          <li key={p.slug}><a className="cursor-target" href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a><span>{p.text}</span></li>
        ))}
      </ul>
    </section>
  )
}
