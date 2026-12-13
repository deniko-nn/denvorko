import { ViteReactSSG } from 'vite-react-ssg'
import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { landings } from './content/landings'
import { projects } from './content/projects'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/cyrillic-500.css'
import '@fontsource/manrope/latin-700.css'
import '@fontsource/manrope/cyrillic-700.css'
import '@fontsource/manrope/latin-800.css'
import '@fontsource/manrope/cyrillic-800.css'
import './styles/index.css'

const routes: RouteRecord[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'privacy', lazy: () => import('./pages/Privacy').then((m) => ({ Component: m.Privacy })) },
      ...landings.map((page) => ({ path: page.slug, lazy: () => import('./pages/Landing').then((m) => ({ element: <m.Landing page={page} /> })) })),
      ...projects.filter((p) => p.story).map((project) => ({ path: `projects/${project.slug}`, lazy: () => import('./pages/ProjectPage').then((m) => ({ element: <m.ProjectPage project={project} /> })) })),
      { path: '404', Component: NotFound },
      { path: '*', Component: NotFound },
    ],
  },
]

// если после новой публикации браузер держит старую страницу и не находит обновлённый кусок кода, один раз перезагружаем её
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
