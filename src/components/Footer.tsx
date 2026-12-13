import { Link } from 'react-router-dom'
import site from '../../site.config.json'
import { nav } from '../content/text'
import { AsciiNight } from './AsciiNight'
import { Button, Logo, wrap } from './ui'

/** Подвал: ascii-сцена с призывом написать, контакты и соцсети (из site.config.json), навигация, политика конфиденциальности. */
export function Footer() {
  const links = [
    { label: site.email, href: `mailto:${site.email}` },
    site.telegram && { label: 'telegram', href: site.telegram },
    site.whatsapp && { label: 'whatsapp', href: site.whatsapp },
  ].filter(Boolean) as { label: string; href: string }[]
  return (
    // футер всегда тёмный, как ночная сцена, независимо от темы сайта
    <footer className="relative isolate overflow-hidden bg-[#05080f] text-[#f3f5f9]">
      <AsciiNight className="absolute inset-0 -z-10" />
      <div className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-[#05080f] to-transparent" aria-hidden="true" />
      <div className={`${wrap} flex min-h-[min(100svh,880px)] flex-col pt-20 md:pt-28`}>
        <h2 className="text-[clamp(2.5rem,8vw,6.5rem)] font-extrabold leading-[0.95] tracking-tight">
          давайте сделаем<br /><span className="text-[#9aa3b5]">следующий проект.</span>
        </h2>
        <p className="mt-6 max-w-md text-lg text-[#9aa3b5]">сайты, интеграции, реклама и seo. расскажите задачу, отвечу в течение дня.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Button to="/#contact">обсудить проект</Button>
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="text-xl font-semibold text-[#f3f5f9] transition-colors duration-150 hover:text-[#c5f36b]">{label}</a>
          ))}
          {site.social.map((s: { label: string; url: string }) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-xl font-semibold text-[#f3f5f9] transition-colors duration-150 hover:text-[#c5f36b]">{s.label}</a>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-sm text-[#9aa3b5]">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-[#f3f5f9]" aria-label="denvorko, на главную"><Logo className="size-6" /> denvorko</Link>
          <nav aria-label="разделы сайта">
            <ul className="flex flex-wrap gap-x-5">
              {nav.map((n) => <li key={n.to}><Link to={n.to} className="inline-block py-1 transition-colors duration-150 hover:text-[#f3f5f9]">{n.label}</Link></li>)}
            </ul>
          </nav>
          <div className="flex gap-5"><span>© denvorko</span><Link to="/privacy/" className="transition-colors duration-150 hover:text-[#f3f5f9]">политика конфиденциальности</Link></div>
        </div>
      </div>
    </footer>
  )
}
