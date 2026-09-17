export default function FillInBlank({ exercise, value, onChange, locked, revealAnswer }) {
  const correct = (value?.trim() ?? '') === exercise.correctAnswer.trim();

  return (
    <div>
      <p className="text-[15px] mb-2">{exercise.promptLabel}</p>
      <p className="font-mono-code text-sm text-[var(--text-secondary)] bg-[var(--bg-sunken)] rounded-lg px-3 py-2 mb-3 inline-block">
        {exercise.promptTemplate}
      </p>

      <input
        type="text"
        value={value || ''}
        disabled={locked}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type the full line of code…"
        spellCheck={false}
        className={`w-full font-mono-code text-sm rounded-xl border-2 px-4 py-3 bg-transparent outline-none transition-colors ${
          locked
            ? correct
              ? 'border-[var(--success-green)] bg-[var(--success-green-soft)]'
              : 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]'
            : 'border-[var(--border-strong)] focus:border-[var(--accent-blue)]'
        }`}
      />

      {/* Correct answer revealed only after "Show answer" is pressed */}
      {revealAnswer && !correct && (
        <p className="text-xs text-[var(--text-secondary)] mt-2">
          Correct answer:{' '}
          <span className="font-mono-code text-[var(--text-primary)]">{exercise.correctAnswer}</span>
        </p>
      )}
    </div>
  );
}

export function isFillInBlankCorrect(exercise, value) {
  return (value || '').trim() === exercise.correctAnswer.trim();
}