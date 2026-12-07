import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { SiteCardNav } from './SiteCardNav'

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const tg = 'M21 4L3 11l6 2.2L11 20l3-4.5L19 19z M9 13.2L21 4'
const gh = 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22'
const mail = 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm0 1l8 7 8-7'

/** Первый экран: тёмная карточка, слева текст и кнопки, справа графика, снизу полоса с преимуществами и ссылками. */
export function Hero() {
  return (
    <section className="hero" aria-label="Главное о denvorko">
      <div className="hero__art" aria-hidden="true"><i className="ring r1" /><i className="ring r2" /><i className="glow" /><i className="band" /></div>

      <div className="hero__top"><SiteCardNav /></div>

      <div className="hero__main">
        <h1 className="hero__title">denvorko<span className="sr"> — веб-разработчик</span></h1>
        <p className="hero__lead">Делаю сайты, которые превращают посетителей в клиентов. Проектирую, рисую и программирую под ключ: быстро, удобно на любом экране и с понятным путём к заявке.</p>
        <div className="hero__actions">
          <Link className="pill pill--solid" to="/contact">Обсудить проект<i className="dots" aria-hidden="true" /></Link>
          <span className="hero__sep" aria-hidden="true" />
          <a className="hero__tg" href={site.telegram} rel="noopener noreferrer"><span className="circle"><Icon d={tg} /></span><span>Написать<br />в Telegram</span></a>
        </div>
      </div>

      <div className="hero__strip">
        <Link className="hero__work" to="/work"><span className="circle"><Icon d="M8 5l11 7-11 7z" /></span><span>Мои проекты</span></Link>
        <p className="hero__fact"><b>1</b><span>Отвечаю за один рабочий день. Один контакт на весь проект, без цепочки менеджеров.</span></p>
        <p className="hero__fact"><b>2</b><span>Дизайн и код у одного человека: макет и вёрстка совпадают, правки идут быстрее.</span></p>
        <Link className="circle circle--sm" to="/services" aria-label="Услуги"><Icon d="M5 12h14M13 6l6 6-6 6" /></Link>
        <span className="hero__sep" aria-hidden="true" />
        <div className="hero__social">
          <a href={site.telegram} rel="noopener noreferrer" aria-label="Telegram"><Icon d={tg} /></a>
          <a href={site.github} rel="noopener noreferrer" aria-label="GitHub"><Icon d={gh} /></a>
          <a href={`mailto:${site.email}`} aria-label="Почта"><Icon d={mail} /></a>
        </div>
      </div>
    </section>
  )
}
