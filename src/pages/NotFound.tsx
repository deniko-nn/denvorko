import { Seo } from '../components/Seo'
import { Button, wrap } from '../components/ui'

export function NotFound() {
  return (
    <section className={`${wrap} flex min-h-dvh flex-col items-start justify-center gap-6 py-32`}>
      <Seo title="страница не найдена — denvorko" description="такой страницы нет." path="/404/" noindex />
      <h1 className="text-5xl font-extrabold md:text-7xl">страницы нет</h1>
      <p className="max-w-md text-lg text-muted">возможно, ссылка устарела или в адресе опечатка.</p>
      <Button to="/">на главную</Button>
    </section>
  )
}
