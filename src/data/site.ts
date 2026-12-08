import site from '../../site.config.json'

/** Пункты навигации. Адреса страниц: главная и четыре раздела. */
export const nav = [
  { to: '/#services', label: 'услуги' },
  // 'проекты' (/work) и 'обо мне' (/about) вернуть, когда появятся страницы
  { to: site.telegram, label: 'контакты' }, // пока контакты — это телеграм
]
