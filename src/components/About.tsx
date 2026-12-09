import { Link } from 'react-router-dom'
import { Seo } from './Seo'

const rows = [
  ['под ключ', 'дизайн, вёрстка, запуск и приём заявок: всё в одних руках.'],
  ['после запуска', 'ускорение, seo и доработки по договорённости.'],
]

/** Страница «обо мне»: коротко и только то, что уже известно. */
export function About() {
  return (
    <article className="sp">
      <Seo title="обо мне — denvorko" description="дэн: делаю сайты под ключ и занимаюсь их продвижением." path="/about/" />
      <h1 className="sp__title">привет, меня зовут Дэн</h1>
      <p className="sp__lead">делаю сайты: от лендинга до интернет-магазина и веб-приложения. и занимаюсь их продвижением.</p>
      <ul className="svc__list" style={{ marginTop: 'clamp(16px, 3vw, 40px)' }}>
        {rows.map(([name, text]) => (
          <li key={name} className="svc__row"><span className="svc__name">{name}</span><span className="svc__text">{text}</span></li>
        ))}
      </ul>
      <Link className="sp__back cursor-target" to="/#services">посмотреть услуги</Link>
    </article>
  )
}
