import { Link } from 'react-router-dom'
import site from '../../site.config.json'

/** Подвал на всех страницах: кнопка заявки и огромная почта во всю ширину. */
export function Footer() {
  return (
    <footer className="foot">
      <div className="foot__row">
        <Link className="foot__brand cursor-target" to="/" aria-label="denvorko, на главную">
          <img src={`${import.meta.env.BASE_URL}assets/img/favicon.svg`} width={44} height={44} alt="" />
          denvorko
        </Link>
        <Link className="btn cursor-target" to="/contact">оставить заявку</Link>
      </div>
      <a className="foot__mail cursor-target" href={`mailto:${site.email}`}>{site.email}</a>
      <p className="foot__copy">© denvorko</p>
    </footer>
  )
}
