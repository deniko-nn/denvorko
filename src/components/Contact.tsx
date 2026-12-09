import { Seo } from './Seo'
import site from '../../site.config.json'

const rows = [
  ['телеграм', site.telegramHandle, site.telegram],
  ['почта', site.email, `mailto:${site.email}`],
  ['github', 'deniko-nn', site.github],
]

/** Страница «контакты»: ссылки берутся из site.config.json. */
export function Contact() {
  return (
    <article className="sp">
      <Seo title="контакты — denvorko" description="напишите в телеграм или на почту: обсудим сайт." path="/contact/" />
      <h1 className="sp__title">давайте работать</h1>
      <p className="sp__lead">расскажите, что нужно сделать, и мы обсудим сайт.</p>
      <ul className="svc__list" style={{ marginTop: 'clamp(16px, 3vw, 40px)' }}>
        {rows.map(([name, text, href]) => (
          <li key={name} className="svc__row cursor-target">
            <a className="svc__name" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{name}</a>
            <span className="svc__text">{text}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
