import { Link } from 'react-router-dom'
import site from '../../site.config.json'

/** Подвал на всех страницах: призыв написать и контакты. */
export function Footer() {
  return (
    <footer className="foot">
      <Link className="foot__brand cursor-target" to="/" aria-label="denvorko, на главную">
        <img src={`${import.meta.env.BASE_URL}assets/img/favicon.svg`} width={44} height={44} alt="" />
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
