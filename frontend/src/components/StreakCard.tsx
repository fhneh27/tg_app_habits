import type { Streak } from "../api/types";

interface StreakCardProps {
  streak: Streak;
}

function formatDate(value: string | null): string {
  if (!value) {
    return "—";
  }
  return new Date(value).toLocaleDateString();
}

export function StreakCard({ streak }: StreakCardProps) {
  return (
    <section className="card streak-card">
      <p className="label">Current streak</p>
      <p className="streak-number">{streak.current_streak_days}</p>
      <p className="streak-unit">days</p>

      <div className="stats-grid">
        <div>
          <p className="label">Start date</p>
          <p className="value">{formatDate(streak.start_date)}</p>
        </div>
        <div>
          <p className="label">Best streak</p>
          <p className="value">{streak.best_streak_days} days</p>
        </div>
        <div>
          <p className="label">Last reset</p>
          <p className="value">{formatDate(streak.last_reset_at)}</p>
        </div>
      </div>
    </section>
  );
}
