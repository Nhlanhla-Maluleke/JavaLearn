import { useMemo, useState } from 'react';
import { GripVertical, X as XIcon } from 'lucide-react';

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

/**
 * value shape: { [leftTerm]: rightValue | undefined }
 */
export default function DragDropMatch({ exercise, value = {}, onChange, locked, revealAnswer }) {
  const [draggingValue, setDraggingValue] = useState(null);

  const shuffledRightValues = useMemo(
    () => shuffle(exercise.pairs.map((p) => p.right)),
    [exercise.pairs]
  );
  const assignedValues = new Set(Object.values(value).filter(Boolean));
  const trayValues = shuffledRightValues.filter((v) => !assignedValues.has(v));

  const assign = (leftTerm, rightValue) => {
    if (locked) return;
    onChange({ ...value, [leftTerm]: rightValue });
  };

  const unassign = (leftTerm) => {
    if (locked) return;
    const next = { ...value };
    delete next[leftTerm];
    onChange(next);
  };

  return (
    <div>
      <p className="text-[15px] mb-4">{exercise.prompt}</p>

      {/* Draggable value tray */}
      <div className="flex flex-wrap gap-2 mb-5 min-h-[2.5rem]">
        {trayValues.map((rightValue) => (
          <div
            key={rightValue}
            draggable={!locked}
            onDragStart={() => setDraggingValue(rightValue)}
            onDragEnd={() => setDraggingValue(null)}
            className="flex items-center gap-1.5 font-mono-code text-sm px-3 py-2 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] cursor-grab active:cursor-grabbing"
          >
            <GripVertical size={13} className="text-[var(--text-secondary)]" />
            {rightValue}
          </div>
        ))}
      </div>

      {/* Match slots */}
      <div className="flex flex-col gap-2.5">
        {exercise.pairs.map(({ left, right: correctRight }) => {
          const assigned = value[left];
          const isCorrect = assigned === correctRight;

          let slotClasses = 'border-dashed border-[var(--border-strong)]';
          if (revealAnswer) {
            slotClasses = isCorrect
              ? 'border-solid border-[var(--success-green)] bg-[var(--success-green-soft)]'
              : 'border-solid border-[var(--danger-red)] bg-[var(--danger-red-soft)]';
          } else if (assigned) {
            slotClasses = 'border-solid border-[var(--accent-blue)] bg-[var(--accent-blue-soft)]';
          }

          return (
            <div key={left} className="flex items-center gap-3">
              <span className="font-mono-code text-sm w-24 shrink-0">{left}</span>
              <div
                onDragOver={(e) => !locked && e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (draggingValue) assign(left, draggingValue);
                }}
                className={`flex-1 flex items-center justify-between px-3 py-2 rounded-lg border-2 min-h-[2.5rem] transition-colors ${slotClasses}`}
              >
                <span className="font-mono-code text-sm">{assigned || '\u00A0'}</span>
                {assigned && !locked && (
                  <button onClick={() => unassign(left)} aria-label={`Clear ${left} match`}>
                    <XIcon size={14} className="text-[var(--text-secondary)]" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function isDragDropMatchCorrect(exercise, value = {}) {
  return exercise.pairs.every((pair) => value[pair.left] === pair.right);
}
