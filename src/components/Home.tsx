import { Link } from 'react-router-dom'
import { Services } from './Services'
import { Projects } from './Projects'
import { Seo } from './Seo'
import { W, wave } from './WaveBackground'

/** Хиро: огромное имя, внизу оранжево-фиолетовая волна. Градиент и волна рисуются один раз, дальше едет только transform. */
export function Home() {
  return (
    <>
      <Seo title="denvorko — разработка сайтов и продвижение" description="дэн: делаю сайты под ключ и занимаюсь seo. лендинги, сайты компаний, интернет-магазины, веб-приложения." path="/" />
      <section className="hero">
        <svg className="hero__wave" viewBox={`0 0 ${W} 400`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="hw" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff6b1a" />
              <stop offset="0.55" stopColor="#8a2fe0" />
              <stop offset="1" stopColor="#140a24" />
            </linearGradient>
          </defs>
          <path d={wave(150, 46, 0, true)} fill="url(#hw)" />
        </svg>
        <h1 className="hero__title">denvorko</h1>
        <p className="hero__sub">разработка сайтов и продвижение: дизайн, вёрстка, запуск и seo под ключ</p>
        <div className="hero__foot">
          <p>привет, меня зовут Дэн</p>
          <Link className="btn cursor-target" to="/contact">оставить заявку</Link>
        </div>
      </section>
      <Services />
      <Projects />
    </>
  )
}
