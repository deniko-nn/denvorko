import { Link } from 'react-router-dom'
import { Hero } from './components/Hero'
import { Btn, Space, Title } from './components/Parts'
import titles from './data/titles.json'
import { bio, contacts, principles, roles, services, steps } from './data/content'

const ServiceCards = () => (
  <div className="cards">
    {services.map((s) => (
      <Link key={s.id} to="/services" className="card cursor-target">
        <span className="chip">{s.term}</span>
        <h3>{s.name}</h3>
        <p>{s.short}</p>
      </Link>
    ))}
  </div>
)

const Steps = () => (
  <ol className="steps">
    {steps.map(([n, t, d]) => <li key={n}><span className="steps__n">{n}</span><h3>{t}</h3><p>{d}</p></li>)}
  </ol>
)

const Principles = () => (
  <div className="cards cards--4">
    {principles.map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}
  </div>
)

const Cta = () => (
  <Space className="band--cta">
    <h2>Готовы к запуску?</h2>
    <p>Расскажите о задаче: отвечу в течение дня и предложу маршрут.</p>
    <div className="btns">
      <Btn main href={contacts.telegram}>Написать в Telegram</Btn>
      <Btn href={`mailto:${contacts.email}`}>{contacts.email}</Btn>
    </div>
  </Space>
)

export function Home() {
  return (
    <>
      <Title>{titles['/']}</Title>
      <Hero />
      <Space className="band--orbit">
        <span className="kicker">Курс на результат</span>
        <h2>Сайты, которые выходят на орбиту: быстро, понятно и с чётким маршрутом.</h2>
        <p>Я беру задачу целиком: от идеи до запуска и поддержки. Каждый шаг виден, каждое решение объяснено.</p>
        <div className="btns"><Btn main to="/contact">Обсудить проект</Btn><Btn to="/about">Обо мне</Btn></div>
      </Space>
      <section className="sec">
        <h2>Услуги</h2>
        <ServiceCards />
      </section>
      <section className="sec sec--tint">
        <h2>Маршрут проекта</h2>
        <Steps />
      </section>
      <section className="sec">
        <h2>Принципы</h2>
        <Principles />
      </section>
      <Cta />
    </>
  )
}

export function Services() {
  return (
    <>
      <Title>{titles['/services']}</Title>
      <section className="sec sec--top">
        <h1>Услуги</h1>
        <p className="lead">Сайты и веб-приложения под ключ. Точную стоимость и сроки называю после разбора задачи.</p>
        <div className="list">
          {services.map((s) => (
            <article key={s.id} className="item">
              <div><span className="chip">{s.term}</span><h2>{s.name}</h2><p>{s.forWhom}</p></div>
              <ul>{s.base.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <Cta />
    </>
  )
}

export function Work() {
  return (
    <>
      <Title>{titles['/work']}</Title>
      <section className="sec sec--top">
        <h1>Проекты</h1>
        <p className="lead">Здесь появятся первые кейсы с реальными ссылками и результатами. Пока можно посмотреть на этот сайт: он сделан по тем же правилам, что и клиентские.</p>
        <div className="btns"><Btn main to="/contact">Стать первым кейсом</Btn></div>
      </section>
      <Cta />
    </>
  )
}

export function About() {
  return (
    <>
      <Title>{titles['/about']}</Title>
      <section className="sec sec--top">
        <h1>Обо мне</h1>
        <div className="prose">{bio.map((p) => <p key={p}>{p}</p>)}</div>
      </section>
      <section className="sec sec--tint">
        <h2>Чем занимаюсь</h2>
        <dl className="roles">{roles.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>
      <section className="sec"><h2>Принципы</h2><Principles /></section>
      <Cta />
    </>
  )
}

export function Contact() {
  return (
    <>
      <Title>{titles['/contact']}</Title>
      <Space className="band--page">
        <h1>Контакты</h1>
        <p>Быстрее всего ответ приходит в Telegram. Если удобнее почта, пишите туда.</p>
        <div className="btns">
          <Btn main href={contacts.telegram}>{contacts.telegramHandle}</Btn>
          <Btn href={`mailto:${contacts.email}`}>{contacts.email}</Btn>
          <Btn href={contacts.github}>GitHub</Btn>
        </div>
      </Space>
    </>
  )
}
