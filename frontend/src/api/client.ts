import type { AuthResponse, Streak } from "./types";

const API_URL = import.meta.env.VITE_API_URL ?? "/api/v1";

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  initData?: string,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (initData) {
    headers["X-Telegram-Init-Data"] = initData;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const body = await response.text();
    throw new ApiError(body || response.statusText, response.status);
  }

  return response.json() as Promise<T>;
}

export async function authTelegram(initData: string): Promise<AuthResponse> {
  return request<AuthResponse>("/auth/telegram", {
    method: "POST",
    body: JSON.stringify({ init_data: initData }),
  });
}

export async function getStreak(initData: string): Promise<Streak> {
  return request<Streak>("/streak", { method: "GET" }, initData);
}

export async function setStartDate(initData: string, startDate: string): Promise<Streak> {
  return request<Streak>(
    "/streak/start-date",
    {
      method: "POST",
      body: JSON.stringify({ start_date: startDate }),
    },
    initData,
  );
}

export async function resetStreak(initData: string): Promise<Streak> {
  return request<Streak>("/streak/reset", { method: "POST" }, initData);
}

export { ApiError };
