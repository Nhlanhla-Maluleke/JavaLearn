export default function IdentifyError({ exercise, value, onChange, locked, revealAnswer }) {
  return (
    <div>
      <p className="text-[15px] mb-4">{exercise.prompt}</p>
      <div className="rounded-xl border border-[var(--border)] overflow-hidden font-mono-code text-sm">
        {exercise.codeLines.map((line, i) => {
          const isSelected  = value === i;
          const isBuggyLine = i === exercise.buggyLineIndex;

          let rowClasses = 'hover:bg-[var(--bg-hover)]';
          if (revealAnswer) {
            if (isBuggyLine)     rowClasses = 'bg-[var(--success-green-soft)]';
            else if (isSelected) rowClasses = 'bg-[var(--danger-red-soft)]';
          } else if (locked) {
            if (isSelected)      rowClasses = 'bg-[var(--danger-red-soft)]';
          } else if (isSelected) {
            rowClasses = 'bg-[var(--accent-blue-soft)]';
          }

          return (
            <button
              key={i}
              disabled={locked}
              onClick={() => onChange(i)}
              className={`w-full flex gap-3 px-4 py-2 text-left transition-colors ${rowClasses}`}
            >
              <span className="text-[var(--text-secondary)] w-5 shrink-0 select-none">{i + 1}</span>
              <span className="whitespace-pre text-[var(--text-primary)]">{line}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function isIdentifyErrorCorrect(exercise, value) {
  return value === exercise.buggyLineIndex;
}