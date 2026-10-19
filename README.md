# GitHub Release Notifier

An API service that lets users subscribe to email notifications about new releases of GitHub repositories.

## How it works

1. The user subscribes to a repository via `POST /api/subscribe`
2. The service checks that the repository exists using the GitHub API
3. A confirmation email is sent to the user
4. The user confirms the subscription by clicking the link in the email
5. The service checks for new releases every 10 minutes
6. When a new release is published, an email is sent to all subscribers

## Tech stack

- **Node.js** + **Express** — server
- **PostgreSQL** — database
- **Nodemailer** — sending emails
- **node-cron** — task scheduler
- **Docker** — containerisation
- **Jest** — testing

## Running with Docker

```bash
docker-compose up --build
```

The service will be available at `http://localhost:3000`

## Running locally

```bash
npm install
npm start
```

## Environment variables

Create a `.env` file:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/github_notifier
GITHUB_TOKEN=your_github_token
PORT=3000
EMAIL_USER=your_mailtrap_user
EMAIL_PASS=your_mailtrap_pass
EMAIL_FROM=noreply@github-notifier.com
```

## API

| Method | URL                       | Description                  |
| ------ | ------------------------- | ---------------------------- |
| POST   | /api/subscribe            | Subscribe to a repository    |
| GET    | /api/confirm/:token       | Confirm a subscription       |
| GET    | /api/unsubscribe/:token   | Unsubscribe                  |
| GET    | /api/subscriptions?email= | List subscriptions for email |

## Tests

```bash
npm test
```

## Project structure

```
src/
├── index.js              — entry point
├── db.js                 — database connection
├── migrations.js         — database migrations
├── routes/
│   └── subscriptions.js  — API routes
└── services/
    ├── github.js         — GitHub API client
    ├── mailer.js         — email sending
    └── scanner.js        — release checker
```
