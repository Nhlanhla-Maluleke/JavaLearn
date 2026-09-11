import { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { useTimer } from '../../hooks/useTimer';
import { useHintEngine } from '../../hooks/useHintEngine';
import { EXERCISE_XP, EXERCISE_LABELS } from '../../utils/levelUtils';
import ExerciseShell from './ExerciseShell';
import ExerciseResult from './ExerciseResult';

import MultipleChoice, { isMultipleChoiceCorrect } from './types/MultipleChoice';
import TrueFalse, { isTrueFalseCorrect } from './types/TrueFalse';
import FillInBlank, { isFillInBlankCorrect } from './types/FillInBlank';
import DragDropMatch, { isDragDropMatchCorrect } from './types/DragDropMatch';
import OrderTheCode, { isOrderTheCodeCorrect } from './types/OrderTheCode';
import IdentifyError, { isIdentifyErrorCorrect } from './types/IdentifyError';

const TYPE_COMPONENTS = {
  multipleChoice: MultipleChoice,
  trueFalse: TrueFalse,
  fillInBlank: FillInBlank,
  dragDropMatch: DragDropMatch,
  orderTheCode: OrderTheCode,
  identifyError: IdentifyError,
};

const VALIDATORS = {
  multipleChoice: isMultipleChoiceCorrect,
  trueFalse: isTrueFalseCorrect,
  fillInBlank: isFillInBlankCorrect,
  dragDropMatch: isDragDropMatchCorrect,
  orderTheCode: isOrderTheCodeCorrect,
  identifyError: isIdentifyErrorCorrect,
};

/** Turns a value into a plain string for the hint engine to scan. */
function valueToCodeString(exercise, value) {
  if (exercise.type === 'fillInBlank') return value || '';
  if (exercise.type === 'dragDropMatch') {
    return Object.entries(value || {})
      .map(([left, right]) => `${left} = ${right}`)
      .join('\n');
  }
  return '';
}

/**
 * @param {Array} exercises
 * @param {(summary: {xpEarned:number, correctCount:number, total:number, completedIds:string[]}) => void} onComplete
 * @param {() => void} onClose
 * @param {Set<string>} [alreadyCompletedIds] - prevents re-earning XP on repeat attempts (anti-farming)
 * @param {number} [streakDays]
 */
export default function ExerciseEngine({
  exercises,
  onComplete,
  onClose,
  alreadyCompletedIds = new Set(),
  streakDays = 0,
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [hint, setHint] = useState(null);
  const [xpEarned, setXpEarned] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [newlyCompleted, setNewlyCompleted] = useState(new Set());
  const [finished, setFinished] = useState(false);
  // Ensures a run's progress is reported exactly once.
  const committedRef = useRef(false);

  const { getHint } = useHintEngine();
  const exercise = exercises[index];
  const isTimed = exercise?.type === 'identifyError';

  const handleExpire = useCallback(() => {
    if (!feedback) submit(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedback]);

  const timer = useTimer(exercise?.timeLimitSeconds || 30, handleExpire);

  useEffect(() => {
    if (!isTimed) return;
    timer.reset(exercise.timeLimitSeconds || 30);
    timer.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  if (!exercise) return null;

  const value = answers[exercise.id];
  const setValue = (next) => setAnswers((prev) => ({ ...prev, [exercise.id]: next }));

  const canSubmit =
    value !== undefined && value !== null && !(exercise.type === 'dragDropMatch' && Object.keys(value || {}).length === 0);

  function submit(forcedValue) {
    if (isTimed) timer.pause();
    const finalValue = forcedValue !== undefined ? forcedValue : value;
    const validator = VALIDATORS[exercise.type];
    const correct = validator(exercise, finalValue);

    const alreadyDone = alreadyCompletedIds.has(exercise.id) || newlyCompleted.has(exercise.id);
    const xpValue = EXERCISE_XP[exercise.type] || 0;
    const xpAwarded = correct && !alreadyDone ? xpValue : 0;

    if (xpAwarded > 0) {
      setXpEarned((x) => x + xpAwarded);
      setNewlyCompleted((prev) => new Set(prev).add(exercise.id));
    }
    if (correct) setCorrectCount((c) => c + 1);

    setFeedback({
      correct,
      message: correct
        ? alreadyDone
          ? "Correct! (Already earned XP for this one — great for practice.)"
          : `Correct! +${xpValue} XP`
        : "Not quite — review the highlighted answer above.",
    });
  }

  function handleRequestHint() {
    const codeString = valueToCodeString(exercise, value);
    setHint(getHint(codeString, { fallbackHint: exercise.hint }));
  }

  /**
   * Banks everything cleared so far. Called both when finishing the set
   * and when leaving early — a student who does 3 of 6 exercises and
   * closes keeps that XP rather than losing the work. Guarded so the
   * finish-then-close path can't report the same run twice.
   */
  function commitProgress() {
    if (committedRef.current) return;
    committedRef.current = true;
    onComplete?.({
      xpEarned,
      correctCount,
      total: exercises.length,
      completedIds: Array.from(newlyCompleted),
    });
  }

  function handleClose() {
    commitProgress();
    onClose?.();
  }

  function handleNext() {
    if (index + 1 >= exercises.length) {
      setFinished(true);
      commitProgress();
      return;
    }
    setIndex((i) => i + 1);
    setFeedback(null);
    setHint(null);
  }

  if (finished) {
    return (
      <ExerciseResult
        xpEarned={xpEarned}
        correctCount={correctCount}
        total={exercises.length}
        streakDays={streakDays}
        onClose={handleClose}
      />
    );
  }

  const ExerciseComponent = TYPE_COMPONENTS[exercise.type];

  return (
    <ExerciseShell
      index={index}
      total={exercises.length}
      xpValue={EXERCISE_XP[exercise.type] || 0}
      title={exercise.title || EXERCISE_LABELS[exercise.type] || 'Exercise'}
      timeLeft={isTimed ? timer.secondsLeft : undefined}
      hint={hint}
      onRequestHint={handleRequestHint}
      hintDisabled={!!feedback}
      feedback={feedback}
      canSubmit={canSubmit}
      onSubmit={() => submit()}
      onNext={handleNext}
      onClose={handleClose}
    >
      <ExerciseComponent
        exercise={exercise}
        value={value}
        onChange={setValue}
        locked={!!feedback}
        revealAnswer={!!feedback}
      />
    </ExerciseShell>
  );
}