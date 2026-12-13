import site from '../../site.config.json'
import { Seo } from '../components/Seo'
import { m } from 'framer-motion'
import { enter } from '../lib/motion'

export function Privacy() {
  return (
    <section className="container privacy">
      <Seo title="политика конфиденциальности — denvorko" description="какие данные собирает сайт и как они используются." path="/privacy/" />
      <m.h1 {...enter(0)} className="privacy__title">политика конфиденциальности</m.h1>
      <m.div {...enter(0.08)} className="privacy__body">
        <p>сайт собирает только данные, которые вы указываете в форме заявки: имя, контакт для связи, выбранное направление и описание задачи.</p>
        <p>эти данные используются, чтобы связаться с вами и обсудить проект. они не продаются и не передаются третьим лицам, кроме сервиса, который принимает заявки с формы.</p>
        <p>сайт не использует рекламные трекеры. браузер хранит только выбранную тему оформления.</p>
        <p>чтобы удалить свои данные или задать вопрос о них, напишите на <a className="privacy__link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </m.div>
    </section>
  )
}
