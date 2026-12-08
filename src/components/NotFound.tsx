import { Link } from 'react-router-dom'
import { Seo } from './Seo'

/** Страница для несуществующих адресов. */
export function NotFound() {
  return (
    <article className="sp">
      <Seo title="страница не найдена — denvorko" description="такой страницы нет." path="/404/" noindex />
      <h1 className="sp__title">страницы нет</h1>
      <p className="sp__lead">возможно, ссылка устарела или в адресе опечатка.</p>
      <Link className="sp__back cursor-target" to="/">на главную</Link>
    </article>
  )
}
