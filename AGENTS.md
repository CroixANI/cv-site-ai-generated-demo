# cv-site-ai-generated-demo

Статический сайт на Eleventy.

## Проверки перед pull request
- Node: версия из `.nvmrc` (mise читает его сам).
- Зависимости: `npm ci`. Сборка: `npm run build`.
- E2E: `npm test` (Playwright). На мини-ПК только `npm test -- --project="Mobile Chrome"`: WebKit (Mobile Safari) там не запускается, он проверяется в CI.

## Правила для агентов
- Изменения только через отдельную ветку и pull request.
- Не сливать pull request, не включать auto-merge, не использовать --admin.
- Не коммитить секреты, токены и .env.

## Playwright screenshots

When using Playwright MCP to take screenshots, save them to the `Playwright/` folder at the repo root.

Filename format: `YYYY-MM-DD-<small-title>.jpg`

Examples:
- `2026-05-03-hero-dark-toxic.jpg`
- `2026-05-03-skills-light-paper.jpg`

The folder is tracked in git; its contents are not (see `.gitignore`).
