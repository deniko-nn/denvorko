import { useRef, useState } from 'react'
import { Loader2, Mail, MessageCircle, Send } from 'lucide-react'
import site from '../../site.config.json'
import { services } from '../content/services'
import { CopyEmail } from '../components/CopyEmail'
import { Button, Section } from '../components/ui'
import { Reveal } from '../lib/motion'

import { validate } from '../lib/validate'
import type { Errors } from '../lib/validate'

type Status = 'idle' | 'sending' | 'done' | 'error'

export function Contact({ service, onService }: { service: string; onService: (id: string) => void }) {
  const [v, setV] = useState({ name: '', contact: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const nameRef = useRef<HTMLInputElement>(null)
  const trap = useRef<HTMLInputElement>(null)

  const label = services.find((s) => s.id === service)?.name ?? 'не выбрано'
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }) }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (trap.current?.value) { setStatus('done'); return }
    const found = validate(v)
    setErrors(found)
    if (Object.keys(found).length) { (e.currentTarget.querySelector('[aria-invalid=true]') as HTMLElement | null)?.focus(); return }
    const body = { ...v, service: label, page: location.href }
    if (!site.formEndpoint) { setStatus('error'); return }
    setStatus('sending')
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) })
      if (!r.ok) throw new Error(String(r.status))
      setStatus('done')
      setV({ name: '', contact: '', message: '' })
    } catch { setStatus('error') }
  }

  const direct = [
    site.whatsapp && { label: 'написать в WhatsApp', href: site.whatsapp, icon: MessageCircle },
    site.telegram && { label: 'написать в Telegram', href: site.telegram, icon: Send },
  ].filter(Boolean) as { label: string; href: string; icon: typeof Mail }[]

  return (
    <Section id="contact" title="есть задача? давайте превратим её в результат" text="расскажите о своём проекте. обсудим задачи, подберём оптимальное решение и определим следующие шаги.">
      <div className="contact">
        <Reveal className="contact__direct">
          <Button to="#contact-form" onClick={(e) => { e.preventDefault(); nameRef.current?.focus() }}>обсудить проект</Button>
          {direct.map(({ label: l, href, icon: Icon }) => <Button key={href} to={href} variant="ghost" target="_blank" rel="noopener noreferrer"><Icon size={18} aria-hidden="true" />{l}</Button>)}
          <CopyEmail className="contact__email"><Mail size={20} className="contact__email-icon" aria-hidden="true" /></CopyEmail>
        </Reveal>
        <Reveal>
          <form id="contact-form" onSubmit={submit} noValidate className="form">
            <input ref={trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form__trap" />
            <div className="form__row">
              <label htmlFor="f-name" className="form__label">имя</label>
              <input ref={nameRef} id="f-name" name="name" autoComplete="name" value={v.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} className="form__field" />
              {errors.name && <p id="e-name" className="form__error">{errors.name}</p>}
            </div>
            <div className="form__row">
              <label htmlFor="f-contact" className="form__label">как с вами связаться</label>
              <input id="f-contact" name="contact" autoComplete="email" placeholder="почта, телефон или @ник" value={v.contact} onChange={set('contact')} aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'e-contact' : undefined} className="form__field" />
              {errors.contact && <p id="e-contact" className="form__error">{errors.contact}</p>}
            </div>
            <fieldset className="form__row">
              <legend className="form__legend">направление</legend>
              <div className="form__services">
                {services.map((s) => (
                  <label key={s.id} className={service === s.id ? 'form__chip is-selected' : 'form__chip'}>
                    <input type="radio" name="service" value={s.id} checked={service === s.id} onChange={() => onService(s.id)} className="form__chip-input" />{s.name}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="form__row">
              <label htmlFor="f-msg" className="form__label">кратко о задаче</label>
              <textarea id="f-msg" name="message" rows={4} value={v.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-msg' : undefined} className="form__field form__field--area" />
              {errors.message && <p id="e-msg" className="form__error">{errors.message}</p>}
            </div>
            <button type="submit" disabled={status === 'sending'} className="form__submit">
              {status === 'sending' ? <><Loader2 size={18} className="form__spinner" aria-hidden="true" />отправляю</> : 'отправить заявку'}
            </button>
            <div role="status" aria-live="polite">
              {status === 'done' && <p className="form__success">заявка отправлена. отвечу в ближайшее время.</p>}
              {status === 'error' && <p className="form__failure">не удалось отправить. попробуйте ещё раз или напишите на {site.email}.</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
