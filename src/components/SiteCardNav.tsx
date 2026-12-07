import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { CardNav, type CardNavItem } from './CardNav'

/** Внутренние адреса идут через роутер (без перезагрузки), внешние и mailto — обычными ссылками. */
function SiteLink({ href = '/', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith('/')) return <Link to={href} {...rest} />
  return <a href={href} rel="noopener noreferrer" {...rest} />
}

const items: CardNavItem[] = [
  { label: 'Работа', description: 'Что делаю, как работаю и что уже сделано.', links: [{ label: 'Услуги и сроки', href: '/services' }, { label: 'Мои проекты', href: '/work' }] },
  { label: 'Обо мне', description: 'Кто за этим стоит и как со мной работать.', links: [{ label: 'Обо мне и резюме', href: '/about' }, { label: 'Главная', href: '/' }] },
  { label: 'Связаться', description: 'Отвечаю в течение рабочего дня.', links: [{ label: 'Контакты', href: '/contact' }, { label: 'Telegram', href: site.telegram }, { label: 'Почта', href: `mailto:${site.email}` }] },
]

export function SiteCardNav({ surface = 'glass' }: { surface?: 'glass' | 'solid' }) {
  return <CardNav logo="denvorko" items={items} cta={{ label: 'Обсудить проект', href: '/contact' }} surface={surface} cardEffect="rise" openOn="click" linkComponent={SiteLink} />
}
