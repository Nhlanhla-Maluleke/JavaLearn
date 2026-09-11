import { useEffect, useState } from 'react';
import { GripVertical, Check, X as XIcon } from 'lucide-react';

function shuffledIndices(length) {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Re-shuffle once more if it happened to land in the correct order already.
  return arr.every((v, i) => v === i) && length > 1 ? [...arr].reverse() : arr;
}

/**
 * value shape: number[] — a permutation of indices into exercise.lines,
 * representing the student's current top-to-bottom ordering.
 */
export default function OrderTheCode({ exercise, value, onChange, locked, revealAnswer }) {
  const [dragIndex, setDragIndex] = useState(null);

  useEffect(() => {
    if (!value) onChange(shuffledIndices(exercise.lines.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!value) return null;

  const moveTo = (targetPosition) => {
    if (locked || dragIndex === null || dragIndex === targetPosition) return;
    const next = [...value];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(targetPosition, 0, moved);
    onChange(next);
    setDragIndex(null);
  };

  return (
    <div>
      <p className="text-[15px] mb-4">{exercise.prompt}</p>
      <div className="flex flex-col gap-2">
        {value.map((lineIndex, position) => {
          const isCorrectHere = revealAnswer && exercise.correctOrder[position] === lineIndex;

          return (
            <div
              key={lineIndex}
              draggable={!locked}
              onDragStart={() => setDragIndex(position)}
              onDragOver={(e) => !locked && e.preventDefault()}
              onDrop={() => moveTo(position)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border-2 font-mono-code text-sm whitespace-pre transition-colors
                ${locked ? '' : 'cursor-grab active:cursor-grabbing'}
                ${
                  revealAnswer
                    ? isCorrectHere
                      ? 'border-[var(--success-green)] bg-[var(--success-green-soft)]'
                      : 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                }`}
            >
              <GripVertical size={14} className="text-[var(--text-secondary)] shrink-0" />
              <span className="text-[var(--text-secondary)] shrink-0">{position + 1}.</span>
              <span className="truncate">{exercise.lines[lineIndex]}</span>
              {revealAnswer && (
                <span className="ml-auto shrink-0">
                  {isCorrectHere ? (
                    <Check size={14} className="text-[var(--success-green)]" />
                  ) : (
                    <XIcon size={14} className="text-[var(--danger-red)]" />
                  )}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function isOrderTheCodeCorrect(exercise, value) {
  if (!value) return false;
  return value.every((lineIndex, position) => lineIndex === exercise.correctOrder[position]);
}
