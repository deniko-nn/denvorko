import { useState } from 'react'
import { Seo } from './Seo'
import { services } from '../data/services'
import site from '../../site.config.json'

const rows = [
  ['телеграм', site.telegramHandle, site.telegram],
  ['почта', site.email, `mailto:${site.email}`],
  ['github', 'deniko-nn', site.github],
]

/** Страница «контакты»: форма заявки и ссылки из site.config.json.
 *  shortcut: у сайта нет сервера, поэтому заявка уходит черновиком в телеграм или на почту; когда понадобится приём без мессенджера, подключить сервис форм. */
export function Contact() {
  const [via, setVia] = useState<'tg' | 'mail'>('tg')
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const text = `привет, меня зовут ${f.get('name')}.\nнужно: ${f.get('what')}.\n${f.get('msg') || ''}\nсвязаться: ${f.get('how')}`.trim()
    if (via === 'tg') window.open(`${site.telegram}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('заявка с сайта')}&body=${encodeURIComponent(text)}`
  }
  return (
    <article className="sp">
      <Seo title="контакты — denvorko" description="напишите в телеграм или на почту: обсудим сайт." path="/contact/" />
      <h1 className="sp__title">давайте работать</h1>
      <p className="sp__lead">расскажите, что нужно сделать, и мы обсудим сайт.</p>
      <form className="form" onSubmit={send}>
        <label>имя<input name="name" required autoComplete="name" /></label>
        <label>как с вами связаться<input name="how" required placeholder="телеграм, телефон или почта" /></label>
        <label>что нужно
          <select name="what">
            {services.map((x) => <option key={x.slug}>{x.name}</option>)}
            <option>другое</option>
          </select>
        </label>
        <label>расскажите о задаче<textarea name="msg" rows={4} /></label>
        <div className="form__btns">
          <button className="pkg__btn cursor-target" type="submit" onClick={() => setVia('tg')}>отправить в телеграм</button>
          <button className="form__alt cursor-target" type="submit" onClick={() => setVia('mail')}>или по почте</button>
        </div>
      </form>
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
