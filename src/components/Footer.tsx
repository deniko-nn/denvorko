import { Link } from 'react-router-dom'
import site from '../../site.config.json'
import { nav } from '../content/text'
import { AsciiNight } from './AsciiNight'
import { CopyEmail } from './CopyEmail'
import { Button, Logo } from './ui'

export function Footer() {
  const links = [
    site.telegram && { label: 'telegram', href: site.telegram },
    site.whatsapp && { label: 'whatsapp', href: site.whatsapp },
  ].filter(Boolean) as { label: string; href: string }[]
  return (
    <footer className="footer">
      <AsciiNight className="footer__scene" />
      <div className="footer__fade" aria-hidden="true" />
      <div className="container footer__inner">
        <h2 className="footer__title">
          давайте сделаем<br /><span className="footer__title-muted">следующий проект.</span>
        </h2>
        <p className="footer__lead">сайты, интеграции, реклама и seo. расскажите задачу, отвечу в течение дня.</p>
        <div className="footer__actions">
          <Button to="/#contact">обсудить проект</Button>
          <CopyEmail className="footer__contact" />
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="footer__contact">{label}</a>
          ))}
          {site.social.map((s: { label: string; url: string }) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="footer__contact">{s.label}</a>
          ))}
        </div>
        <div className="footer__bar">
          <Link to="/" className="footer__brand" aria-label="denvorko, на главную"><Logo className="footer__logo" /> denvorko</Link>
          <nav aria-label="разделы сайта">
            <ul className="footer__menu">
              {nav.map((n) => <li key={n.to}><Link to={n.to} className="footer__menu-link">{n.label}</Link></li>)}
            </ul>
          </nav>
          <div className="footer__legal"><span>© denvorko</span><Link to="/privacy/" className="footer__legal-link">политика конфиденциальности</Link></div>
        </div>
      </div>
    </footer>
  )
}
