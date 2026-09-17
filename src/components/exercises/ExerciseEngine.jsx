import { useState, useRef } from 'react';
import { useHintEngine } from '../../hooks/useHintEngine';
import { EXERCISE_XP, EXERCISE_LABELS } from '../../utils/levelUtils';
import ExerciseShell from './ExerciseShell';
import ExerciseResult from './ExerciseResult';

import MultipleChoice,  { isMultipleChoiceCorrect }  from './types/MultipleChoice';
import TrueFalse,       { isTrueFalseCorrect }        from './types/TrueFalse';
import FillInBlank,     { isFillInBlankCorrect }      from './types/FillInBlank';
import DragDropMatch,   { isDragDropMatchCorrect }    from './types/DragDropMatch';
import OrderTheCode,    { isOrderTheCodeCorrect }     from './types/OrderTheCode';
import IdentifyError,   { isIdentifyErrorCorrect }   from './types/IdentifyError';

const TYPE_COMPONENTS = {
  multipleChoice: MultipleChoice,
  trueFalse:      TrueFalse,
  fillInBlank:    FillInBlank,
  dragDropMatch:  DragDropMatch,
  orderTheCode:   OrderTheCode,
  identifyError:  IdentifyError,
};

const VALIDATORS = {
  multipleChoice: isMultipleChoiceCorrect,
  trueFalse:      isTrueFalseCorrect,
  fillInBlank:    isFillInBlankCorrect,
  dragDropMatch:  isDragDropMatchCorrect,
  orderTheCode:   isOrderTheCodeCorrect,
  identifyError:  isIdentifyErrorCorrect,
};

function valueToCodeString(exercise, value) {
  if (exercise.type === 'fillInBlank') return value || '';
  if (exercise.type === 'dragDropMatch') {
    return Object.entries(value || {})
      .map(([left, right]) => `${left} = ${right}`)
      .join('\n');
  }
  return '';
}

export default function ExerciseEngine({
  exercises,
  onComplete,
  onClose,
  alreadyCompletedIds = new Set(),
  streakDays = 0,
}) {
  const [index,            setIndex]            = useState(0);
  const [submittedCorrect, setSubmittedCorrect] = useState(new Set());
  const [wrongCount,       setWrongCount]       = useState({});
  const [draftAnswers,     setDraftAnswers]     = useState({});
  const [justWrong,        setJustWrong]        = useState(null);
  const [hint,             setHint]             = useState(null);
  const [xpEarned,         setXpEarned]         = useState(0);
  const [correctCount,     setCorrectCount]     = useState(0);
  const [newlyCompleted,   setNewlyCompleted]   = useState(new Set());
  const [finished,         setFinished]         = useState(false);
  const committedRef = useRef(false);

  const { getHint } = useHintEngine();
  const exercise = exercises[index];

  if (!exercise) return null;

  const exId      = exercise.id;
  const draft     = draftAnswers[exId];
  const isCorrect = submittedCorrect.has(exId);

  const setDraft = (next) => {
    setJustWrong(null);
    setDraftAnswers((prev) => ({ ...prev, [exId]: next }));
  };

  const canSubmit =
    !isCorrect &&
    draft !== undefined &&
    draft !== null &&
    !(exercise.type === 'dragDropMatch' && Object.keys(draft || {}).length === 0);

  function submitCurrent() {
    const validator = VALIDATORS[exercise.type];
    const correct   = validator(exercise, draft);

    if (correct) {
      setSubmittedCorrect((prev) => new Set(prev).add(exId));
      const alreadyDone = alreadyCompletedIds.has(exId) || newlyCompleted.has(exId);
      if (!alreadyDone) {
        const xpValue = EXERCISE_XP[exercise.type] || 0;
        setXpEarned((x) => x + xpValue);
        setNewlyCompleted((prev) => new Set(prev).add(exId));
      }
      setCorrectCount((c) => c + 1);
      setJustWrong(null);
    } else {
      setWrongCount((prev) => ({ ...prev, [exId]: (prev[exId] || 0) + 1 }));
      setJustWrong(exId);
      // Reset the draft so the student starts fresh immediately
      setDraftAnswers((prev) => ({ ...prev, [exId]: undefined }));
    }
  }

  function handleRequestHint() {
    const codeString = valueToCodeString(exercise, draft);
    setHint(getHint(codeString, { fallbackHint: exercise.hint }));
  }

  function goTo(i) {
    if (i < 0 || i >= exercises.length) return;
    setIndex(i);
    setHint(null);
    setJustWrong(null);
  }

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

  function handleClose()  { commitProgress(); onClose?.(); }
  function handleFinish() { setFinished(true); commitProgress(); }

  let feedback = null;
  if (isCorrect) {
    const alreadyDone = alreadyCompletedIds.has(exId);
    feedback = {
      correct: true,
      message: alreadyDone
        ? 'Correct! (Already earned XP — great practice.)'
        : `Correct! +${EXERCISE_XP[exercise.type] || 0} XP`,
    };
  } else if (justWrong === exId) {
    feedback = { correct: false, message: 'Not correct — try again!' };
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

  const dotStatuses = exercises.map((ex) => {
    if (submittedCorrect.has(ex.id))       return 'correct';
    if ((wrongCount[ex.id] || 0) > 0)      return 'wrong';
    return 'unanswered';
  });

  return (
    <ExerciseShell
      index={index}
      total={exercises.length}
      dotStatuses={dotStatuses}
      xpValue={EXERCISE_XP[exercise.type] || 0}
      title={exercise.title || EXERCISE_LABELS[exercise.type] || 'Exercise'}
      hint={hint}
      onRequestHint={handleRequestHint}
      feedback={feedback}
      canSubmit={canSubmit}
      onSubmit={submitCurrent}
      onBack={index > 0 ? () => goTo(index - 1) : null}
      onNext={index < exercises.length - 1 ? () => goTo(index + 1) : null}
      onFinish={handleFinish}
      onGoTo={goTo}
      onClose={handleClose}
    >
      <ExerciseComponent
        exercise={exercise}
        value={draft}
        onChange={setDraft}
        locked={isCorrect}
        revealAnswer={false}
        wasWrong={justWrong === exId}
      />
    </ExerciseShell>
  );
}