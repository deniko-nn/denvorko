import { Link } from 'react-router-dom'
import { Coins } from './Coins'

/** Хиро: слева заголовок, подпись и кнопка, справа стеклянные монеты. Тексты временные, ждут согласования. */
export function Hero() {
  return (
    <section className="hero">
      <div className="hero__text">
        <h1>Denvorko</h1>
        <p>Сайты и веб-приложения под ключ</p>
        <Link className="hero__btn" to="/contact">Обсудить проект</Link>
      </div>
      <div className="hero__art"><Coins /></div>
    </section>
  )
}
