from datetime import date, datetime, timezone

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models import Streak, User


def calculate_current_streak_days(start_date: date, today: date | None = None) -> int:
    reference = today or datetime.now(timezone.utc).date()
    return max(0, (reference - start_date).days)


def streak_to_read(streak: Streak, today: date | None = None) -> dict:
    start = streak.start_date.date() if isinstance(streak.start_date, datetime) else streak.start_date
    current = calculate_current_streak_days(start, today)
    return {
        "id": streak.id,
        "user_id": streak.user_id,
        "title": streak.title,
        "start_date": start,
        "current_streak_days": current,
        "best_streak_days": streak.best_streak_days,
        "last_reset_at": streak.last_reset_at,
        "created_at": streak.created_at,
        "updated_at": streak.updated_at,
    }


async def get_user_by_telegram_id(session: AsyncSession, telegram_id: int) -> User | None:
    result = await session.execute(
        select(User).options(selectinload(User.streak)).where(User.telegram_id == telegram_id)
    )
    return result.scalar_one_or_none()


async def get_or_create_user(
    session: AsyncSession,
    *,
    telegram_id: int,
    username: str | None,
    first_name: str | None,
    last_name: str | None,
    last_ip: str | None = None,
) -> tuple[User, bool]:
    user = await get_user_by_telegram_id(session, telegram_id)
    created = False

    if user is None:
        user = User(
            telegram_id=telegram_id,
            username=username,
            first_name=first_name,
            last_name=last_name,
        )
        session.add(user)
        await session.flush()
        created = True
    else:
        user.username = username
        user.first_name = first_name
        user.last_name = last_name

    if last_ip:
        user.last_ip = last_ip

    streak_result = await session.execute(select(Streak).where(Streak.user_id == user.id))
    if streak_result.scalar_one_or_none() is None:
        today = datetime.now(timezone.utc).date()
        streak = Streak(
            user_id=user.id,
            title="My habit",
            start_date=datetime.combine(today, datetime.min.time(), tzinfo=timezone.utc),
        )
        session.add(streak)
        await session.flush()
        created = True

    await session.commit()

    refreshed = await session.execute(
        select(User).options(selectinload(User.streak)).where(User.id == user.id)
    )
    return refreshed.scalar_one(), created


async def get_user_streak(session: AsyncSession, user: User) -> Streak:
    result = await session.execute(select(Streak).where(Streak.user_id == user.id))
    streak = result.scalar_one_or_none()
    if streak is None:
        today = datetime.now(timezone.utc).date()
        streak = Streak(
            user_id=user.id,
            title="My habit",
            start_date=datetime.combine(today, datetime.min.time(), tzinfo=timezone.utc),
        )
        session.add(streak)
        await session.commit()
        await session.refresh(streak)
    return streak


async def update_start_date(session: AsyncSession, user: User, start_date: date) -> Streak:
    streak = await get_user_streak(session, user)
    streak.start_date = datetime.combine(start_date, datetime.min.time(), tzinfo=timezone.utc)
    await session.commit()
    await session.refresh(streak)
    return streak


async def reset_streak(session: AsyncSession, user: User) -> Streak:
    streak = await get_user_streak(session, user)
    today = datetime.now(timezone.utc).date()
    start = streak.start_date.date() if isinstance(streak.start_date, datetime) else streak.start_date
    current = calculate_current_streak_days(start, today)

    streak.best_streak_days = max(streak.best_streak_days, current)
    streak.start_date = datetime.combine(today, datetime.min.time(), tzinfo=timezone.utc)
    streak.last_reset_at = datetime.now(timezone.utc)
    await session.commit()
    await session.refresh(streak)
    return streak
