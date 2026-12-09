import { Link } from 'react-router-dom'
import site from '../../site.config.json'

/** Подвал на всех страницах: призыв написать и контакты. */
export function Footer() {
  return (
    <footer className="foot">
      <Link className="foot__brand cursor-target" to="/" aria-label="denvorko, на главную">
        <svg viewBox="8 8 48 48" width="40" height="40" aria-hidden="true"><path d="M38 14v28a10 10 0 1 1-4-8" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><rect x="38" y="48" width="14" height="5" rx="2" fill="#710014" /></svg>
        denvorko
      </Link>
      <Link className="foot__cta cursor-target" to="/contact">давайте работать</Link>
      <nav className="foot__links" aria-label="контакты">
        <a className="cursor-target" href={`mailto:${site.email}`}>почта</a>
      </nav>
      <p className="foot__copy">© denvorko</p>
    </footer>
  )
}
