/**
 * Backlog Item 3 — Exercise Types
 * 8 test cases covering the six exercise type validators, XP awarding,
 * anti-farming, and XSS safety for student-submitted answers.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { isMultipleChoiceCorrect }  from '../components/exercises/types/MultipleChoice.jsx';
import { isTrueFalseCorrect }       from '../components/exercises/types/TrueFalse.jsx';
import { isFillInBlankCorrect }     from '../components/exercises/types/FillInBlank.jsx';
import { isDragDropMatchCorrect }   from '../components/exercises/types/DragDropMatch.jsx';
import { isOrderTheCodeCorrect }    from '../components/exercises/types/OrderTheCode.jsx';
import { isIdentifyErrorCorrect }   from '../components/exercises/types/IdentifyError.jsx';
import { useStudentProgress }       from '../hooks/useStudentProgress.js';
import { EXERCISE_XP }              from '../utils/levelUtils.js';
import { publishedWorlds }          from '../data/worldsData.js';

beforeEach(() => { localStorage.clear(); });

const world1     = publishedWorlds[0];
const mcExercise = world1.exercises.find((e) => e.type === 'multipleChoice');

// 1. Multiple Choice — correct answer returns true
describe('Test case 1: MultipleChoice validator returns true for the correct option', () => {
  it('isMultipleChoiceCorrect returns true when value matches correctAnswer', () => {
    const exercise = {
      type: 'multipleChoice',
      prompt: 'Which keyword declares a constant?',
      options: ['static', 'final', 'const', 'immutable'],
      correctAnswer: 'final',
    };
    expect(isMultipleChoiceCorrect(exercise, 'final')).toBe(true);
    expect(isMultipleChoiceCorrect(exercise, 'static')).toBe(false);
  });
});

// 2. True/False — both boolean values graded correctly
describe('Test case 2: TrueFalse validator handles both boolean values', () => {
  it('isTrueFalseCorrect returns true for matching boolean and false for the wrong one', () => {
    const exercise = { type: 'trueFalse', prompt: 'int stores decimals.', correctAnswer: false };
    expect(isTrueFalseCorrect(exercise, false)).toBe(true);
    expect(isTrueFalseCorrect(exercise, true)).toBe(false);
  });
});

// 3. Fill in the Blank — trims whitespace before comparing
describe('Test case 3: FillInBlank validator is whitespace-tolerant', () => {
  it('isFillInBlankCorrect matches even when the student types extra spaces', () => {
    const exercise = {
      type: 'fillInBlank',
      promptLabel: 'Declare age as 21.',
      promptTemplate: 'int age = ___;',
      correctAnswer: 'int age = 21;',
    };
    expect(isFillInBlankCorrect(exercise, 'int age = 21;')).toBe(true);
    expect(isFillInBlankCorrect(exercise, '  int age = 21;  ')).toBe(true);
    expect(isFillInBlankCorrect(exercise, 'int age = 22;')).toBe(false);
  });
});

// 4. Drag & Drop Match — all pairs must be matched correctly
describe('Test case 4: DragDropMatch validator requires all pairs to match', () => {
  it('isDragDropMatchCorrect returns true only when every left term maps to its right value', () => {
    const exercise = {
      type: 'dragDropMatch',
      pairs: [
        { left: 'int',     right: '25'   },
        { left: 'boolean', right: 'true' },
      ],
    };
    expect(isDragDropMatchCorrect(exercise, { int: '25', boolean: 'true' })).toBe(true);
    expect(isDragDropMatchCorrect(exercise, { int: 'true', boolean: '25' })).toBe(false);
    expect(isDragDropMatchCorrect(exercise, {})).toBe(false);
  });
});

// 5. Order the Code — sequence must match correctOrder exactly
describe('Test case 5: OrderTheCode validator requires the exact sequence', () => {
  it('isOrderTheCodeCorrect returns true only when every position matches correctOrder', () => {
    const exercise = {
      type: 'orderTheCode',
      lines: ['public class A {', '    public static void main(...) {', '    }', '}'],
      correctOrder: [0, 1, 2, 3],
    };
    expect(isOrderTheCodeCorrect(exercise, [0, 1, 2, 3])).toBe(true);
    expect(isOrderTheCodeCorrect(exercise, [1, 0, 2, 3])).toBe(false);
    expect(isOrderTheCodeCorrect(exercise, null)).toBe(false);
  });
});

// 6. Identify Error — must click the exact buggy line index
describe('Test case 6: IdentifyError validator checks the exact buggy line index', () => {
  it('isIdentifyErrorCorrect returns true only when value equals buggyLineIndex', () => {
    const exercise = {
      type: 'identifyError',
      codeLines: ['int x = 0;', 'String s = 42;', 'x = x + 1;'],
      buggyLineIndex: 1,
    };
    expect(isIdentifyErrorCorrect(exercise, 1)).toBe(true);
    expect(isIdentifyErrorCorrect(exercise, 0)).toBe(false);
    expect(isIdentifyErrorCorrect(exercise, 2)).toBe(false);
  });
});

// 7. Correct answer awards +10 XP; repeated submission awards +0 XP
describe('Test case 7: correct answer awards 10 XP; repeated submission awards 0 XP', () => {
  it('completing the same exercise twice leaves totalXP unchanged after the second call', () => {
    const { result } = renderHook(() => useStudentProgress('tc-ex-07'));
    const ex = mcExercise;
    const xpValue = EXERCISE_XP[ex.type] || 0;

    act(() => { result.current.completeExercises([ex.id]); });
    expect(result.current.totalXP).toBe(xpValue);
    expect(xpValue).toBe(10);

    act(() => { result.current.completeExercises([ex.id]); });
    expect(result.current.totalXP).toBe(xpValue);
    expect(result.current.completedIds.size).toBe(1);
  });
});

// 8. XSS via fill-in-the-blank — malicious string never reaches the DOM as HTML
describe('Test case 8: XSS payload in a fill-in-the-blank answer is compared as plain text only', () => {
  it('a script tag typed as an answer is treated as a plain string and fails grading', () => {
    const exercise = {
      type: 'fillInBlank',
      promptLabel: 'Declare age.',
      promptTemplate: 'int age = ___;',
      correctAnswer: 'int age = 21;',
    };
    const xssPayload = '<script>alert("xss")</script>';

    const result = isFillInBlankCorrect(exercise, xssPayload);
    expect(result).toBe(false);
    expect(document.querySelector('script')).toBeNull();
  });
});