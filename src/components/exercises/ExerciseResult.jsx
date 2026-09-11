import { Zap, Target, Flame } from 'lucide-react';
import Button from '../common/Button';

export default function ExerciseResult({ xpEarned, correctCount, total, streakDays, onClose }) {
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div className="w-full max-w-md bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-lg)] p-7 text-center animate-rise-in">
      <div className="w-16 h-16 rounded-full bg-[var(--accent-blue-soft)] flex items-center justify-center mx-auto mb-4">
        <Zap size={30} className="text-[var(--accent-blue)]" fill="var(--accent-blue)" strokeWidth={1.5} />
      </div>
      <h2 className="text-2xl font-extrabold">+{xpEarned} XP earned</h2>
      <p className="text-[var(--text-secondary)] mt-1">Nice work — here's how it went.</p>

      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="bg-[var(--bg-sunken)] rounded-xl p-4">
          <Target size={18} className="text-[var(--accent-blue)] mx-auto mb-1.5" />
          <p className="text-xl font-extrabold">{accuracy}%</p>
          <p className="text-xs text-[var(--text-secondary)]">
            {correctCount}/{total} correct
          </p>
        </div>
        <div className="bg-[var(--bg-sunken)] rounded-xl p-4">
          <Flame size={18} className="text-[var(--xp-amber)] mx-auto mb-1.5" fill="var(--xp-amber)" />
          <p className="text-xl font-extrabold">{streakDays}</p>
          <p className="text-xs text-[var(--text-secondary)]">day streak</p>
        </div>
      </div>

      <Button className="w-full mt-6" size="lg" onClick={onClose}>
        Back to dashboard
      </Button>
    </div>
  );
}
