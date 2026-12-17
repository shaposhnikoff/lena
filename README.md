# Сайт Олены — бухгалтер для ФОП и малого бизнеса

Статический сайт на [Hugo](https://gohugo.io) (extended, 0.172+). Публикуется на GitHub Pages через GitHub Actions при каждом пуше в `main`.

- Сайт: https://lena.shaposhnikoff.dev/
- Админка для редактирования текстов: https://lena.shaposhnikoff.dev/admin/

## Локально

```bash
hugo server            # http://localhost:1313/
hugo --gc --minify     # сборка в ./public
```

## Структура

| Путь | Что там |
|---|---|
| `data/uk/home.yaml` | порядок секций главной; `enabled: false` скрывает секцию (сейчас так скрыты цены), номера «01 — …» пересчитываются сами |
| `data/uk/site.yaml` | имя, контакты, мессенджеры, портрет, адрес формы связи |
| `data/uk/*.yaml` | тексты секций: about, services, process, pricing, reviews, faq, calendar |
| `content/services/*.md` | страницы услуг (что входит, цены, вопросы) |
| `content/blog/<slug>/index.md` | статьи; обложка — `cover.jpg` рядом или поле `cover` |
| `layouts/_partials/sections/*.html` | одна секция главной = один partial |
| `layouts/_partials/` | шапка, футер, мобильная панель, карточки, таблица цен, FAQ |
| `layouts/_shortcodes/callout.html` | врезки «Важливо» / «Дедлайн» / «Приклад» |
| `assets/css/main.css` | дизайн-токены (CSS custom properties) и все стили |
| `assets/js/main.js` | мобильное меню, фильтр календаря, появление секций |
| `assets/images/` | фото (портрет и т. п.) — Hugo сам делает WebP и srcset |
| `static/fonts/` | Manrope и Source Serif 4, только Cyrillic + Latin, self-hosted |
| `static/admin/` | Sveltia CMS |

Все места, где нужны реальные данные, помечены `[в квадратных скобках]`.

## Что заполнить перед запуском

1. `data/uk/site.yaml`: фамилия, город, телефон, Telegram, Viber, email, часы работы.
2. Портрет: положить в `assets/images/portrait.jpg` и указать `portrait: "images/portrait.jpg"`.
3. Цифры в `data/uk/about.yaml`, личная история.
4. Отзывы в `data/uk/reviews.yaml` — только настоящие, с согласия клиентов. Пока их нет, секцию можно скрыть в `home.yaml`.
5. Даты в `data/uk/calendar.yaml` — сверить с действующей редакцией НКУ.
6. Цены — когда решите их показывать: `enabled: true` у `pricing` в `home.yaml`.
7. Текст политики конфиденциальности в `content/privacy.md`.

## Форма связи

GitHub Pages не выполняет серверный код, поэтому форму обрабатывает внешний сервис. Например, [Formspree](https://formspree.io): создать форму и вписать её адрес в `data/uk/site.yaml` → `contactForm.action`. Пока поле пустое, формы на сайте нет, остаются кнопки Telegram / Viber / звонок.

## Админка (Sveltia CMS)

`/admin/` — редактирование статей, услуг и всех data-файлов из браузера. Каждое сохранение — коммит в `main`, после него сайт пересобирается сам.

Вход:
- **Быстро:** кнопка «Sign In with Token» + GitHub fine-grained token (доступ только к `shaposhnikoff/lena`, Contents: Read and write).
- **Удобнее для Олены:** OAuth через [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) (Cloudflare Worker, бесплатно). После деплоя воркера раскомментировать `base_url` в `static/admin/config.yml`.

## Деплой

`.github/workflows/deploy.yml`: Hugo extended → `hugo --gc --minify` с `baseURL` из `actions/configure-pages` → `actions/deploy-pages`.
В настройках репозитория: **Settings → Pages → Source: GitHub Actions**.

Домен `lena.shaposhnikoff.dev` задан в Settings → Pages → Custom domain и продублирован в `static/CNAME`. DNS: CNAME-запись `lena` → `shaposhnikoff.github.io`. После выпуска сертификата включить **Enforce HTTPS**. При смене домена поменять `baseURL` в `hugo.toml`, `site_url` в `static/admin/config.yml` и `static/CNAME`.

## Второй язык (EN)

Строки интерфейса уже есть в `i18n/en.yaml`. Чтобы включить: раскомментировать `[languages.en]` в `hugo.toml`, создать `data/en/*.yaml` и контент в `content/en/`. Переключатель UA/EN в шапке появится сам.
