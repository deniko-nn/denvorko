// После сборки: sitemap.xml, robots.txt, 404.html и .nojekyll для GitHub Pages.
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'

const { url, formEndpoint } = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'))
const formOrigin = formEndpoint ? ` ${new URL(formEndpoint).origin}` : '' // адрес приёма заявок разрешаем в CSP
const site = url.replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)

// страницы берём из собранных dist/**/index.html, чтобы новая страница попадала в sitemap сама
const found = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? found(`${d}/${e.name}`) : e.name === 'index.html' ? [d] : [])
const pages = found('dist').map((d) => d.slice(4) + '/').filter((p) => p !== '/404/').sort().map((p) => [p, p === '/' ? '1.0' : '0.7'])
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(([p, pr]) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join('\n') + '\n</urlset>\n'

writeFileSync('dist/sitemap.xml', xml)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
writeFileSync('dist/.nojekyll', '')
if (!existsSync('dist/404.html') && existsSync('dist/404/index.html')) copyFileSync('dist/404/index.html', 'dist/404.html')


// Политика безопасности (CSP) для каждой страницы. GitHub Pages не позволяет задавать HTTP-заголовки,
// поэтому используем мета-тег. Политика мягкая и не мешает работе страницы в разных браузерах и расширениях:
// запрещает загрузку скриптов, стилей, шрифтов и данных с чужих сайтов, плагины (object), подмену базового
// адреса и отправку форм наружу. Встроенные скрипты разрешены (без жёсткой привязки к хэшам).
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = `${dir}/${n}`
  return statSync(p).isDirectory() ? walk(p) : [p]
})
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${formOrigin}`,
  "media-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')
let pagesWithCsp = 0
for (const file of walk('dist').filter((f) => f.endsWith('.html'))) {
  let html = readFileSync(file, 'utf8')
  if (!html.includes('<head>')) continue
  const tag = `<meta http-equiv="Content-Security-Policy" content="${csp}">`
  // кодировка должна быть в первых 1024 байтах: переносим её сразу за <head>, CSP кладём следом
  html = html.replace(/<meta charset=[^>]*>/, '').replace('<head>', `<head><meta charset="utf-8">${tag}`)
  if (!html.includes('<title')) html = html.replace('<head>', '<head><title>denvorko</title>')
  writeFileSync(file, html)
  pagesWithCsp++
}
console.log(`postbuild: sitemap, robots, 404 готовы; CSP добавлена на ${pagesWithCsp} страниц`)
