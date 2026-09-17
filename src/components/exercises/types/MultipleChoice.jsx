import { Check } from 'lucide-react';

export default function MultipleChoice({ exercise, value, onChange, locked, revealAnswer }) {
  return (
    <div>
      <p className="text-[15px] mb-4">{exercise.prompt}</p>
      <div className="flex flex-col gap-2.5">
        {exercise.options.map((option) => {
          const isSelected    = value === option;
          const isCorrectOption = option === exercise.correctAnswer;

          let stateClasses = 'border-[var(--border-strong)] hover:border-[var(--accent-blue)]';
          if (revealAnswer) {
            if (isCorrectOption) {
              stateClasses = 'border-[var(--success-green)] bg-[var(--success-green-soft)]';
            } else if (isSelected) {
              stateClasses = 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]';
            } else {
              stateClasses = 'border-[var(--border)] opacity-50';
            }
          } else if (locked) {
            stateClasses = isSelected
              ? 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]'
              : 'border-[var(--border)] opacity-50';
          } else if (isSelected) {
            stateClasses = 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)]';
          }

          return (
            <button
              key={option}
              disabled={locked}
              onClick={() => onChange(option)}
              className={`flex items-center justify-between text-left px-4 py-3 rounded-xl border-2 transition-colors text-sm font-medium ${stateClasses}`}
            >
              {option}
              {isSelected && !locked && <Check size={16} className="text-[var(--accent-blue)]" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function isMultipleChoiceCorrect(exercise, value) {
  return value === exercise.correctAnswer;
}