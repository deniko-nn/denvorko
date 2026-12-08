import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DitherVeil from './DitherVeil'

/** Хиро. Тексты временные, ждут согласования. Фото-эффект только на компьютере (ширина от 900 px и мышь): на телефоне не монтируется, WebGL не создаётся. */
export function Hero() {
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const m = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)')
    const update = () => setDesktop(m.matches)
    update()
    m.addEventListener('change', update)
    return () => m.removeEventListener('change', update)
  }, [])
  return (
    <section className="hero">
      <div className="hero__me" aria-hidden="true">
        {desktop && <DitherVeil
          src={`${import.meta.env.BASE_URL}assets/img/photo.webp`}
          fit="contain"
          pattern="bayer"
          pixelSize={2}
          inkColor="#161616"
          paperColor="#f2f1ed"
          revealRadius={150}
          softness={0.6}
          linger={2}
          rimColor="#710014"
          wander
        />}
      </div>
      <div className="hero__text">
        <h1>Denvorko</h1>
        <p>Сайты и веб-приложения под ключ</p>
        <div className="hero__btns">
          <Link className="hero__btn hero__btn--main cursor-target" to="/contact">Обсудить проект</Link>
          <Link className="hero__btn cursor-target" to="/work">Проекты</Link>
        </div>
      </div>
    </section>
  )
}
