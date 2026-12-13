import { ArrowUpRight } from 'lucide-react'
import { projects } from '../content/projects'
import type { Project } from '../content/projects'
import { Section } from '../components/ui'
import { Item, Stagger } from '../lib/motion'

const shot = (slug: string) => `${import.meta.env.BASE_URL}assets/projects/${slug}.jpg`

/** Карточка проекта: мокап браузера, описание, выполненные работы, ссылка на живой сайт. Первая карточка во всю ширину. */
function Card({ p, wide }: { p: Project; wide: boolean }) {
  return (
    <article className={`group relative grid h-full overflow-hidden rounded-lg border border-line bg-surface transition duration-200 hover:-translate-y-1 hover:border-accent-text/60 motion-reduce:transform-none ${wide ? 'lg:grid-cols-[1.35fr_1fr]' : ''}`}>
      <div className="p-3 md:p-4">
        <div className="overflow-hidden rounded-md border border-line bg-bg">
          <div className="flex h-7 items-center gap-1.5 border-b border-line px-3" aria-hidden="true">
            <span className="size-2 rounded-full bg-line" /><span className="size-2 rounded-full bg-line" /><span className="size-2 rounded-full bg-line" />
          </div>
          <div className="overflow-hidden">
            <img src={shot(p.slug)} alt={`главная страница сайта ${p.name}`} width={1280} height={800} loading="lazy" decoding="async"
              className="aspect-[8/5] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none" />
          </div>
        </div>
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <p className="text-sm text-muted">{p.category}</p>
        <h3 className="mt-1 text-2xl font-extrabold md:text-3xl">{p.name}</h3>
        <p className="mt-4 text-muted">{p.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="выполненные работы">
          {p.works.map((w) => <li key={w} className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-ink">{w}</li>)}
          {p.stack?.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">{t}</li>)}
        </ul>
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-fit items-center gap-1.5 pt-2 font-bold text-accent-text after:absolute after:inset-0">
          открыть сайт <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="sr-only">{p.name}, откроется в новой вкладке</span>
        </a>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="избранные проекты" text="реальные сайты, над которыми я работал. новые проекты добавляются в один файл.">
      <Stagger className="grid gap-4 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Item key={p.slug} className={i === 0 ? 'lg:col-span-2' : ''}><Card p={p} wide={i === 0} /></Item>
        ))}
      </Stagger>
    </Section>
  )
}
