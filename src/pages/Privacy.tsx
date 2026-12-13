import site from '../../site.config.json'
import { Seo } from '../components/Seo'
import { m } from 'framer-motion'
import { wrap } from '../components/ui'
import { enter } from '../lib/motion'

/** Краткая политика конфиденциальности. Перед публикацией проверьте формулировки на соответствие вашему законодательству. */
export function Privacy() {
  return (
    <section className={`${wrap} max-w-3xl py-32`}>
      <Seo title="политика конфиденциальности — denvorko" description="какие данные собирает сайт и как они используются." path="/privacy/" />
      <m.h1 {...enter(0)} className="text-[clamp(1.5rem,7vw,2.25rem)] font-extrabold md:text-6xl">политика конфиденциальности</m.h1>
      <m.div {...enter(0.08)} className="mt-10 grid gap-6 text-muted">
        <p>сайт собирает только данные, которые вы указываете в форме заявки: имя, контакт для связи, выбранное направление и описание задачи.</p>
        <p>эти данные используются, чтобы связаться с вами и обсудить проект. они не продаются и не передаются третьим лицам, кроме сервиса, который принимает заявки с формы.</p>
        <p>сайт не использует рекламные трекеры. браузер хранит только выбранную тему оформления.</p>
        <p>чтобы удалить свои данные или задать вопрос о них, напишите на <a className="font-bold text-accent-text" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </m.div>
    </section>
  )
}
