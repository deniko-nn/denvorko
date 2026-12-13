export type Project = {
  slug: string // имя файла скриншота: public/assets/projects/<slug>.jpg
  name: string
  category: string
  works: string[]
  summary: string // что за бизнес и в чём задача (только то, что видно на самом сайте)
  stack?: string[] // технологии: добавьте, и они появятся на карточке
  url: string
  // история проекта своими словами: короткое вступление и главы. Пока story нет, отдельной страницы у проекта нет (карточка ведёт на сайт клиента).
  story?: { lead: string; chapters: { title: string; text: string }[] }
}

// Чтобы добавить проект, положите скриншот в public/assets/projects/ и добавьте запись сюда: вёрстка подстроится сама.
export const projects: Project[] = [
  { slug: 'antomotors', name: 'anto motors', category: 'грузовая и спецтехника', works: ['разработка сайта'], url: 'https://antomotors.kz/',
    summary: 'продажа грузовой и спецтехники для бизнеса, лизинг. сайту нужно показать технику и принимать запросы.' },
  { slug: 'avtobit24', name: 'автобит24', category: 'crm и автоматизация', works: ['разработка сайта'], url: 'https://avtobit24.kz/',
    summary: 'внедрение crm и Bitrix24, автоматизация бизнеса. сайту нужно объяснить услугу и привести клиентов.' },
  { slug: 'ligamasterov', name: 'лига мастеров', category: 'автосервис', works: ['разработка сайта'], url: 'https://ligamasterov.kz/',
    summary: 'автосервис в Астане. сайту нужно показать услуги и принимать записи.' },
  { slug: 'betashop', name: 'beta e-shop', category: 'интернет-магазин', works: ['интеграции'], url: 'https://betaeshop.kz/',
    summary: 'интернет-магазин чая, кофе и подарков. магазину нужны интеграции с рабочими инструментами.' },
  { slug: 'medplaneta', name: 'ra planeta medical', category: 'медицинский туризм', works: ['продвижение'], url: 'https://planetamedical.kz/',
    summary: 'лечение за рубежом. проекту нужно привлекать клиентов из поиска.' },
]
