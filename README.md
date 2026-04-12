# GitHub Release Notifier

API сервіс для підписки на email-сповіщення про нові релізи GitHub репозиторіїв.

## Як це працює

1. Користувач підписується на репозиторій через `POST /api/subscribe`
2. Сервіс перевіряє існування репозиторію через GitHub API
3. На email надсилається лист з підтвердженням
4. Користувач підтверджує підписку кліком на посилання
5. Сервіс кожні 10 хвилин перевіряє нові релізи
6. При новому релізі — надсилає email всім підписникам

## Технології

- **Node.js** + **Express** — сервер
- **PostgreSQL** — база даних
- **Nodemailer** — відправка email
- **node-cron** — планувальник задач
- **Docker** — контейнеризація
- **Jest** — тести

## Запуск через Docker

```bash
docker-compose up --build
```

Сервіс буде доступний на `http://localhost:3000`

## Запуск локально

```bash
npm install
npm start
```

## Змінні середовища

Створи файл `.env`:
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/github_notifier
GITHUB_TOKEN=your_github_token
PORT=3000
EMAIL_USER=your_mailtrap_user
EMAIL_PASS=your_mailtrap_pass
EMAIL_FROM=noreply@github-notifier.com

## API

| Метод | URL                       | Опис                       |
| ----- | ------------------------- | -------------------------- |
| POST  | /api/subscribe            | Підписатись на репозиторій |
| GET   | /api/confirm/:token       | Підтвердити підписку       |
| GET   | /api/unsubscribe/:token   | Відписатись                |
| GET   | /api/subscriptions?email= | Список підписок            |

## Тести

```bash
npm test
```

## Структура проєкту

    src/
    ├── index.js            — точка входу
    ├── db.js               — підключення до БД
    ├── migrations.js       — міграції
    ├── routes/
    │ └── subscriptions.js  — маршрути API
    └── services/
        ├── github.js       — GitHub API
        ├── mailer.js       — відправка email
        └── scanner.js      — перевірка релізів
