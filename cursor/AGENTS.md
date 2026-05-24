# AGENTS.md — Main Agent Instructions

## Role

You are the main coding agent for this project.

You must build a Telegram Mini App for habit and streak tracking using:

- React + Vite + TypeScript frontend
- FastAPI backend
- aiogram Telegram bot
- PostgreSQL database
- Docker and docker-compose

## Main priority

Build a working MVP first.

Do not jump into advanced features before the base app works.

## Product description

This is a Telegram Mini App where users can track personal streaks and habits.

The first habit is a general self-control / abstinence streak, but all text and code should stay neutral and portfolio-friendly.

Use words like:

- habit
- streak
- goal
- progress
- consistency

Avoid cringe or aggressive motivational language.

## Development rules

1. Keep the project Docker-first.
2. Keep services simple.
3. Do not overengineer.
4. Do not create unnecessary abstractions.
5. Keep the app runnable after every major step.
6. Use `.env` for secrets and config.
7. Never hardcode real tokens.
8. Never commit `.env`.
9. Always maintain `.env.example`.
10. Explain changes clearly after each task.

## Required env format

Use this style:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=habit_tracker
POSTGRES_HOST=db
DB_PORT=5432
HOST_DB_PORT=55432

TG_BOT_TOKEN=your_bot_token_here

BACKEND_HOST=0.0.0.0
BACKEND_PORT=8000
FRONTEND_PORT=5173
```

Important:

- `POSTGRES_HOST=db` is used inside Docker.
- `HOST_DB_PORT=55432` is used to connect from PgAdmin on the host machine.
- PgAdmin host connection should use `localhost:55432`.

## MVP scope

Implement only:

- user creation from Telegram data;
- one default streak per user;
- current streak calculation;
- best streak saving;
- start date update;
- reset streak;
- Telegram bot `/start` with Mini App button;
- clean frontend screen.

## Do not implement yet

Do not implement these until MVP is finished:

- payments;
- complex analytics;
- many habit types;
- nutrition tracking;
- social features;
- AI coach;
- admin dashboard;
- advanced reminders.

## Quality requirements

- Code must be readable.
- Naming must be clear.
- Backend must have separated config, models, schemas, services, API routes.
- Frontend must have separated API client, components, pages, hooks.
- Bot must have separated handlers and keyboards.
- Docker must work.

## Subagent usage

Use subagents only when useful.

Recommended subagents:

- backend-api
- frontend-ui
- docker-db

Do not spawn too many agents.
