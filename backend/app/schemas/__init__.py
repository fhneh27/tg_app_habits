from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class UserRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    telegram_id: int
    username: str | None
    first_name: str | None
    last_name: str | None
    created_at: datetime
    updated_at: datetime


class StreakRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    title: str
    start_date: date
    current_streak_days: int
    best_streak_days: int
    last_reset_at: datetime | None
    created_at: datetime
    updated_at: datetime


class TelegramAuthRequest(BaseModel):
    init_data: str = Field(..., min_length=1)


class AuthResponse(BaseModel):
    user: UserRead
    streak: StreakRead


class StartDateRequest(BaseModel):
    start_date: date
