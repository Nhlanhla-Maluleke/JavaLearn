import { BookOpen, Unlock, TrendingUp, Flame, ArrowRight } from 'lucide-react';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';

const ICON_BY_TYPE = {
  newContent: BookOpen,
  worldUnlocked: Unlock,
  leaderboardMove: TrendingUp,
  streak: Flame,
  suggestion: ArrowRight,
};

const TONE_BY_TYPE = {
  newContent: 'blue',
  worldUnlocked: 'green',
  leaderboardMove: 'blue',
  streak: 'amber',
  suggestion: 'blue',
};

export default function FeedItem({ item, onStart }) {
  const Icon = ICON_BY_TYPE[item.type] || BookOpen;
  const isAuthored = item.type === 'newContent';

  return (
    <article className="flex gap-3 px-4 py-4 border-b border-[var(--border)] hover:bg-[var(--bg-hover)]/40 transition-colors">
      {isAuthored ? (
        <Avatar initials={item.initials} size="md" />
      ) : (
        <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 bg-[var(--bg-hover)]">
          <Icon size={19} className="text-[var(--text-secondary)]" />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-sm">
          {isAuthored && <span className="font-bold truncate">{item.author}</span>}
          <span className="text-[var(--text-secondary)]">{item.timestamp}</span>
          {item.world && (
            <>
              <span className="text-[var(--text-secondary)]">·</span>
              <Badge tone={TONE_BY_TYPE[item.type]}>{item.world}</Badge>
            </>
          )}
        </div>

        {item.title && <p className="font-bold mt-1">{item.title}</p>}
        <p className="text-[15px] text-[var(--text-primary)] mt-0.5 leading-snug">{item.body}</p>

        {item.type === 'suggestion' && (
          <button
            onClick={() => onStart?.(item.exerciseId)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-blue)] hover:underline"
          >
            Continue learning <ArrowRight size={14} />
          </button>
        )}
      </div>
    </article>
  );
}
