import { Link } from 'react-router-dom'
import site from '../../site.config.json'

/** Подвал на всех страницах: призыв написать и контакты. */
export function Footer() {
  return (
    <footer className="foot">
      <Link className="foot__cta cursor-target" to="/contact">давайте работать</Link>
      <nav className="foot__links" aria-label="контакты">
        <a className="cursor-target" href={site.telegram} target="_blank" rel="noopener noreferrer">телеграм</a>
        <a className="cursor-target" href={`mailto:${site.email}`}>почта</a>
        <a className="cursor-target" href={site.github} target="_blank" rel="noopener noreferrer">github</a>
      </nav>
      <p className="foot__copy">© denvorko</p>
    </footer>
  )
}
