import { Check, X as XIcon } from 'lucide-react';

export default function TrueFalse({ exercise, value, onChange, locked, revealAnswer }) {
  const options = [
    { label: 'True', val: true, Icon: Check },
    { label: 'False', val: false, Icon: XIcon },
  ];

  return (
    <div>
      <p className="text-[15px] mb-4">{exercise.prompt}</p>
      <div className="grid grid-cols-2 gap-3">
        {options.map(({ label, val, Icon }) => {
          const isSelected = value === val;
          const isCorrectOption = val === exercise.correctAnswer;

          let stateClasses = 'border-[var(--border-strong)] hover:border-[var(--accent-blue)]';
          if (revealAnswer) {
            stateClasses = isCorrectOption
              ? 'border-[var(--success-green)] bg-[var(--success-green-soft)]'
              : isSelected
              ? 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]'
              : 'border-[var(--border)] opacity-60';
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
    </div>
  );
}

export function isTrueFalseCorrect(exercise, value) {
  return value === exercise.correctAnswer;
}
