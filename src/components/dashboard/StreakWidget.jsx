import { Flame } from 'lucide-react';
import Card from '../common/Card';

const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function StreakWidget({ streakDays, streakActiveToday, weekActivity }) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
            streakActiveToday ? 'bg-[var(--xp-amber-soft)]' : 'bg-[var(--bg-hover)]'
          }`}
        >
          <Flame
            size={22}
            className={streakActiveToday ? 'text-[var(--xp-amber)]' : 'text-[var(--text-secondary)]'}
            fill={streakActiveToday ? 'var(--xp-amber)' : 'none'}
            strokeWidth={1.8}
          />
        </div>
        <div>
          <p className="text-2xl font-extrabold leading-none">{streakDays}</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">day streak</p>
        </div>
      </div>

      <div className="flex justify-between mt-4">
        {weekActivity.map((done, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                done
                  ? 'bg-[var(--xp-amber)] text-black'
                  : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] border border-[var(--border)]'
              }`}
            >
              {done ? '✓' : ''}
            </div>
            <span className="text-[10px] text-[var(--text-secondary)]">{DAY_LETTERS[i]}</span>
          </div>
        ))}
      </div>

      {!streakActiveToday && (
        <p className="text-xs text-[var(--danger-red)] mt-3 font-medium">
          Complete one exercise today to keep your streak.
        </p>
      )}
    </Card>
  );
}
