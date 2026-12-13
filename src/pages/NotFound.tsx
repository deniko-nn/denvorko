import { Seo } from '../components/Seo'
import { m } from 'framer-motion'
import { Button, wrap } from '../components/ui'
import { enter } from '../lib/motion'

export function NotFound() {
  return (
    <section className={`${wrap} flex min-h-dvh flex-col items-start justify-center gap-6 py-32`}>
      <Seo title="страница не найдена — denvorko" description="такой страницы нет." path="/404/" noindex />
      <m.h1 {...enter(0)} className="text-5xl font-extrabold md:text-7xl">страницы нет</m.h1>
      <m.p {...enter(0.08)} className="max-w-md text-lg text-muted">возможно, ссылка устарела или в адресе опечатка.</m.p>
      <Button to="/">на главную</Button>
    </section>
  )
}
