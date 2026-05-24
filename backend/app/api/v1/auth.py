from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.client_ip import get_client_ip
from app.core.config import settings
from app.core.telegram import validate_telegram_init_data
from app.db.session import get_db
from app.schemas import AuthResponse, StreakRead, TelegramAuthRequest, UserRead
from app.services.streak import get_or_create_user, get_user_streak, streak_to_read

router = APIRouter()


@router.post("/telegram", response_model=AuthResponse)
async def auth_telegram(
    payload: TelegramAuthRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> AuthResponse:
    user_data = validate_telegram_init_data(payload.init_data, settings.tg_bot_token)
    user, _ = await get_or_create_user(
        db,
        telegram_id=int(user_data["id"]),
        username=user_data.get("username"),
        first_name=user_data.get("first_name"),
        last_name=user_data.get("last_name"),
        last_ip=get_client_ip(request),
    )
    streak = await get_user_streak(db, user)

    return AuthResponse(
        user=UserRead.model_validate(user),
        streak=StreakRead.model_validate(streak_to_read(streak)),
    )
