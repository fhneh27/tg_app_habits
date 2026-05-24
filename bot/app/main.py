import asyncio
import logging

from aiogram import Bot, Dispatcher
from aiogram.utils.token import TokenValidationError, validate_token

from app.config import settings
from app.handlers.start import router as start_router

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def is_valid_bot_token(token: str) -> bool:
    if not token or token == "your_bot_token_here":
        return False
    try:
        validate_token(token)
        return True
    except TokenValidationError:
        return False


async def main() -> None:
    if not is_valid_bot_token(settings.tg_bot_token):
        logger.warning(
            "TG_BOT_TOKEN is missing or invalid. Bot is idle — set a real token in .env and restart."
        )
        while True:
            await asyncio.sleep(3600)

    bot = Bot(token=settings.tg_bot_token)
    dp = Dispatcher()
    dp.include_router(start_router)

    logger.info("Bot started")
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
