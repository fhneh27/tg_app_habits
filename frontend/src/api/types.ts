export interface User {
  id: number;
  telegram_id: number;
  username: string | null;
  first_name: string | null;
  last_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface Streak {
  id: number;
  user_id: number;
  title: string;
  start_date: string;
  current_streak_days: number;
  best_streak_days: number;
  last_reset_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  user: User;
  streak: Streak;
}
