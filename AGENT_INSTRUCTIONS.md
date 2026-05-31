# AGENT_INSTRUCTIONS

## Stack
- HTML5, CSS3, JavaScript (ES6+)
- Статический сайт для GitHub Pages
- Без фреймворков и сборщиков

## Architecture
- Одностраничное приложение (SPA-like, но без роутинга)
- Все стили в одном файле style.css
- Вся логика в одном файле script.js
- Семантическая вёрстка с accessibility

## Key files
- `index.html` — главная страница (вся разметка)
- `style.css` — все стили (адаптив, анимации, карусель, лайтбокс)
- `script.js` — вся логика (бургер, скролл, карусель, форма, лайтбокс)
- `README.md` — документация
- `.gitignore` — игнорируемые файлы
- `.github/workflows/ci.yml` — CI-проверки

## Constraints
- Максимум 10 файлов
- HTML ≤ 250 строк, CSS ≤ 400, JS ≤ 500
- Суммарно ≤ 1500 строк
- Только статика, без серверной части
- GitHub Pages через main-branch (не deploy.yml)
- Адаптивность от 320px
- Доступность: семантика, alt, контраст AA, клавиатура

## Dev commands
- Открыть index.html в браузере для локального просмотра
- Для проверки: `tidy -e index.html`, `csslint style.css`, `eslint script.js`
- Для публикации: push в main → GitHub Pages автоматически деплоит