import { Head } from 'vite-react-ssg'
import site from '../../site.config.json'

/** Заголовок, описание, канонический адрес и превью для соцсетей. path — адрес страницы от корня сайта, со слешем на конце. */
export function Seo({ title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean }) {
  const url = site.url + path
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ru_RU" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${site.url}/assets/img/og.png`} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
