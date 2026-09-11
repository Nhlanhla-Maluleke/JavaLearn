import { ListChecks, PartyPopper } from 'lucide-react';
import Card from '../common/Card';
import { EXERCISE_LABELS } from '../../utils/levelUtils';

export default function NextLevelBreakdown({ level, xpRemaining, plan, fullyCovered, shortBy }) {
  if (xpRemaining <= 0) {
    return (
      <Card className="flex items-center gap-3">
        <PartyPopper size={20} className="text-[var(--xp-amber)]" />
        <p className="text-sm font-medium">You've already banked enough XP for Level {level + 1}.</p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center gap-2 mb-3">
        <ListChecks size={18} className="text-[var(--accent-blue)]" />
        <h3 className="text-sm font-bold">
          {xpRemaining} XP to Level {level + 1}
        </h3>
      </div>

      {plan.length === 0 ? (
        <p className="text-sm text-[var(--text-secondary)]">
          No unattempted exercises are available right now — check back once new content is published.
        </p>
      ) : (
        <ul className="space-y-2">
          {plan.map((item) => (
            <li
              key={item.type}
              className="flex items-center justify-between text-sm bg-[var(--bg-sunken)] rounded-xl px-3 py-2.5"
            >
              <span>
                <span className="font-semibold">{item.count}×</span>{' '}
                {EXERCISE_LABELS[item.type] || item.type}
              </span>
              <span className="text-[var(--accent-blue)] font-semibold">+{item.xpTotal} XP</span>
            </li>
          ))}
        </ul>
      )}

      {!fullyCovered && plan.length > 0 && (
        <p className="text-xs text-[var(--text-secondary)] mt-3">
          Even clearing all of the above still leaves {shortBy} XP short — more content unlocks as
          you go.
        </p>
      )}
    </Card>
  );
}
