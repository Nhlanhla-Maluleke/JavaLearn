import { Check, X as XIcon, Info } from 'lucide-react';

export default function TrueFalse({ exercise, value, onChange, locked, revealAnswer, wasWrong }) {
  const options = [
    { label: 'True',  val: true,  Icon: Check  },
    { label: 'False', val: false, Icon: XIcon  },
  ];

  return (
    <div>
      <p className="text-[15px] mb-4">{exercise.prompt}</p>

      <div className="grid grid-cols-2 gap-3">
        {options.map(({ label, val, Icon }) => {
          const isSelected   = value === val;
          const isCorrectOpt = val === exercise.correctAnswer;

          let stateClasses = 'border-[var(--border-strong)] hover:border-[var(--accent-blue)]';
          if (revealAnswer) {
            stateClasses = isCorrectOpt
              ? 'border-[var(--success-green)] bg-[var(--success-green-soft)]'
              : isSelected
              ? 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]'
              : 'border-[var(--border)] opacity-50';
          } else if (locked) {
            stateClasses = isSelected
              ? 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)]'
              : 'border-[var(--border)] opacity-50';
          } else if (isSelected) {
            stateClasses = 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)]';
          }

          return (
            <button
              key={label}
              disabled={locked}
              onClick={() => onChange(val)}
              className={`flex flex-col items-center gap-2 py-6 rounded-xl border-2 transition-colors font-bold ${stateClasses}`}
            >
              <Icon size={22} />
              {label}
            </button>
          );
        })}
      </div>

      {/* Inline explanation — appears immediately on wrong, no button needed */}
      {wasWrong && !revealAnswer && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[var(--danger-red-soft)] border border-[var(--danger-red)] px-4 py-3 animate-rise-in">
          <Info size={16} className="text-[var(--danger-red)] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[var(--danger-red)] mb-1">
              That is not quite right.
            </p>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {exercise.explanation ||
                exercise.hint ||
                `The correct answer is ${exercise.correctAnswer ? 'True' : 'False'}.`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function isTrueFalseCorrect(exercise, value) {
  return value === exercise.correctAnswer;
}