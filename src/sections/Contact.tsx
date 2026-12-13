import { useRef, useState } from 'react'
import { Loader2, Mail, MessageCircle, Send } from 'lucide-react'
import site from '../../site.config.json'
import { services } from '../content/services'
import { Button, Section } from '../components/ui'
import { Reveal } from '../lib/motion'

import { validate } from '../lib/validate'
import type { Errors } from '../lib/validate'

type Status = 'idle' | 'sending' | 'done' | 'error' | 'mail'

const field = 'w-full rounded-md border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-muted/70 transition-colors duration-150 focus-visible:border-accent-text focus-visible:outline-none aria-[invalid=true]:border-red-500'

/** Заявка уходит на site.config.json → formEndpoint (JSON POST). Пока адрес не задан, открывается письмо с готовым текстом. */
export function Contact({ service, onService }: { service: string; onService: (id: string) => void }) {
  const [v, setV] = useState({ name: '', contact: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const nameRef = useRef<HTMLInputElement>(null)
  const trap = useRef<HTMLInputElement>(null) // ловушка для ботов: человек это поле не видит и не заполняет

  const label = services.find((s) => s.id === service)?.name ?? 'не выбрано'
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }) }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (trap.current?.value) { setStatus('done'); return } // бот: делаем вид, что приняли, ничего не отправляя
    const found = validate(v)
    setErrors(found)
    if (Object.keys(found).length) { (e.currentTarget.querySelector('[aria-invalid=true]') as HTMLElement | null)?.focus(); return }
    const body = { ...v, service: label, page: location.href }
    if (!site.formEndpoint) {
      location.href = `mailto:${site.email}?subject=${encodeURIComponent('заявка с сайта')}&body=${encodeURIComponent(`имя: ${v.name}\nконтакт: ${v.contact}\nнаправление: ${label}\n\n${v.message}`)}`
      setStatus('mail') // без почтовой программы ничего не откроется, поэтому говорим об этом явно
      return
    }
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
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-3">
          <Button to="#contact-form" onClick={(e) => { e.preventDefault(); nameRef.current?.focus() }}>обсудить проект</Button>
          {direct.map(({ label: l, href, icon: Icon }) => <Button key={href} to={href} variant="ghost" target="_blank" rel="noopener noreferrer"><Icon size={18} aria-hidden="true" />{l}</Button>)}
          <a href={`mailto:${site.email}`} className="mt-4 inline-flex items-center gap-2 py-2 text-lg font-bold"><Mail size={20} className="text-accent-text" aria-hidden="true" />{site.email}</a>
        </Reveal>
        <Reveal>
          <form id="contact-form" onSubmit={submit} noValidate className="grid gap-5 rounded-lg border border-line bg-surface p-6 md:p-8">
            <input ref={trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
            <div className="grid gap-2">
              <label htmlFor="f-name" className="text-sm font-bold">имя</label>
              <input ref={nameRef} id="f-name" name="name" autoComplete="name" value={v.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} className={field} />
              {errors.name && <p id="e-name" className="text-sm text-red-500">{errors.name}</p>}
            </div>
            <div className="grid gap-2">
              <label htmlFor="f-contact" className="text-sm font-bold">как с вами связаться</label>
              <input id="f-contact" name="contact" autoComplete="email" placeholder="почта, телефон или @ник" value={v.contact} onChange={set('contact')} aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'e-contact' : undefined} className={field} />
              {errors.contact && <p id="e-contact" className="text-sm text-red-500">{errors.contact}</p>}
            </div>
            <fieldset className="grid gap-2">
              <legend className="mb-2 text-sm font-bold">направление</legend>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <label key={s.id} className={`cursor-pointer rounded-md border px-4 py-2 text-sm transition-colors duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-text ${service === s.id ? 'border-accent bg-accent font-bold text-accent-ink' : 'border-line hover:bg-surface-2'}`}>
                    <input type="radio" name="service" value={s.id} checked={service === s.id} onChange={() => onService(s.id)} className="sr-only" />{s.name}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-2">
              <label htmlFor="f-msg" className="text-sm font-bold">кратко о задаче</label>
              <textarea id="f-msg" name="message" rows={4} value={v.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-msg' : undefined} className={`${field} resize-y`} />
              {errors.message && <p id="e-msg" className="text-sm text-red-500">{errors.message}</p>}
            </div>
            <button type="submit" disabled={status === 'sending'} className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-6 text-[15px] font-bold text-accent-ink transition duration-150 hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50">
              {status === 'sending' ? <><Loader2 size={18} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />отправляю</> : 'отправить заявку'}
            </button>
            <div role="status" aria-live="polite">
              {status === 'done' && <p className="rounded-md bg-accent/15 p-4 text-accent-text">заявка отправлена. отвечу в ближайшее время.</p>}
              {status === 'mail' && <p className="rounded-md bg-surface-2 p-4">открылось письмо с вашей заявкой. если оно не открылось, напишите на <a className="font-bold text-accent-text" href={`mailto:${site.email}`}>{site.email}</a>.</p>}
              {status === 'error' && <p className="rounded-md bg-red-500/10 p-4 text-red-500">не удалось отправить. попробуйте ещё раз или напишите на {site.email}.</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
