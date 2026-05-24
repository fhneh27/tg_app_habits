from typing import Annotated

from fastapi import Depends, Header, HTTPException, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.client_ip import get_client_ip
from app.core.config import settings
from app.core.telegram import validate_telegram_init_data
from app.db.session import get_db
from app.models import User
from app.services.streak import get_or_create_user, get_user_by_telegram_id

DbSession = Annotated[AsyncSession, Depends(get_db)]


async def get_current_user(
    request: Request,
    db: DbSession,
    x_telegram_init_data: Annotated[str | None, Header()] = None,
) -> User:
    if not x_telegram_init_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="X-Telegram-Init-Data header is required",
        )

    user_data = validate_telegram_init_data(x_telegram_init_data, settings.tg_bot_token)
    user = await get_user_by_telegram_id(db, int(user_data["id"]))

    if user is None:
        user, _ = await get_or_create_user(
            db,
            telegram_id=int(user_data["id"]),
            username=user_data.get("username"),
            first_name=user_data.get("first_name"),
            last_name=user_data.get("last_name"),
            last_ip=get_client_ip(request),
        )

    return user


CurrentUser = Annotated[User, Depends(get_current_user)]
