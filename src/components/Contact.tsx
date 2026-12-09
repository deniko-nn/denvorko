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
 *  Заявка уходит в Web3Forms (ключ site.formKey, он публичный по задумке сервиса) и приходит на почту.
 *  Без ключа форма открывает черновик в телеграме. */
export function Contact() {
  const [what, setWhat] = useState<string>(services[0].name)
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const choices = [...services.map((x) => x.name), 'другое']
  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const text = `нужно: ${what}\n${f.get('msg') || ''}`.trim()
    if (!site.formKey) { // shortcut: без ключа сервиса форм заявка уходит черновиком в телеграм
      window.open(`${site.telegram}?text=${encodeURIComponent(`привет, меня зовут ${f.get('name')}.\n${text}\nсвязаться: ${f.get('how')}`)}`, '_blank', 'noopener')
      return
    }
    setState('sending')
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: site.formKey, subject: 'заявка с сайта denvorko', from_name: 'denvorko', name: f.get('name'), contact: f.get('how'), message: text, botcheck: f.get('botcheck') || '' }),
      })
      setState((await r.json()).success ? 'ok' : 'error')
    } catch { setState('error') }
  }
  return (
    <article className="sp">
      <Seo title="контакты — denvorko" description="оставьте заявку или напишите в телеграм: обсудим сайт." path="/contact/" />
      <h1 className="sp__title">давайте работать</h1>
      <p className="sp__lead">расскажите, что нужно сделать, и я отвечу в течение дня.</p>
      {state === 'ok' ? (
        <p className="form__done" role="status">заявка отправлена. отвечу вам в течение дня.</p>
      ) : (
        <form className="form" onSubmit={send}>
          <label>имя<input name="name" required autoComplete="name" /></label>
          <label>как с вами связаться<input name="how" required placeholder="телеграм, телефон или почта" /></label>
          <fieldset className="form__what">
            <legend>что нужно</legend>
            {choices.map((c) => (
              <label key={c} className={`chip cursor-target${what === c ? ' chip--on' : ''}`}>
                <input type="radio" name="what" value={c} checked={what === c} onChange={() => setWhat(c)} />{c}
              </label>
            ))}
          </fieldset>
          <label>расскажите о задаче<textarea name="msg" rows={4} /></label>
          <input name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form__bot" />
          <button className="pkg__btn cursor-target" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'отправляю…' : 'отправить заявку'}</button>
          {state === 'error' && <p className="form__err" role="alert">не получилось отправить. напишите в <a href={site.telegram} target="_blank" rel="noopener noreferrer">телеграм</a> или на <a href={`mailto:${site.email}`}>почту</a>.</p>}
        </form>
      )}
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
