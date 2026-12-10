# Travel Planner

Web app for browsing travel destinations (cities, beaches, mountains, deserts, lakes, islands, and adventures) and for signing up or logging in before viewing them.

## Stack

- Node.js and Express
- Handlebars (`hbs`) for views
- `express-session` and `connect-flash` for login sessions
- MongoDB via Mongoose

## Setup

Install dependencies:

```bash
npm install
```

Copy the example env file and replace the placeholders with your own values:

```bash
cp .env.example .env
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | yes | MongoDB connection string |
| `SESSION_SECRET` | yes | Secret used to sign session cookies |
| `PORT` | no | HTTP port (defaults to 3000) |

The process exits on startup if `MONGODB_URI` or `SESSION_SECRET` is missing or blank. `.env` is gitignored; only `.env.example` is committed.

Use a new Atlas database user if a connection string was ever committed to this repository. Do not reuse that password.

## Run

```bash
npm start
```

Development (restarts on file changes):

```bash
npm run dev
```

Open [http://localhost:3000/login_signup](http://localhost:3000/login_signup).
