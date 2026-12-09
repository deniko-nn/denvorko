import { Link } from 'react-router-dom'
import { Seo } from './Seo'

const rows = [
  ['под ключ', 'дизайн, вёрстка, запуск и приём заявок: всё в одних руках.', '/#services'],
  ['после запуска', 'ускорение, seo и доработки по договорённости.', '/services/rescue'],
]

/** Страница «обо мне»: коротко и только то, что уже известно. */
export function About() {
  return (
    <article className="sp">
      <Seo title="обо мне — denvorko" description="дэн: делаю сайты под ключ и занимаюсь их продвижением." path="/about/" />
      <h1 className="sp__title">привет, меня зовут Дэн</h1>
      <p className="sp__lead">делаю сайты: от лендинга до интернет-магазина и веб-приложения. и занимаюсь их продвижением.</p>
      <ul className="svc__list" style={{ marginTop: 'clamp(16px, 3vw, 40px)' }}>
        {rows.map(([name, text, to]) => (
          <li key={name} className="svc__row cursor-target"><Link className="svc__name" to={to}>{name}</Link><span className="svc__text">{text}</span></li>
        ))}
      </ul>
    </article>
  )
}
