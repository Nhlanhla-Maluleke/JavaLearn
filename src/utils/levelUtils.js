// World XP structure:
//   5 regular exercises  × 16 XP = 80 XP
//   1 identifyError       × 20 XP = 20 XP
//   Total per world              = 100 XP  → 1 completed world = 1 level-up
//
// 80% unlock threshold = 80 XP = exactly completing the 5 regular exercises.
// The identifyError challenge is the bonus — worth more than any individual
// regular exercise, and completing it fills the world to 100%.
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

// Regular exercises:  16 XP each × 5 = 80 XP  → exactly the 80% threshold
// identifyError:      20 XP      × 1 = 20 XP  → the challenge bonus
// World total:                         100 XP  → 1 world = 1 level-up
export const EXERCISE_XP = {
  multipleChoice: 16,
  trueFalse:      16,
  fillInBlank:    16,
  dragDropMatch:  16,
  orderTheCode:   16,
  identifyError:  20,
};

export const EXERCISE_LABELS = {
  multipleChoice: 'Multiple Choice',
  trueFalse: 'True or False',
  fillInBlank: 'Fill in the Blank',
  dragDropMatch: 'Drag & Drop Matching',
  orderTheCode: 'Order the Code',
  identifyError: 'Identify the Error',
};

/**
 * Turns "you need 47 more XP" into a concrete, doable plan drawn from the
 * exercises the student actually has left to attempt — e.g. "3 Quizzes +
 * 1 Identify the Error". Greedy by largest reward first so the plan stays
 * short; falls back to whatever is available if it can't fully cover the
 * gap (still useful — shows how close they are).
 */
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
