import { X, Timer, CheckCircle2, XCircle } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import HintPanel from './HintPanel';

export default function ExerciseShell({
  index,
  total,
  xpValue,
  title,
  timeLeft,
  hint,
  onRequestHint,
  hintDisabled,
  feedback, // { correct: boolean, message: string } | null
  canSubmit,
  onSubmit,
  onNext,
  onClose,
  children,
}) {
  const isLast = index === total - 1;

  return (
    <div className="w-full max-w-xl bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-lg)] flex flex-col max-h-[90vh]">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border)]">
        <button
          onClick={onClose}
          aria-label="Close exercise"
          className="p-1.5 -ml-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]"
        >
          <X size={18} />
        </button>
        <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-hover)] overflow-hidden flex gap-0.5">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-full rounded-full transition-colors"
              style={{
                backgroundColor:
                  i < index
                    ? 'var(--accent-blue)'
                    : i === index
                    ? 'var(--accent-blue)'
                    : 'var(--bg-hover)',
                opacity: i <= index ? 1 : 1,
              }}
            />
          ))}
        </div>
        {typeof timeLeft === 'number' && (
          <div
            className={`flex items-center gap-1 text-sm font-bold shrink-0 ${
              timeLeft <= 10 ? 'text-[var(--danger-red)]' : 'text-[var(--text-secondary)]'
            }`}
          >
            <Timer size={15} />
            {timeLeft}s
          </div>
        )}
        <Badge tone="amber" className="shrink-0">
          +{xpValue} XP
        </Badge>
      </div>

      {/* Body */}
      <div className="px-5 py-5 overflow-y-auto flex-1">
        <h2 className="text-lg font-bold mb-4">{title}</h2>
        {children}
      </div>

      {/* Feedback banner */}
      {feedback && (
        <div
          className={`mx-5 mb-3 flex items-center gap-2 rounded-xl px-3.5 py-3 text-sm font-medium animate-rise-in ${
            feedback.correct
              ? 'bg-[var(--success-green-soft)] text-[var(--success-green)]'
              : 'bg-[var(--danger-red-soft)] text-[var(--danger-red)]'
          }`}
        >
          {feedback.correct ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
          {feedback.message}
        </div>
      )}

      {/* Footer */}
      <div className="px-5 pb-5">
        {!feedback ? (
          <>
            <HintPanel hint={hint} onRequestHint={onRequestHint} disabled={hintDisabled} />
            <Button className="w-full mt-3" size="lg" disabled={!canSubmit} onClick={onSubmit}>
              Submit
            </Button>
          </>
        ) : (
          <Button className="w-full" size="lg" onClick={onNext}>
            {isLast ? 'Finish' : 'Next exercise'}
          </Button>
        )}
      </div>
    </div>
  );
}
