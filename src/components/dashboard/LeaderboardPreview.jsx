import Avatar from '../common/Avatar';
import Card from '../common/Card';

export default function LeaderboardPreview({ entries }) {
  return (
    <Card padded={false} className="overflow-hidden">
      <h3 className="text-base font-extrabold px-4 pt-4 pb-2">Leaderboard</h3>
      <div className="divide-y divide-[var(--border)]">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center gap-3 px-4 py-2.5 ${
              entry.isCurrentUser ? 'bg-[var(--accent-blue-soft)]' : ''
            }`}
          >
            <span className="w-4 text-sm font-bold text-[var(--text-secondary)]">{entry.rank}</span>
            <Avatar initials={entry.initials} size="sm" highlight={entry.isCurrentUser} />
            <span className="flex-1 text-sm font-medium truncate">{entry.name}</span>
            <span className="text-sm font-semibold text-[var(--text-secondary)]">{entry.xp}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
