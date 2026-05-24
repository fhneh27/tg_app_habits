from fastapi import APIRouter

from app.api.deps import CurrentUser, DbSession
from app.schemas import StartDateRequest, StreakRead
from app.services.streak import get_user_streak, reset_streak, streak_to_read, update_start_date

router = APIRouter()


@router.get("", response_model=StreakRead)
async def get_streak(user: CurrentUser, db: DbSession) -> StreakRead:
    streak = await get_user_streak(db, user)
    return StreakRead.model_validate(streak_to_read(streak))


@router.post("/start-date", response_model=StreakRead)
async def set_start_date(
    payload: StartDateRequest,
    user: CurrentUser,
    db: DbSession,
) -> StreakRead:
    streak = await update_start_date(db, user, payload.start_date)
    return StreakRead.model_validate(streak_to_read(streak))


@router.post("/reset", response_model=StreakRead)
async def reset_user_streak(user: CurrentUser, db: DbSession) -> StreakRead:
    streak = await reset_streak(db, user)
    return StreakRead.model_validate(streak_to_read(streak))
