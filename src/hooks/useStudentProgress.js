import { useState, useCallback, useMemo, useEffect } from 'react';
import { EXERCISE_XP } from '../utils/levelUtils';
import { WORLD_UNLOCK_THRESHOLD } from '../utils/worldUtils';
import { publishedWorlds } from '../data/worldsData';

/**
 * Single source of truth for what the student has actually done.
 *
 * Persists completed exercise IDs to localStorage so a student picks up
 * exactly where they left off on refresh or next login. New students start
 * with an empty set (level 1, all worlds locked except the first).
 * The storage key is namespaced by username so two accounts on the same
 * browser don't share progress.
 *
 * Only completed exercise IDs are stored — XP, percentages, and unlock
 * states are all derived from that set on every render, so they can never
 * drift out of sync. Anti-farming is automatic: a Set can't hold duplicates.
 */
export function useStudentProgress(username = 'guest') {
  const STORAGE_KEY = `javalearn-progress-${username}`;

  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Persist to localStorage whenever completedIds changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedIds]));
    } catch {
      // localStorage quota exceeded or unavailable — degrade silently.
    }
  }, [completedIds, STORAGE_KEY]);

  const completeExercises = useCallback((ids) => {
    if (!ids?.length) return;
    setCompletedIds((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.add(id));
      return next;
    });
  }, []);

  const worlds = useMemo(() => {
    let previousUnlockedNext = true; // world 1 is always open

    return publishedWorlds.map((world) => {
      const completedInWorld = world.exercises.filter((ex) => completedIds.has(ex.id));
      const earnedXP = completedInWorld.reduce((sum, ex) => sum + (EXERCISE_XP[ex.type] || 0), 0);
      const percent = world.totalXP > 0 ? Math.round((earnedXP / world.totalXP) * 100) : 0;
      const xpToUnlockNext = Math.max(0, Math.ceil(world.totalXP * WORLD_UNLOCK_THRESHOLD) - earnedXP);

      const unlocked = previousUnlockedNext;
      previousUnlockedNext = earnedXP >= world.totalXP * WORLD_UNLOCK_THRESHOLD;

      return {
        ...world,
        earnedXP,
        percent,
        unlocked,
        xpToUnlockNext,
        completedCount: completedInWorld.length,
        exerciseCount: world.exercises.length,
        isComplete: completedInWorld.length === world.exercises.length,
        unlocksNext: previousUnlockedNext,
      };
    });
  }, [completedIds]);

  const totalXP = useMemo(() => worlds.reduce((sum, w) => sum + w.earnedXP, 0), [worlds]);

  const availableExercises = useMemo(
    () =>
      worlds
        .filter((w) => w.unlocked)
        .flatMap((w) => w.exercises.filter((ex) => !completedIds.has(ex.id))),
    [worlds, completedIds]
  );

  const resetProgress = useCallback(() => {
    setCompletedIds(new Set());
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }, [STORAGE_KEY]);

  return { completedIds, completeExercises, worlds, totalXP, availableExercises, resetProgress };
}
