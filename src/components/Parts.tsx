import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import Galaxy from './Galaxy'
import { contacts } from '../data/content'

/** Заголовок вкладки при переходах. В статический HTML его вносит postbuild.mjs (Head из vite-react-ssg давал ошибку гидратации #418). */
export const Title = ({ children }: { children: string }) => { useEffect(() => { document.title = children }, [children]); return null }

/** Тёмный «космический» блок со звёздами (WebGL). */
export function Space({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`band band--dark ${className}`}>
      <Galaxy className="band__stars" starColors={['#f2f1ed', '#f2f1ed', '#d9a0ab']} density={0.8} glowIntensity={0.25} saturation={0} hueShift={0} />
      <div className="band__in">{children}</div>
    </section>
  )
}

export const Btn = ({ to, href, main, children }: { to?: string; href?: string; main?: boolean; children: React.ReactNode }) => {
  const cls = `btn cursor-target${main ? ' btn--main' : ''}`
  return to ? <Link className={cls} to={to}>{children}</Link> : <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export const Footer = () => (
  <footer className="foot">
    <span>© denvorko</span>
    <span className="foot__links">
      <a className="cursor-target" href={contacts.telegram} target="_blank" rel="noopener noreferrer">{contacts.telegramHandle}</a>
      <a className="cursor-target" href={`mailto:${contacts.email}`}>{contacts.email}</a>
      <a className="cursor-target" href={contacts.github} target="_blank" rel="noopener noreferrer">GitHub</a>
    </span>
  </footer>
)
