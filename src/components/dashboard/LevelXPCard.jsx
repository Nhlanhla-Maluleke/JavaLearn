import { Zap } from 'lucide-react';
import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';

export default function LevelXPCard({ level, xpIntoLevel, xpForThisLevel, percent }) {
  return (
    <Card className="animate-rise-in">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">
            Current level
          </p>
          <p className="text-3xl font-extrabold mt-0.5">Level {level}</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-[var(--accent-blue-soft)] flex items-center justify-center">
          <Zap size={22} className="text-[var(--accent-blue)]" fill="var(--accent-blue)" strokeWidth={1.5} />
        </div>
      </div>

      <ProgressBar
        percent={percent}
        colorVar="--accent-blue"
        height="h-2.5"
        label={`${xpIntoLevel} / ${xpForThisLevel} XP`}
        trailingLabel={`${percent}%`}
      />
    </Card>
  );
}
