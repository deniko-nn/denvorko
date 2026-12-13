# denvorko

Сайт-портфолио digital-специалиста. React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide, vite-react-ssg (статическая сборка для GitHub Pages).

```bash
npm install
npm run dev      # разработка
npm test         # проверка валидации формы
npm run build    # сборка в dist/ + sitemap, robots, CSP и проверка ссылок
```

## Что менять

- `src/content/projects.ts`: проекты. Скриншот кладите в `public/assets/projects/<slug>.jpg`.
- `src/content/services.ts`, `src/content/text.ts`: услуги, этапы, преимущества, вопросы.
- `site.config.json`: адрес сайта, почта, `formEndpoint` (куда отправлять заявки), `telegram`, `whatsapp`, `photo` (путь внутри `public/`), `social`.

Заявки с формы отправляются JSON-запросом (POST) на `formEndpoint`: `{ name, contact, service, message, page }`. Подойдёт Formspree, Web3Forms, свой обработчик. Пока адрес пуст, форма открывает письмо с готовым текстом.
