import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'

const { url, formEndpoint } = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'))
const formOrigin = formEndpoint ? ` ${new URL(formEndpoint).origin}` : ''
const site = url.replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)

const found = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? found(`${d}/${e.name}`) : e.name === 'index.html' ? [d] : [])
const pages = found('dist').map((d) => d.slice(4) + '/').filter((p) => p !== '/404/').sort().map((p) => [p, p === '/' ? '1.0' : '0.7'])
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(([p, pr]) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join('\n') + '\n</urlset>\n'

writeFileSync('dist/sitemap.xml', xml)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
writeFileSync('dist/.nojekyll', '')
if (!existsSync('dist/404.html') && existsSync('dist/404/index.html')) copyFileSync('dist/404/index.html', 'dist/404.html')

const joke = '<!-- если вы открыли исходник 404-й страницы, значит, вы тоже зашли не туда. добро пожаловать в клуб. -->'
for (const f of ['dist/404.html', 'dist/404/index.html']) {
  if (existsSync(f)) writeFileSync(f, readFileSync(f, 'utf8').replace('<body>', `<body>\n${joke}`))
}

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
  html = html.replace(/<meta charset=[^>]*>/, '').replace('<head>', `<head><meta charset="utf-8">${tag}`)
  if (!html.includes('<title')) html = html.replace('<head>', '<head><title>denvorko</title>')
  writeFileSync(file, html)
  pagesWithCsp++
}
console.log(`postbuild: sitemap, robots, 404 готовы; CSP добавлена на ${pagesWithCsp} страниц`)
