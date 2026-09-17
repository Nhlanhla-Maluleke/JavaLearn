import { Plus, Trash2, Check } from 'lucide-react';
import { EXERCISE_LABELS } from '../../utils/levelUtils';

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
      return { type, prompt: '', pairs: [{ left: '', right: '' }, { left: '', right: '' }], hint: '' };
    case 'orderTheCode':
      return { type, prompt: '', lines: ['', ''], hint: '' };
    case 'identifyError':
      return { type, prompt: 'Click the line that contains the bug.', timeLimitSeconds: 30, codeLines: ['', ''], buggyLineIndex: 0, hint: '' };
    case 'multipleChoice':
    default:
      return { type: 'multipleChoice', prompt: '', options: ['', '', '', ''], correctIndex: 0, hint: '' };
  }
}

export default function QuestionEditor({ question: q, index, onChange, onRemove, removable, hideTypeSelector = false }) {
  const set         = (patch) => onChange({ ...q, ...patch });
  const setOption   = (i, value) => set({ options: q.options.map((o, idx) => (idx === i ? value : o)) });
  const setPair     = (i, side, value) => set({ pairs: q.pairs.map((p, idx) => (idx === i ? { ...p, [side]: value } : p)) });
  const addPair     = () => set({ pairs: [...q.pairs, { left: '', right: '' }] });
  const removePair  = (i) => set({ pairs: q.pairs.filter((_, idx) => idx !== i) });
  const setLine     = (i, value) => set({ lines: q.lines.map((l, idx) => (idx === i ? value : l)) });
  const addLine     = () => set({ lines: [...q.lines, ''] });
  const removeLine  = (i) => set({ lines: q.lines.filter((_, idx) => idx !== i) });
  const setCodeLine    = (i, value) => set({ codeLines: q.codeLines.map((l, idx) => (idx === i ? value : l)) });
  const addCodeLine    = () => set({ codeLines: [...q.codeLines, ''] });
  const removeCodeLine = (i) => set({
    codeLines: q.codeLines.filter((_, idx) => idx !== i),
    buggyLineIndex: q.buggyLineIndex >= i && q.buggyLineIndex > 0 ? q.buggyLineIndex - 1 : q.buggyLineIndex,
  });

  return (
    <div className="rounded-xl border border-[var(--border)] p-3.5 flex flex-col gap-3">

      {/* Header */}
      {(!hideTypeSelector || removable) && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            {hideTypeSelector ? 'Challenge' : `Question ${index + 1}`}
          </span>
          <div className="flex items-center gap-2">
            {!hideTypeSelector && (
              <select
                className="text-xs font-medium rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] px-2 py-1"
                value={q.type}
                onChange={(e) => onChange(blankQuestionOfType(e.target.value))}
              >
                {QUESTION_TYPES.map((t) => (
                  <option key={t} value={t}>{EXERCISE_LABELS[t]}</option>
                ))}
              </select>
            )}
            {removable && (
              <button type="button" onClick={onRemove} aria-label={`Remove question ${index + 1}`}
                className="text-[var(--text-secondary)] hover:text-[var(--danger-red)]">
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Prompt */}
      {q.type !== 'fillInBlank' && (
        <input
          className={inputClasses}
          placeholder="Question prompt — what should the student read?"
          value={q.prompt}
          onChange={(e) => set({ prompt: e.target.value })}
        />
      )}

      {/* ── MULTIPLE CHOICE
          Green square button per option. Click to mark correct.
          Correct option input also turns green-bordered.              */}
      {q.type === 'multipleChoice' && (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-[var(--text-secondary)]">
            Click the green square next to an option to mark it as the correct answer.
          </p>
          {q.options.map((opt, i) => {
            const isCorrect = q.correctIndex === i;
            return (
              <div key={i} className="flex gap-2 items-center">
                <button
                  type="button"
                  onClick={() => set({ correctIndex: i })}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border-2 transition-all ${
                    isCorrect
                      ? 'bg-[var(--success-green)] border-[var(--success-green)]'
                      : 'border-[var(--border-strong)] hover:border-[var(--success-green)] bg-transparent'
                  }`}
                  aria-label={`Mark option ${i + 1} as correct`}
                  title="Click to mark as correct answer"
                >
                  {isCorrect && <Check size={14} className="text-white" />}
                </button>
                <input
                  className={`${inputClasses} ${isCorrect ? 'border-[var(--success-green)] bg-[var(--success-green-soft)]' : ''}`}
                  placeholder={`Option ${i + 1}`}
                  value={opt}
                  onChange={(e) => setOption(i, e.target.value)}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* ── TRUE / FALSE
          Two large blocks. Click one to select it as correct.         */}
      {q.type === 'trueFalse' && (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-[var(--text-secondary)]">
            Click True or False to select the correct answer.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[true, false].map((val) => {
              const isCorrect = q.correctAnswer === val;
              return (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => set({ correctAnswer: val })}
                  className={`flex items-center justify-center gap-2 py-4 rounded-xl border-2 font-bold text-sm transition-all ${
                    isCorrect
                      ? 'bg-[var(--success-green-soft)] border-[var(--success-green)] text-[var(--success-green)]'
                      : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--success-green)]'
                  }`}
                >
                  {isCorrect && <Check size={15} />}
                  {val ? 'True' : 'False'}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── FILL IN THE BLANK */}
      {q.type === 'fillInBlank' && (
        <div className="flex flex-col gap-2">
          <input className={inputClasses}
            placeholder="Instruction, e.g. Declare an int called age set to 21"
            value={q.promptLabel} onChange={(e) => set({ promptLabel: e.target.value })} />
          <input className={`${inputClasses} font-mono-code`}
            placeholder="Template shown to student, e.g. int age = ___;"
            value={q.promptTemplate} onChange={(e) => set({ promptTemplate: e.target.value })} />
          <div>
            <p className="text-xs text-[var(--text-secondary)] mb-1">Correct answer</p>
            <input
              className={`${inputClasses} font-mono-code border-[var(--success-green)] bg-[var(--success-green-soft)]`}
              placeholder="Full correct line, e.g. int age = 21;"
              value={q.correctAnswer} onChange={(e) => set({ correctAnswer: e.target.value })} />
          </div>
        </div>
      )}

      {/* ── DRAG & DROP MATCH */}
      {q.type === 'dragDropMatch' && (
        <div className="flex flex-col gap-1.5">
          {q.pairs.map((p, i) => (
            <div key={i} className="flex gap-1.5 items-center">
              <input className={inputClasses} placeholder="Left, e.g. int"
                value={p.left} onChange={(e) => setPair(i, 'left', e.target.value)} />
              <span className="text-[var(--text-secondary)] text-sm shrink-0">→</span>
              <input className={inputClasses} placeholder="Right, e.g. 25"
                value={p.right} onChange={(e) => setPair(i, 'right', e.target.value)} />
              {q.pairs.length > 2 && (
                <button type="button" onClick={() => removePair(i)}
                  className="text-[var(--text-secondary)] hover:text-[var(--danger-red)] shrink-0">
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addPair}
            className="self-start text-xs font-semibold text-[var(--accent-blue)] flex items-center gap-1 mt-0.5">
            <Plus size={13} /> Add pair
          </button>
        </div>
      )}

      {/* ── ORDER THE CODE */}
      {q.type === 'orderTheCode' && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-[var(--text-secondary)] -mt-1 mb-0.5">
            Enter lines in the correct order — students see them shuffled.
          </p>
          {q.lines.map((line, i) => (
            <div key={i} className="flex gap-1.5 items-center">
              <span className="text-xs text-[var(--text-secondary)] w-4 shrink-0">{i + 1}.</span>
              <input className={`${inputClasses} font-mono-code`} placeholder="Line of code"
                value={line} onChange={(e) => setLine(i, e.target.value)} />
              {q.lines.length > 2 && (
                <button type="button" onClick={() => removeLine(i)}
                  className="text-[var(--text-secondary)] hover:text-[var(--danger-red)] shrink-0">
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addLine}
            className="self-start text-xs font-semibold text-[var(--accent-blue)] flex items-center gap-1 mt-0.5">
            <Plus size={13} /> Add line
          </button>
        </div>
      )}

      {/* ── IDENTIFY THE ERROR
          Numbered red square per line. Click the square to mark it
          as buggy — it fills red, the input turns red-bordered.      */}
      {q.type === 'identifyError' && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
            <span>Time limit</span>
            <input type="number" min={5} className={`${inputClasses} w-24`}
              value={q.timeLimitSeconds}
              onChange={(e) => set({ timeLimitSeconds: Number(e.target.value) || 0 })} />
            <span>seconds</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Click the numbered button next to the buggy line — it turns red.
          </p>
          <div className="flex flex-col gap-1.5">
            {q.codeLines.map((line, i) => {
              const isBuggy = q.buggyLineIndex === i;
              return (
                <div key={i} className="flex gap-2 items-center">
                  <button
                    type="button"
                    onClick={() => set({ buggyLineIndex: i })}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 border-2 transition-all ${
                      isBuggy
                        ? 'bg-[var(--danger-red)] border-[var(--danger-red)] text-white'
                        : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--danger-red)] bg-transparent'
                    }`}
                    aria-label={`Mark line ${i + 1} as the buggy line`}
                    title="Click to mark as the buggy line"
                  >
                    {i + 1}
                  </button>
                  <input
                    className={`${inputClasses} font-mono-code ${
                      isBuggy ? 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]' : ''
                    }`}
                    placeholder="Line of code"
                    value={line}
                    onChange={(e) => setCodeLine(i, e.target.value)}
                  />
                  {q.codeLines.length > 2 && (
                    <button type="button" onClick={() => removeCodeLine(i)}
                      className="text-[var(--text-secondary)] hover:text-[var(--danger-red)] shrink-0">
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              );
            })}
            <button type="button" onClick={addCodeLine}
              className="self-start text-xs font-semibold text-[var(--accent-blue)] flex items-center gap-1 mt-0.5">
              <Plus size={13} /> Add line
            </button>
          </div>
        </div>
      )}

      {/* Hint */}
      <input
        className={inputClasses}
        placeholder="Hint shown to students if they get stuck (optional)"
        value={q.hint || ''}
        onChange={(e) => set({ hint: e.target.value })}
      />
    </div>
  );
}