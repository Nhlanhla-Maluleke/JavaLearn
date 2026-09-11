export const WORLD_UNLOCK_THRESHOLD = 0.8;

/**
 * The next World's number is whatever comes after the LAST world currently
 * in the content library (not a scan for the highest number anywhere in
 * the list) — so it always tracks the true end of the sequence as it
 * actually exists right now, in creation order.
 */
export function getNextWorldNumber(worldTitles = []) {
  if (worldTitles.length === 0) return 1;
  const lastTitle = worldTitles[worldTitles.length - 1];
  const match = lastTitle.match(/World\s+(\d+)/i);
  return match ? parseInt(match[1], 10) + 1 : worldTitles.length + 1;
}

/**
 * Derives unlocked/locked + progress for every world in sequence.
 * World 0 is always unlocked; world N unlocks once world N-1 has earned
 * at least 80% of its total available XP.
 */
export function getWorldStatus(worlds) {
  return worlds.map((world, i) => {
    const prev = worlds[i - 1];
    const unlocked = i === 0 || (prev.earnedXP >= prev.totalXP * WORLD_UNLOCK_THRESHOLD);
    const percent = world.totalXP > 0
      ? Math.min(100, Math.round((world.earnedXP / world.totalXP) * 100))
      : 0;
    const xpToUnlockNext = Math.max(0, Math.ceil(world.totalXP * WORLD_UNLOCK_THRESHOLD) - world.earnedXP);
    return { ...world, unlocked, percent, xpToUnlockNext };
  });
}