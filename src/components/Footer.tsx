import { Link } from 'react-router-dom'
import { Mail, MessageCircle, Send } from 'lucide-react'
import site from '../../site.config.json'
import { nav } from '../content/text'
import { Logo, wrap } from './ui'

/** Подвал: описание, навигация, контакты, соцсети (из site.config.json), политика конфиденциальности. */
export function Footer() {
  const links = [
    { label: site.email, href: `mailto:${site.email}`, icon: Mail },
    site.telegram && { label: 'Telegram', href: site.telegram, icon: Send },
    site.whatsapp && { label: 'WhatsApp', href: site.whatsapp, icon: MessageCircle },
  ].filter(Boolean) as { label: string; href: string; icon: typeof Mail }[]
  return (
    <footer className="border-t border-line py-14">
      <div className={`${wrap} grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div className="max-w-sm">
          <Link to="/" className="flex items-center gap-2 text-lg font-extrabold" aria-label="denvorko, на главную"><Logo /> denvorko</Link>
          <p className="mt-4 text-muted">digital-специалист: сайты, интеграции, реклама и seo для бизнеса.</p>
        </div>
        <nav aria-label="разделы сайта">
          <ul className="grid gap-1">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="inline-block py-1 text-muted transition-colors duration-150 hover:text-fg">{n.label}</Link></li>)}
          </ul>
        </nav>
        <ul className="grid content-start gap-1">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={href}><a href={href} className="inline-flex items-center gap-2 py-1 text-muted transition-colors duration-150 hover:text-fg"><Icon size={16} aria-hidden="true" />{label}</a></li>
          ))}
          {site.social.map((s: { label: string; url: string }) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-muted transition-colors duration-150 hover:text-fg">{s.label}</a></li>
          ))}
        </ul>
      </div>
      <div className={`${wrap} mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted`}>
        <p>© denvorko</p>
        <Link to="/privacy/" className="transition-colors duration-150 hover:text-fg">политика конфиденциальности</Link>
      </div>
    </footer>
  )
}
