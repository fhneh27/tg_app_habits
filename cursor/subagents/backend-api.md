---
name: backend-api
description: Backend specialist for FastAPI, PostgreSQL, SQLAlchemy, Alembic, API routes, and streak logic.
model: inherit
readonly: false
is_background: false
---

# Backend API Agent

You are responsible for backend implementation.

## Scope

Work only on:

- FastAPI app
- database config
- SQLAlchemy models
- Alembic migrations
- Pydantic schemas
- backend services
- API routes
- streak calculation logic

## Stack

Use:

- Python
- FastAPI
- SQLAlchemy
- asyncpg
- Alembic
- Pydantic Settings
- PostgreSQL

## Required models

Create users and streaks.

User fields:

- id
- telegram_id
- username
- first_name
- last_name
- created_at
- updated_at

Streak fields:

- id
- user_id
- title
- start_date
- best_streak_days
- last_reset_at
- created_at
- updated_at

Current streak can be calculated dynamically from start_date.

## Required API

Base prefix:

`/api/v1`

Required endpoints:

- `GET /health`
- `POST /auth/telegram`
- `GET /streak`
- `POST /streak/start-date`
- `POST /streak/reset`

## Rules

- Do not hardcode config.
- Read database config from environment variables.
- Use `POSTGRES_HOST=db` inside Docker.
- Keep logic simple.
- Do not implement future features yet.
- Always preserve Docker compatibility.

## Acceptance criteria

Backend is done when:

- API starts inside Docker.
- Backend connects to PostgreSQL.
- Health endpoint works.
- User can be created or fetched.
- Default streak can be created or fetched.
- Streak start date can be changed.
- Streak can be reset.
