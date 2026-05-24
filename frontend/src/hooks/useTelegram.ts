import WebApp from "@twa-dev/sdk";
import { useEffect, useMemo, useState } from "react";

export interface TelegramContext {
  initData: string;
  isTelegram: boolean;
  userName: string;
  colorScheme: "light" | "dark";
}

const MOCK_CONTEXT: TelegramContext = {
  initData: "",
  isTelegram: false,
  userName: "Guest",
  colorScheme: "light",
};

export function useTelegram(): TelegramContext {
  const [context, setContext] = useState<TelegramContext>(MOCK_CONTEXT);

  useEffect(() => {
    try {
      WebApp.ready();
      WebApp.expand();

      const user = WebApp.initDataUnsafe.user;
      const initData = WebApp.initData;
      const isTelegram = Boolean(initData && user);

      setContext({
        initData,
        isTelegram,
        userName: user?.first_name ?? user?.username ?? "Guest",
        colorScheme: WebApp.colorScheme === "dark" ? "dark" : "light",
      });

      document.documentElement.dataset.theme = WebApp.colorScheme === "dark" ? "dark" : "light";
    } catch {
      setContext(MOCK_CONTEXT);
    }
  }, []);

  return useMemo(() => context, [context]);
}

export function getMockStreak() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: 0,
    user_id: 0,
    title: "My habit",
    start_date: today,
    current_streak_days: 0,
    best_streak_days: 0,
    last_reset_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
}
