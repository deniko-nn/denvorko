import { m } from 'framer-motion'
import site from '../../site.config.json'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui'
import { enter } from '../lib/motion'

// если вы дочитали до сюда, значит, вы тоже зашли не на ту страницу. добро пожаловать в клуб.
export function NotFound() {
  return (
    <section className="container not-found">
      <Seo title="страница не найдена — denvorko" description="такой страницы нет." path="/404/" noindex />
      <m.p {...enter(0)} className="not-found__eyebrow">ошибка 404</m.p>
      <m.div {...enter(0.05)} className="not-found__code" aria-hidden="true">
        <span>4</span>
        <span className="not-found__zero">0</span>
        <span>4</span>
      </m.div>
      <m.h1 {...enter(0.1)} className="not-found__title">эта страница ушла в отпуск</m.h1>
      <m.p {...enter(0.15)} className="not-found__text">адрес не оставила и вернётся неизвестно когда. зато вы здесь, а значит, можно вернуться на главную или рассказать мне о своей задаче.</m.p>
      <m.div {...enter(0.2)} className="not-found__actions">
        <Button to="/">на главную</Button>
        <Button to="/#contact" variant="ghost">обсудить проект</Button>
      </m.div>
      <p className="not-found__hint">наткнулись на битую ссылку на моём сайте? напишите на <a href={`mailto:${site.email}`}>{site.email}</a>, починю быстрее, чем остынет кофе.</p>
    </section>
  )
}
