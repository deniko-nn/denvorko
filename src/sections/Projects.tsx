import { projects } from '../content/projects'
import { ChromaGrid } from '../components/ChromaGrid'
import { Section } from '../components/ui'
import { Reveal } from '../lib/motion'

const shot = (slug: string) => `${import.meta.env.BASE_URL}assets/projects/${slug}.jpg`

// Карточка: скриншот, название, направление и выполненные работы. Описание и стек остаются в src/content/projects.ts.
const items = projects.map((p) => ({
  image: shot(p.slug),
  alt: `главная страница сайта ${p.name}`,
  title: p.name,
  subtitle: `${p.category}, ${p.works.join(', ')}`,
  url: p.url,
  to: p.story ? `/projects/${p.slug}/` : undefined, // есть история: ведём на страницу проекта, иначе на сайт клиента
}))

export function Projects() {
  return (
    <Section id="projects" title="избранные проекты" text="реальные сайты, над которыми я работал.">
      <Reveal>
        <ChromaGrid items={items} columns={3} minCardWidth={260} radius={260} />
      </Reveal>
    </Section>
  )
}
