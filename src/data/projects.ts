export type Project = { slug: string; name: string; url: string; kind: string; text: string }

// Только то, что видно на самих сайтах. Результаты и цифры сюда добавляйте, только если они настоящие.
export const projects: Project[] = [
  { slug: 'antomotors', name: 'anto motors', url: 'https://antomotors.kz/', kind: 'разработка сайта', text: 'грузовая и спецтехника для бизнеса, лизинг.' },
  { slug: 'avtobit24', name: 'автобит24', url: 'https://avtobit24.kz/', kind: 'разработка сайта', text: 'внедрение crm и bitrix24, автоматизация бизнеса.' },
  { slug: 'ligamasterov', name: 'лига мастеров', url: 'https://ligamasterov.kz/', kind: 'разработка сайта', text: 'автосервис в астане.' },
  { slug: 'betashop', name: 'beta e-shop', url: 'https://betaeshop.kz/', kind: 'интеграции', text: 'интернет-магазин чая, кофе и подарков.' },
  { slug: 'medplaneta', name: 'ra planeta medical', url: 'https://planetamedical.kz/', kind: 'продвижение', text: 'медицинский туризм: лечение за рубежом.' },
]
