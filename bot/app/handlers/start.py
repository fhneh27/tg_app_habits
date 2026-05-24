from aiogram import Router
from aiogram.filters import CommandStart
from aiogram.types import Message

from app.keyboards.start import start_keyboard

router = Router()


@router.message(CommandStart())
async def cmd_start(message: Message) -> None:
    await message.answer(
        "Welcome. Open the app to track your streak and habits.",
        reply_markup=start_keyboard(),
    )
