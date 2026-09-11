import { useMemo } from 'react';
import { getLevelProgress, buildNextLevelPlan } from '../utils/levelUtils';

/**
 * @param {{ totalXP: number }} student
 * @param {Array} availableExercises - unattempted exercises in unlocked worlds,
 *   used to build the concrete "what's missing" plan.
 */
export function useXP(student, availableExercises = []) {
  return useMemo(() => {
    const progress = getLevelProgress(student.totalXP);
    const { plan, fullyCovered, shortBy } = buildNextLevelPlan(
      progress.xpRemaining,
      availableExercises
    );
    return { ...progress, plan, fullyCovered, shortBy };
  }, [student.totalXP, availableExercises]);
}
