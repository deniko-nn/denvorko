import { ViteReactSSG } from 'vite-react-ssg'
import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from './components/Layout'
import { Home } from './components/Home'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { NotFound } from './components/NotFound'
import { ServicePage } from './components/ServicePage'
import { services } from './data/services'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/cyrillic-500.css'
import '@fontsource/manrope/latin-800.css'
import '@fontsource/manrope/cyrillic-800.css'
import '@fontsource/oswald/latin-700.css'
import '@fontsource/oswald/cyrillic-700.css'
import './styles/global.css'

// Пока все страницы пустые: на них только навигация. Блоки добавляем по одному.
const routes: RouteRecord[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      ...services.map((s) => ({ path: `services/${s.slug}`, element: <ServicePage slug={s.slug} /> })),
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: '404', Component: NotFound },
      { path: '*', Component: NotFound },
    ],
  },
]

// Если после новой публикации браузер держит старую страницу и не может загрузить обновлённый кусок кода,
// один раз перезагружаем страницу, чтобы подтянуть свежую версию (повторно не зацикливаемся)
if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', () => {
    try {
      if (sessionStorage.getItem('reloaded-after-update')) return
      sessionStorage.setItem('reloaded-after-update', '1')
    } catch { /* без хранилища просто перезагрузим */ }
    window.location.reload()
  })
}

export const createRoot = ViteReactSSG({ routes, basename: import.meta.env.BASE_URL })
