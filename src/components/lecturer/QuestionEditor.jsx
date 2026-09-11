import { Plus, Trash2 } from 'lucide-react';
import { EXERCISE_LABELS } from '../../utils/levelUtils';


// The 5 general-purpose types selectable from the Exercises tab's dropdown.
// Identify the Error is deliberately excluded — it's the one type the
// dedicated Challenge tab authors exclusively (see hideTypeSelector below).
export const QUESTION_TYPES = [
  'multipleChoice',
  'trueFalse',
  'fillInBlank',
  'dragDropMatch',
  'orderTheCode',
];
const inputClasses =
  'w-full rounded-lg border-2 border-[var(--border-strong)] bg-transparent px-3 py-2 text-sm outline-none focus:border-[var(--accent-blue)] transition-colors';

export function blankQuestionOfType(type) {
  switch (type) {
    case 'trueFalse':
      return { type, prompt: '', correctAnswer: true, hint: '' };
    case 'fillInBlank':
      return { type, promptLabel: '', promptTemplate: '', correctAnswer: '', hint: '' };
    case 'dragDropMatch':
      return {
        type,
        prompt: '',
        pairs: [
          { left: '', right: '' },
          { left: '', right: '' },
        ],
        hint: '',
      };
    case 'orderTheCode':
      return { type, prompt: '', lines: ['', ''], hint: '' };
    case 'identifyError':
      return {
        type,
        prompt: 'Click the line that contains the bug.',
        timeLimitSeconds: 30,
        codeLines: ['', ''],
        buggyLineIndex: 0,
        hint: '',
      };
    case 'multipleChoice':
    default:
      return { type: 'multipleChoice', prompt: '', options: ['', '', '', ''], correctIndex: 0, hint: '' };
  }
}

export default function QuestionEditor({ question: q, index, onChange, onRemove, removable, hideTypeSelector = false }) {
  const set = (patch) => onChange({ ...q, ...patch });
  const setOption = (i, value) => set({ options: q.options.map((o, idx) => (idx === i ? value : o)) });
  const setPair = (i, side, value) =>
    set({ pairs: q.pairs.map((p, idx) => (idx === i ? { ...p, [side]: value } : p)) });
  const addPair = () => set({ pairs: [...q.pairs, { left: '', right: '' }] });
  const removePair = (i) => set({ pairs: q.pairs.filter((_, idx) => idx !== i) });
  const setLine = (i, value) => set({ lines: q.lines.map((l, idx) => (idx === i ? value : l)) });
  const addLine = () => set({ lines: [...q.lines, ''] });
  const removeLine = (i) => set({ lines: q.lines.filter((_, idx) => idx !== i) });
  const setCodeLine = (i, value) => set({ codeLines: q.codeLines.map((l, idx) => (idx === i ? value : l)) });
  const addCodeLine = () => set({ codeLines: [...q.codeLines, ''] });
  const removeCodeLine = (i) => {
    set({
      codeLines: q.codeLines.filter((_, idx) => idx !== i),
      buggyLineIndex: q.buggyLineIndex >= i && q.buggyLineIndex > 0 ? q.buggyLineIndex - 1 : q.buggyLineIndex,
    });
  };

    return (
    <div className="rounded-xl border border-[var(--border)] p-3.5">
      {!hideTypeSelector && (
        <div className="flex items-center justify-between mb-2.5 gap-2">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">Question {index + 1}</span>
          <div className="flex items-center gap-2">
            <select
              className="text-xs font-medium rounded-lg border border-[var(--border-strong)] bg-transparent px-2 py-1"
              value={q.type}
              onChange={(e) => onChange(blankQuestionOfType(e.target.value))}
            >
              {QUESTION_TYPES.map((t) => (
                <option key={t} value={t}>
                  {EXERCISE_LABELS[t]}
                </option>
              ))}
            </select>
            {removable && (
              <button
                type="button"
                onClick={onRemove}
                aria-label={`Remove question ${index + 1}`}
                className="text-[var(--text-secondary)] hover:text-[var(--danger-red)]"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      )}

      {q.type !== 'fillInBlank' && (
        <input
          className={`${inputClasses} mb-2`}
          placeholder="Question prompt"
          value={q.prompt}
          onChange={(e) => set({ prompt: e.target.value })}
        />
      )}

      {q.type === 'multipleChoice' && (
        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt, i) => (
            <label key={i} className="flex items-center gap-1.5">
              <input
                type="radio"
                name={`mc-correct-${index}`}
                checked={q.correctIndex === i}
                onChange={() => set({ correctIndex: i })}
              />
              <input
                className={inputClasses}
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => setOption(i, e.target.value)}
              />
            </label>
          ))}
        </div>
      )}

      {q.type === 'trueFalse' && (
        <div className="flex gap-3">
          {[true, false].map((val) => (
            <label key={String(val)} className="flex items-center gap-1.5 text-sm">
              <input
                type="radio"
                name={`tf-correct-${index}`}
                checked={q.correctAnswer === val}
                onChange={() => set({ correctAnswer: val })}
              />
              {val ? 'True' : 'False'}
            </label>
          ))}
        </div>
      )}

      {q.type === 'fillInBlank' && (
        <div className="flex flex-col gap-2">
          <input
            className={inputClasses}
            placeholder="Instruction, e.g. Declare an int called age set to 21"
            value={q.promptLabel}
            onChange={(e) => set({ promptLabel: e.target.value })}
          />
          <input
            className={`${inputClasses} font-mono-code`}
            placeholder="Template shown to students, e.g. int age = ___;"
            value={q.promptTemplate}
            onChange={(e) => set({ promptTemplate: e.target.value })}
          />
          <input
            className={`${inputClasses} font-mono-code`}
            placeholder="Correct full line, e.g. int age = 21;"
            value={q.correctAnswer}
            onChange={(e) => set({ correctAnswer: e.target.value })}
          />
        </div>
      )}

      {q.type === 'dragDropMatch' && (
        <div className="flex flex-col gap-1.5">
          {q.pairs.map((p, i) => (
            <div key={i} className="flex gap-1.5 items-center">
              <input
                className={inputClasses}
                placeholder="Left, e.g. int"
                value={p.left}
                onChange={(e) => setPair(i, 'left', e.target.value)}
              />
              <input
                className={inputClasses}
                placeholder="Right, e.g. 25"
                value={p.right}
                onChange={(e) => setPair(i, 'right', e.target.value)}
              />
              {q.pairs.length > 2 && (
                <button
                  type="button"
                  onClick={() => removePair(i)}
                  aria-label={`Remove pair ${i + 1}`}
                  className="text-[var(--text-secondary)] hover:text-[var(--danger-red)] shrink-0"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addPair}
            className="self-start text-xs font-semibold text-[var(--accent-blue)] flex items-center gap-1 mt-0.5"
          >
            <Plus size={13} /> Add pair
          </button>
        </div>
      )}

      {q.type === 'orderTheCode' && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-[var(--text-secondary)] -mt-1 mb-0.5">
            Type each line in its correct order — students see it shuffled.
          </p>
          {q.lines.map((line, i) => (
            <div key={i} className="flex gap-1.5 items-center">
              <span className="text-xs text-[var(--text-secondary)] w-4 shrink-0">{i + 1}.</span>
              <input
                className={`${inputClasses} font-mono-code`}
                placeholder="Line of code"
                value={line}
                onChange={(e) => setLine(i, e.target.value)}
              />
              {q.lines.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeLine(i)}
                  aria-label={`Remove line ${i + 1}`}
                  className="text-[var(--text-secondary)] hover:text-[var(--danger-red)] shrink-0"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addLine}
            className="self-start text-xs font-semibold text-[var(--accent-blue)] flex items-center gap-1 mt-0.5"
          >
            <Plus size={13} /> Add line
          </button>
        </div>
      )}

      {q.type === 'identifyError' && (
        <div className="flex flex-col gap-2.5">
          <label className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
            Time limit (seconds)
            <input
              type="number"
              min={5}
              className={`${inputClasses} w-24`}
              value={q.timeLimitSeconds}
              onChange={(e) => set({ timeLimitSeconds: Number(e.target.value) || 0 })}
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <p className="text-xs text-[var(--text-secondary)]">Click the radio next to the buggy line.</p>
            {q.codeLines.map((line, i) => (
              <div key={i} className="flex gap-1.5 items-center">
                <input
                  type="radio"
                  name={`buggy-line-${index}`}
                  checked={q.buggyLineIndex === i}
                  onChange={() => set({ buggyLineIndex: i })}
                  aria-label={`Line ${i + 1} is the buggy line`}
                />
                <span className="text-xs text-[var(--text-secondary)] w-4 shrink-0">{i + 1}.</span>
                <input
                  className={`${inputClasses} font-mono-code`}
                  placeholder="Line of code"
                  value={line}
                  onChange={(e) => setCodeLine(i, e.target.value)}
                />
                {q.codeLines.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeCodeLine(i)}
                    aria-label={`Remove line ${i + 1}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--danger-red)] shrink-0"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addCodeLine}
              className="self-start text-xs font-semibold text-[var(--accent-blue)] flex items-center gap-1 mt-0.5"
            >
              <Plus size={13} /> Add line
            </button>
          </div>
        </div>
      )}

      <input
        className={`${inputClasses} mt-2.5`}
        placeholder="Hint shown if a student gets stuck (optional)"
        value={q.hint || ''}
        onChange={(e) => set({ hint: e.target.value })}
      />
    </div>
  );
}