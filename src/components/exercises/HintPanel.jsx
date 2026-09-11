import { Lightbulb } from 'lucide-react';
import Button from '../common/Button';

export default function HintPanel({ hint, onRequestHint, disabled }) {
  return (
    <div className="border-t border-[var(--border)] pt-3 mt-1">
      {!hint ? (
        <Button variant="ghost" size="sm" icon={Lightbulb} onClick={onRequestHint} disabled={disabled}>
          Get a hint
        </Button>
      ) : (
        <div className="flex items-start gap-2.5 bg-[var(--xp-amber-soft)] rounded-xl px-3.5 py-3 animate-rise-in">
          <Lightbulb size={17} className="text-[var(--xp-amber)] shrink-0 mt-0.5" />
          <p className="text-sm leading-snug text-[var(--text-primary)]">{hint.message}</p>
        </div>
      )}
    </div>
  );
}
