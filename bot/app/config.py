from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(extra="ignore")

    tg_bot_token: str
    webapp_url: str = "http://localhost:5173"


settings = Settings()
