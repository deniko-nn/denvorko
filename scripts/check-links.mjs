// После сборки: каждая внутренняя ссылка в dist/**/*.html должна вести на существующий файл.
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const base = process.env.VITE_BASE ?? '/'
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`])
const bad = []
for (const file of walk('dist').filter((f) => f.endsWith('.html'))) {
  for (const [, href] of readFileSync(file, 'utf8').matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue // внешние, mailto, #якоря
    const path = href.split(/[?#]/)[0]
    const rel = path.startsWith(base) ? path.slice(base.length) : null
    const ok = rel !== null && (existsSync(`dist/${rel}`) && !(rel === '' || rel.endsWith('/')) || existsSync(`dist/${rel.replace(/\/?$/, '/')}index.html`) || existsSync(`dist/${rel}.html`))
    if (!ok) bad.push(`${file}: ${href}`)
  }
}
if (bad.length) { console.error(`битые ссылки (${bad.length}):\n${bad.join('\n')}`); process.exit(1) }
console.log('check-links: все внутренние ссылки ведут на существующие файлы')
