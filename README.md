# denvorko

Сайт на React 19 + TypeScript + Vite; страницы собираются в статический HTML (vite-react-ssg) и выкладываются на GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc + сборка в dist + sitemap/robots/CSP + проверка ссылок
```

- `src/components` — Home, Services, ServicePage, NotFound, навигация, фон, заставка; `src/main.tsx` — маршруты.
- `src/data/services.ts` — услуги и пакеты. **Цены**: поле `price` у пакета; пока не задано, показывается «цена по запросу».
- `src/data/site.ts` — пункты навигации; `site.config.json` — адрес сайта, почта, Telegram.
- `archive/v1-denvorko` — старая версия сайта; ветки `design-v2-backup` и `backgrounds-backup` — прежний дизайн и варианты фона.
- Деплой: пуш в `main` запускает `.github/workflows/deploy.yml`.
