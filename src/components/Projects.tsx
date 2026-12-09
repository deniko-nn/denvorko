import { projects } from '../data/projects'

/** Блок «проекты» на главной: карточки ведут на живые сайты. */
export function Projects() {
  return (
    <section id="projects" className="prj">
      <h2 className="svc__title">проекты</h2>
      <ul className="prj__list">
        {projects.map((p) => (
          <li key={p.slug}>
            <a className="prj__card cursor-target" href={p.url} target="_blank" rel="noopener noreferrer">
              <img src={`${import.meta.env.BASE_URL}assets/projects/${p.slug}.jpg`} alt={`сайт ${p.name}`} width={1280} height={800} loading="lazy" />
              <span className="prj__name">{p.name}</span>
              <span className="prj__kind">{p.kind}</span>
              <span className="prj__text">{p.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
