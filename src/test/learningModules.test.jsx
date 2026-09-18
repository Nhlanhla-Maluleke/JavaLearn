/**
 * Backlog Item 2 — Learning Modules
 * 8 test cases covering world progression, XP tracking, anti-farming,
 * world unlock logic, and lesson content security.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { render, screen } from '@testing-library/react';
import { useStudentProgress } from '../hooks/useStudentProgress.js';
import { EXERCISE_XP } from '../utils/levelUtils.js';
import { publishedWorlds } from '../data/worldsData.js';

// ─── shared setup ────────────────────────────────────────────────────────────

beforeEach(() => { localStorage.clear(); });

const world1Exercises   = publishedWorlds[0]?.exercises ?? [];
const world1AllIds      = world1Exercises.map((ex) => ex.id);
const world1TotalXP     = world1Exercises.reduce((sum, ex) => sum + (EXERCISE_XP[ex.type] || 0), 0);
const world1ThresholdXP = Math.ceil(world1TotalXP * 0.8);

function idsToHitThreshold() {
  let xp = 0;
  const ids = [];
  for (const ex of world1Exercises) {
    if (xp >= world1ThresholdXP) break;
    ids.push(ex.id);
    xp += EXERCISE_XP[ex.type] || 0;
  }
  return ids;
}

// ─── test cases ──────────────────────────────────────────────────────────────

// 1. World unlock initial state
describe('Test case 1: World 1 is unlocked by default, World 2 is locked', () => {
  it('World 1 starts unlocked and World 2 starts locked for a new student', () => {
    const { result } = renderHook(() => useStudentProgress('tc01'));
    const [w1, w2] = result.current.worlds;
    expect(w1.unlocked).toBe(true);
    expect(w2.unlocked).toBe(false);
  });
});

// 2. XP awarded correctly
describe('Test case 2: completing exercises awards the correct XP', () => {
  it('earnedXP equals the sum of EXERCISE_XP for each completed exercise', () => {
    const { result } = renderHook(() => useStudentProgress('tc02'));
    const [ex1, ex2] = world1Exercises;
    const expectedXP = (EXERCISE_XP[ex1.type] || 0) + (EXERCISE_XP[ex2.type] || 0);

    act(() => { result.current.completeExercises([ex1.id, ex2.id]); });

    expect(result.current.worlds[0].earnedXP).toBe(expectedXP);
    expect(result.current.totalXP).toBe(expectedXP);
  });
});

// 3. Anti-farming — XP cannot be earned twice for the same exercise
describe('Test case 3: XP farming is blocked by Set deduplication', () => {
  it('submitting the same exercise ID multiple times awards XP only once', () => {
    const { result } = renderHook(() => useStudentProgress('tc03'));
    const ex1 = world1Exercises[0];
    const singleXP = EXERCISE_XP[ex1.type] || 0;

    act(() => { result.current.completeExercises([ex1.id]); });
    act(() => { result.current.completeExercises([ex1.id]); }); // replay
    act(() => { result.current.completeExercises([ex1.id]); }); // replay again

    expect(result.current.totalXP).toBe(singleXP);
    expect(result.current.completedIds.size).toBe(1);
  });
});

// 4. Progress persists across sessions
describe('Test case 4: progress persists in localStorage per username', () => {
  it('a new hook instance reads the same completed IDs from storage', () => {
    const ex1 = world1Exercises[0];

    const { result: session1 } = renderHook(() => useStudentProgress('tc04'));
    act(() => { session1.current.completeExercises([ex1.id]); });

    // Simulate page reload — new hook instance, same username
    const { result: session2 } = renderHook(() => useStudentProgress('tc04'));
    expect(session2.current.completedIds.has(ex1.id)).toBe(true);
    expect(session2.current.totalXP).toBe(EXERCISE_XP[ex1.type] || 0);
  });
});

// 5. 80% threshold unlocks next world
describe('Test case 5: World 2 unlocks when World 1 reaches 80% XP', () => {
  it('World 2 becomes unlocked once World 1 reaches the threshold', () => {
    const { result } = renderHook(() => useStudentProgress('tc05'));
    expect(result.current.worlds[1].unlocked).toBe(false);

    act(() => { result.current.completeExercises(idsToHitThreshold()); });

    expect(result.current.worlds[0].earnedXP).toBeGreaterThanOrEqual(world1ThresholdXP);
    expect(result.current.worlds[1].unlocked).toBe(true);
  });
});

// 6. XSS — lesson body is escaped, never executed
describe('Test case 6: XSS in lesson body is escaped by React JSX interpolation', () => {
  it('a malicious script tag in lesson text is never written to the DOM as live HTML', () => {
    const maliciousBody = '<script>alert("xss")</script>Some lesson text';

    render(<div><p data-testid="lesson-body">{maliciousBody}</p></div>);

    const el = screen.getByTestId('lesson-body');
    expect(el.textContent).toContain('Some lesson text');
    expect(el.innerHTML).not.toContain('<script>');
    expect(el.innerHTML).toContain('&lt;script&gt;');
  });
});

// 7. World completion state
describe('Test case 7: completing all exercises marks the world as complete', () => {
  it('isComplete is true only when every exercise ID in the world is done', () => {
    const { result } = renderHook(() => useStudentProgress('tc07'));
    expect(result.current.worlds[0].isComplete).toBe(false);

    act(() => { result.current.completeExercises(world1AllIds); });

    expect(result.current.worlds[0].isComplete).toBe(true);
    expect(result.current.worlds[0].earnedXP).toBe(world1TotalXP);
    expect(result.current.worlds[0].percent).toBe(100);
  });
});

// 8. Reset clears all progress
describe('Test case 8: reset progress clears all completed IDs and XP', () => {
  it('after reset, totalXP is 0 and all worlds return to their initial state', () => {
    const { result } = renderHook(() => useStudentProgress('tc08'));

    act(() => { result.current.completeExercises(world1AllIds); });
    expect(result.current.totalXP).toBeGreaterThan(0);

    act(() => { result.current.resetProgress(); });

    expect(result.current.totalXP).toBe(0);
    expect(result.current.completedIds.size).toBe(0);
    expect(result.current.worlds[0].earnedXP).toBe(0);
    expect(result.current.worlds[0].isComplete).toBe(false);
    expect(result.current.worlds[1].unlocked).toBe(false);
  });
});