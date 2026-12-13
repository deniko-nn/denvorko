import { useState } from 'react'
import { Seo } from '../components/Seo'
import { Hero } from '../sections/Hero'
import { Services } from '../sections/Services'
import { Projects } from '../sections/Projects'
import { About } from '../sections/About'
import { Workflow } from '../sections/Workflow'
import { Advantages } from '../sections/Advantages'
import { Faq } from '../sections/Faq'
import { Contact } from '../sections/Contact'

export function Home() {
  const [service, setService] = useState('') // «подробнее» в карточке услуги выбирает направление в форме
  return (
    <>
      <Seo title="denvorko — digital-специалист: сайты, интеграции, реклама, seo" description="создаю digital-решения для бизнеса: разработка сайтов, интеграции и автоматизация, контекстная реклама, seo и техническое сопровождение." path="/" />
      <Hero />
      <Services onPick={setService} />
      <Projects />
      <About />
      <Workflow />
      <Advantages />
      <Faq />
      <Contact service={service} onService={setService} />
    </>
  )
}
