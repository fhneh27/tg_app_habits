# Habit Streak Tracker

Telegram Mini App for tracking personal habits and daily streaks.

This is an **initial MVP (v0.1)** — the first working version of the project. The app was built as a learning and portfolio piece: a clean habit tracker inside Telegram with a bot entry point, web interface, API, and database.

## What works now

- Telegram bot with `/start` and **Open app** button
- Mini App UI: current streak, start date, best streak
- Set start date and reset streak (with confirmation)
- User registration via official Telegram WebApp `initData` validation
- PostgreSQL storage with Alembic migrations
- Docker Compose — one command to run everything locally
- ngrok-friendly setup for testing on a phone

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite, TypeScript, Telegram WebApp SDK |
| Backend | FastAPI, SQLAlchemy 2.0 (async), Pydantic |
| Bot | aiogram 3 |
| Database | PostgreSQL 16 |
| Infrastructure | Docker, Docker Compose |

## Architecture

```text
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Telegram   │────▶│   Frontend  │────▶│   Backend   │
│    Bot      │     │  (Mini App) │     │  (FastAPI)  │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                                        ┌──────▼──────┐
                                        │ PostgreSQL  │
                                        └─────────────┘
```

## Quick start

### 1. Clone and configure

```bash
git clone https://github.com/fhneh27/tg_app_habits.git
cd tg_app_habits
cp .env.example .env
```

Edit `.env` and set your `TG_BOT_TOKEN` from [@BotFather](https://t.me/BotFather).

### 2. Run with Docker

```bash
docker compose build -q
docker compose up -d
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| Health check | http://localhost:8000/health |
| PostgreSQL (host) | localhost:55432 |

### 3. Telegram Mini App setup

1. Open [@BotFather](https://t.me/BotFather) → your bot → **Menu Button**
2. Set Web App URL (for phone testing use [ngrok](https://ngrok.com/) HTTPS URL)
3. Update `WEBAPP_URL` in `.env` to match
4. Rebuild: `docker compose build -q; docker compose up -d --force-recreate`

## Environment variables

See [`.env.example`](.env.example). Main values:

| Variable | Description |
|----------|-------------|
| `TG_BOT_TOKEN` | Bot token from BotFather |
| `WEBAPP_URL` | Public URL of the Mini App (ngrok or localhost) |
| `VITE_API_URL` | API path for frontend (`/api/v1` with Vite proxy) |
| `HOST_DB_PORT` | PostgreSQL port on host (`55432`) |

**Important:** never commit `.env` or real tokens.

## API

Base prefix: `/api/v1`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| POST | `/auth/telegram` | Authenticate via Telegram initData |
| GET | `/streak` | Get current streak |
| POST | `/streak/start-date` | Set streak start date |
| POST | `/streak/reset` | Reset streak (preserves best) |

## Project structure

```text
backend/     FastAPI, models, Alembic migrations
bot/         aiogram Telegram bot
frontend/    React Mini App
cursor/      AI agent instructions (optional)
```

## Status

Early MVP — core streak tracking works. Planned next: multiple habits, reminders, statistics.

## License

MIT
