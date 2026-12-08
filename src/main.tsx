import { ViteReactSSG } from 'vite-react-ssg'
import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from './components/Layout'
import { About, Contact, Home, Services, Work } from './pages'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/cyrillic-500.css'
import './styles/global.css'

// Пока все страницы пустые: на них только навигация. Блоки добавляем по одному.
const routes: RouteRecord[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'services', Component: Services },
      { path: 'work', Component: Work },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: '*', Component: Home },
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
