# T3: Telegram Mini App — Habit & Streak Tracker

## 1. Project idea

Build a Telegram Mini App connected to a Telegram bot.

The first version must be a simple, clean streak tracker where the user can track how many days they have stayed on a selected habit goal. The main example habit is abstinence / self-control tracking, but the product must be written in a neutral way as a general habit and streak tracker.

Future versions may include custom habits, nutrition tracking, reminders, analytics, and motivational messages.

The project is built for learning, vibe coding, portfolio, and GitHub publication.

## 2. Core goal

Create a working MVP with:

- Telegram Mini App frontend.
- Telegram bot entry point.
- FastAPI backend.
- PostgreSQL database.
- Docker and docker-compose setup.
- Environment-based configuration.
- Basic streak tracking logic.
- Clean project structure.
- Good README and developer instructions.

The app must be easy to run locally with Docker.

## 3. Recommended stack

Frontend:

- React
- Vite
- TypeScript
- Telegram WebApp SDK
- Simple clean UI

Backend:

- Python
- FastAPI
- SQLAlchemy
- Alembic
- Pydantic

Bot:

- aiogram 3

Database:

- PostgreSQL

Infrastructure:

- Docker
- docker-compose
- .env
- .env.example

## 4. Docker decision

Docker is required for this project.

Reason:

- The project becomes easy to run on any machine.
- PostgreSQL is created automatically.
- Backend, bot, frontend, and database can be started with one command.
- This looks better in a portfolio project.
- It avoids problems like “works only on my computer”.

Expected command:

```bash
docker compose up --build
```

## 5. Required environment format

Create both `.env` and `.env.example` using this exact style:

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

- `POSTGRES_HOST=db` must be used inside Docker.
- `DB_PORT=5432` is the internal Docker database port.
- `HOST_DB_PORT=55432` is the local host port for PgAdmin or external database tools.
- PostgreSQL must be available from the host machine at `localhost:55432`.
- Never commit a real bot token to GitHub.
- `.env` must be in `.gitignore`.
- `.env.example` must be committed.

Database URL should be created from variables, for example:

```text
postgresql+asyncpg://POSTGRES_USER:POSTGRES_PASSWORD@POSTGRES_HOST:DB_PORT/POSTGRES_DB
```

For local PgAdmin connection:

```text
Host: localhost
Port: 55432
User: postgres
Password: postgres
Database: habit_tracker
```

## 6. Security note

Do not hardcode Telegram bot tokens, database passwords, API keys, or secret values inside the code.

If a real bot token was ever shared in chat, logs, screenshots, GitHub, or any public place, it must be revoked and replaced through BotFather.

## 7. MVP user flow

1. User opens Telegram bot.
2. Bot sends a button: “Open app”.
3. User opens Telegram Mini App.
4. App reads Telegram user data from Telegram WebApp init data.
5. Backend verifies or stores the user.
6. User sees current streak.
7. User can set start date.
8. User can reset streak.
9. User can see:
   - current streak;
   - best streak;
   - start date;
   - last reset date.

## 8. MVP screens

### Home screen

Must show:

- App title.
- User greeting.
- Current streak in days.
- Start date.
- Best streak.
- Main button: “Set start date”.
- Secondary button: “Reset streak”.

### Set start date screen/modal

Must allow user to choose a date.

### Reset confirmation

Must ask for confirmation before resetting the streak.

Example text:

```text
Reset current streak?
Your best streak will be saved.
```

## 9. Database models

### users

Fields:

- id
- telegram_id
- username
- first_name
- last_name
- created_at
- updated_at

### streaks

Fields:

- id
- user_id
- title
- start_date
- current_streak_days
- best_streak_days
- last_reset_at
- created_at
- updated_at

For MVP, one user can have one default streak.

Future version can support many custom habits per user.

## 10. Backend API

Base prefix:

```text
/api/v1
```

Required endpoints:

### POST /auth/telegram

Purpose:

- Accept Telegram init data or Telegram user payload.
- Create user if not exists.
- Return user profile and default streak.

### GET /streak

Purpose:

- Return current user streak.

### POST /streak/start-date

Payload:

```json
{
  "start_date": "2026-05-24"
}
```

Purpose:

- Set or update streak start date.

### POST /streak/reset

Purpose:

- Save current streak as best streak if needed.
- Reset start date to today.
- Update last_reset_at.

## 11. Streak calculation logic

Current streak should be calculated from `start_date` to today.

Rules:

- If start date is today, streak is 0 or 1 depending on selected product logic.
- Choose one logic and keep it consistent.
- Recommended: today as day 0 until one full day passes.
- Best streak must never decrease.
- Reset must preserve best streak.

Implementation example:

```text
current_streak_days = max(0, today_date - start_date).days
```

## 12. Bot logic

Use aiogram 3.

Required commands:

### /start

Bot replies with:

- short welcome message;
- button to open Telegram Mini App.

Example:

```text
Welcome. Open the app to track your streak and habits.
```

Button:

```text
Open app
```

The button must open the Mini App URL.

Future commands:

- /reminders
- /stats
- /help

## 13. Docker architecture

Expected services in `docker-compose.yml`:

- db
- backend
- bot
- frontend

### db

Image:

```text
postgres:16
```

Must use:

```yaml
ports:
  - "${HOST_DB_PORT}:5432"
```

### backend

Depends on db.

Must load `.env`.

### bot

Depends on backend and db.

Must load `.env`.

### frontend

Runs Vite dev server for local development.

## 14. Suggested project structure

```text
project-root/
├─ backend/
│  ├─ app/
│  │  ├─ api/
│  │  ├─ core/
│  │  ├─ db/
│  │  ├─ models/
│  │  ├─ schemas/
│  │  ├─ services/
│  │  └─ main.py
│  ├─ alembic/
│  ├─ Dockerfile
│  └─ requirements.txt
│
├─ bot/
│  ├─ app/
│  │  ├─ handlers/
│  │  ├─ keyboards/
│  │  ├─ config.py
│  │  └─ main.py
│  ├─ Dockerfile
│  └─ requirements.txt
│
├─ frontend/
│  ├─ src/
│  │  ├─ api/
│  │  ├─ components/
│  │  ├─ pages/
│  │  ├─ hooks/
│  │  └─ main.tsx
│  ├─ Dockerfile
│  ├─ package.json
│  └─ vite.config.ts
│
├─ docker-compose.yml
├─ .env
├─ .env.example
├─ .gitignore
└─ README.md
```

## 15. Frontend style requirements

UI must be simple, clean, and not overloaded.

Avoid:

- toxic motivational style;
- cringe nofap design;
- aggressive colors;
- too much text.

Use neutral style:

- habit tracker;
- progress;
- streak;
- personal goal;
- consistency.

Main card should clearly show the number of days.

## 16. Development stages

### Stage 1 — Project skeleton

Create folders, Docker setup, env files, and minimal services.

Acceptance criteria:

- `docker compose up --build` starts all services.
- PostgreSQL works.
- Backend health endpoint works.
- Frontend opens.
- Bot starts without crashing.

### Stage 2 — Backend and database

Create models, migrations, config, and API.

Acceptance criteria:

- User can be created.
- Streak can be created.
- Streak can be read.
- Streak can be reset.

### Stage 3 — Telegram bot

Create `/start` and Mini App button.

Acceptance criteria:

- `/start` returns welcome message.
- Button opens the Mini App URL.

### Stage 4 — Frontend MVP

Create Home screen and connect it to API.

Acceptance criteria:

- User sees streak.
- User can set start date.
- User can reset streak.

### Stage 5 — Polish

Improve README, screenshots, error handling, and UI.

Acceptance criteria:

- Project is understandable on GitHub.
- New developer can run it using README.

## 17. Rules for AI coding agent

- Do not implement all future features at once.
- Build MVP first.
- Keep code simple.
- Do not overengineer.
- Do not create unnecessary microservices.
- Do not hide errors.
- Use clear names.
- Keep Docker working at every stage.
- Never commit `.env`.
- Always update `.env.example` when adding new variables.
- Always explain what changed after each implementation step.

## 18. Future roadmap

After MVP:

- Multiple habits per user.
- Daily reminders.
- Custom reminder time.
- Nutrition tracking.
- Weekly statistics.
- Calendar view.
- Achievement badges.
- Export data.
- Admin dashboard.

## 19. Portfolio README goal

Final GitHub README should include:

- project description;
- screenshots;
- tech stack;
- features;
- how to run;
- env example;
- Docker instructions;
- roadmap;
- architecture diagram if possible.
