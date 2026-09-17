// World XP structure:
//   5 regular exercises  × 10 XP = 50 XP
//   1 identifyError       × 10 XP = 10 XP
//   Total per world              = 60 XP
//
// 80% unlock threshold = 48 XP = completing ~5 exercises.
const BASE_XP = 100;
const GROWTH  = 0;
/** Cumulative XP required to REACH the start of `level` (level 1 = 0 XP). */
export function xpToReachLevel(level) {
  if (level <= 1) return 0;
  let total = 0;
  for (let l = 2; l <= level; l += 1) {
    total += BASE_XP + GROWTH * (l - 1);
  }
  return total;
}

export function getLevelFromXP(totalXP) {
  let level = 1;
  while (xpToReachLevel(level + 1) <= totalXP) level += 1;
  return level;
}

/** Everything the dashboard needs to render the XP bar + next-level card. */
export function getLevelProgress(totalXP) {
  const level = getLevelFromXP(totalXP);
  const floor = xpToReachLevel(level);
  const ceiling = xpToReachLevel(level + 1);
  const xpIntoLevel = totalXP - floor;
  const xpForThisLevel = ceiling - floor;
  const xpRemaining = Math.max(0, ceiling - totalXP);
  const percent = xpForThisLevel > 0
    ? Math.min(100, Math.round((xpIntoLevel / xpForThisLevel) * 100))
    : 100;
  return { level, xpIntoLevel, xpForThisLevel, xpRemaining, floor, ceiling, percent };
}

// All exercise types: 10 XP each
// Quests: 20 XP (timed, multi-blank — worth more than a single exercise)
export const EXERCISE_XP = {
  multipleChoice: 10,
  trueFalse:      10,
  fillInBlank:    10,
  dragDropMatch:  10,
  orderTheCode:   10,
  identifyError:  10,
  quest:          20,
};

export const EXERCISE_LABELS = {
  multipleChoice: 'Multiple Choice',
  trueFalse: 'True or False',
  fillInBlank: 'Fill in the Blank',
  dragDropMatch: 'Drag & Drop Matching',
  orderTheCode: 'Order the Code',
  identifyError: 'Identify the Error',
};

export function buildNextLevelPlan(xpRemaining, availableExercises = []) {
  if (xpRemaining <= 0) return { plan: [], fullyCovered: true, shortBy: 0 };

  const byType = {};
  availableExercises.forEach((ex) => {
    if (!byType[ex.type]) byType[ex.type] = [];
    byType[ex.type].push(ex);
  });

  const typesByReward = Object.keys(byType).sort(
    (a, b) => (EXERCISE_XP[b] || 0) - (EXERCISE_XP[a] || 0)
  );

  let remaining = xpRemaining;
  const plan = [];
  typesByReward.forEach((type) => {
    if (remaining <= 0) return;
    const xpEach = EXERCISE_XP[type] || 0;
    if (xpEach <= 0) return;
    const items = byType[type];
    const countNeeded = Math.min(items.length, Math.ceil(remaining / xpEach));
    if (countNeeded > 0) {
      plan.push({ type, count: countNeeded, xpEach, xpTotal: countNeeded * xpEach });
      remaining -= countNeeded * xpEach;
    }
  });

  return { plan, fullyCovered: remaining <= 0, shortBy: Math.max(0, remaining) };
}