import { X, CheckCircle2, XCircle, ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import HintPanel from './HintPanel';

export default function ExerciseShell({
  index,
  total,
  dotStatuses,
  xpValue,
  title,
  hint,
  onRequestHint,
  feedback,
  canSubmit,
  onSubmit,
  onBack,
  onNext,
  onFinish,
  onGoTo,
  onClose,
  children,
}) {
  return (
    <div className="w-full max-w-xl bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-lg)] flex flex-col max-h-[92vh]">

      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border)] shrink-0">
        <button onClick={onClose} aria-label="Close exercise"
          className="p-1.5 -ml-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] shrink-0">
          <X size={18} />
        </button>

        <div className="flex-1 flex items-center gap-1.5">
          {Array.from({ length: total }).map((_, i) => {
            const isCurrent = i === index;
            const status    = dotStatuses?.[i] ?? 'unanswered';
            let cls = 'w-2.5 h-2.5 rounded-full border-2 transition-all cursor-pointer shrink-0 ';
            if (isCurrent)                 cls += 'bg-[var(--accent-blue)] border-[var(--accent-blue)] scale-125';
            else if (status === 'correct') cls += 'bg-[var(--success-green)] border-[var(--success-green)]';
            else if (status === 'wrong')   cls += 'bg-[var(--danger-red)] border-[var(--danger-red)]';
            else                           cls += 'bg-transparent border-[var(--border-strong)] hover:border-[var(--accent-blue)]';
            return (
              <button key={i} aria-label={`Go to exercise ${i + 1}`}
                onClick={() => onGoTo(i)} className={cls} />
            );
          })}
        </div>

        <Badge tone="amber" className="shrink-0">+{xpValue} XP</Badge>
      </div>

      {/* Body */}
      <div className="px-5 py-5 overflow-y-auto flex-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <span className="text-xs text-[var(--text-secondary)] shrink-0">{index + 1} of {total}</span>
        </div>
        {children}
      </div>

      {/* Feedback banner */}
      {feedback && (
        <div className={`mx-5 mb-2 flex items-start gap-2 rounded-xl px-3.5 py-3 text-sm font-medium animate-rise-in shrink-0 ${
          feedback.correct
            ? 'bg-[var(--success-green-soft)] text-[var(--success-green)]'
            : 'bg-[var(--danger-red-soft)] text-[var(--danger-red)]'
        }`}>
          {feedback.correct
            ? <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
            : <XCircle      size={17} className="shrink-0 mt-0.5" />}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Footer */}
      <div className="px-5 pb-5 pt-4 flex flex-col gap-2.5 shrink-0 border-t border-[var(--border)]">
        <HintPanel hint={hint} onRequestHint={onRequestHint} disabled={false} />

        {canSubmit && (
          <Button className="w-full" size="lg" onClick={onSubmit}>
            Submit
          </Button>
        )}

        <div className="flex gap-2">
          <Button className="flex-1" variant="ghost" size="md" icon={ChevronLeft}
            onClick={onBack} disabled={!onBack}>
            Back
          </Button>
          {onNext ? (
            <Button className="flex-1"
              variant={feedback?.correct ? 'primary' : 'secondary'}
              size="md" onClick={onNext}>
              Next <ChevronRight size={16} />
            </Button>
          ) : (
            <Button className="flex-1" variant="primary" size="md" icon={Flag} onClick={onFinish}>
              Finish
            </Button>
          )}
        </div>

        {onNext && (
          <button onClick={onFinish}
            className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-center transition-colors py-1">
            Finish session &amp; keep XP earned so far
          </button>
        )}
      </div>
    </div>
  );
}