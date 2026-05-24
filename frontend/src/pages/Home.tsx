import { useCallback, useEffect, useState } from "react";

import { authTelegram, getStreak, resetStreak, setStartDate } from "../api/client";
import type { Streak, User } from "../api/types";
import { ResetConfirmModal } from "../components/ResetConfirmModal";
import { SetStartDateModal } from "../components/SetStartDateModal";
import { StreakCard } from "../components/StreakCard";
import { getMockStreak, useTelegram } from "../hooks/useTelegram";

export function HomePage() {
  const { initData, isTelegram, userName } = useTelegram();
  const [user, setUser] = useState<User | null>(null);
  const [streak, setStreak] = useState<Streak | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [startDateOpen, setStartDateOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [startDateValue, setStartDateValue] = useState(new Date().toISOString().slice(0, 10));
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    if (!isTelegram || !initData) {
      setStreak(getMockStreak());
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const auth = await authTelegram(initData);
      setUser(auth.user);
      setStreak(auth.streak);
      setStartDateValue(auth.streak.start_date);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [initData, isTelegram]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const refreshStreak = async () => {
    if (!initData) {
      return;
    }
    const updated = await getStreak(initData);
    setStreak(updated);
    setStartDateValue(updated.start_date);
  };

  const handleSaveStartDate = async () => {
    if (!initData) {
      return;
    }
    setSaving(true);
    try {
      const updated = await setStartDate(initData, startDateValue);
      setStreak(updated);
      setStartDateOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update start date");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!initData) {
      return;
    }
    setSaving(true);
    try {
      const updated = await resetStreak(initData);
      setStreak(updated);
      setResetOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reset streak");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="page center">Loading...</div>;
  }

  if (error) {
    return (
      <div className="page center">
        <p className="error">{error}</p>
        <button type="button" className="btn primary" onClick={() => void loadData()}>
          Retry
        </button>
      </div>
    );
  }

  if (!streak) {
    return <div className="page center">No streak data available.</div>;
  }

  return (
    <div className="page">
      <header className="header">
        <p className="eyebrow">Habit Streak Tracker</p>
        <h1>Hello, {user?.first_name ?? userName}</h1>
        <p className="subtitle">Track your progress and stay consistent.</p>
      </header>

      {!isTelegram && (
        <div className="dev-banner">
          Browser preview mode — open in Telegram for live data.
        </div>
      )}

      <StreakCard streak={streak} />

      <div className="actions">
        <button
          type="button"
          className="btn primary"
          onClick={() => setStartDateOpen(true)}
          disabled={!isTelegram}
        >
          Set start date
        </button>
        <button
          type="button"
          className="btn secondary"
          onClick={() => setResetOpen(true)}
          disabled={!isTelegram}
        >
          Reset streak
        </button>
      </div>

      <SetStartDateModal
        open={startDateOpen}
        value={startDateValue}
        onChange={setStartDateValue}
        onClose={() => setStartDateOpen(false)}
        onSave={() => void handleSaveStartDate()}
        saving={saving}
      />

      <ResetConfirmModal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={() => void handleReset()}
        saving={saving}
      />

      {isTelegram && (
        <button type="button" className="link-btn" onClick={() => void refreshStreak()}>
          Refresh
        </button>
      )}
    </div>
  );
}
