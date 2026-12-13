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

## Заявки в Telegram

Сайт статический, поэтому токен бота нельзя держать в его коде. Заявку принимает маленький Worker из `worker/telegram-form.js` (Cloudflare, бесплатно) и пересылает в ваш чат.

1. В Telegram откройте `@BotFather`, команда `/newbot`, получите токен бота.
2. Напишите своему боту любое сообщение, затем откройте `https://api.telegram.org/bot<токен>/getUpdates` и найдите `"chat":{"id":...}`: это ваш `CHAT_ID`.
3. На dash.cloudflare.com: Workers & Pages, Create, Worker. Вставьте код из `worker/telegram-form.js`, Deploy.
4. В настройках Worker, Variables and Secrets, добавьте `BOT_TOKEN` (secret), `CHAT_ID` и `ALLOWED_ORIGIN` (`https://deniko-nn.github.io`, без пути).
5. Адрес Worker (`https://….workers.dev`) впишите в `site.config.json`, поле `formEndpoint`, и отправьте изменение. Пока поле пустое, форма честно сообщает, что заявка не отправилась.

Форма шлёт `{ name, contact, service, message, page }` методом POST.
