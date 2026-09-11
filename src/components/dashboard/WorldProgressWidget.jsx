import { Lock, CheckCircle2 } from 'lucide-react';
import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';
import { getWorldStatus } from '../../utils/worldUtils';

export default function WorldProgressWidget({ worlds }) {
  const published = worlds.filter((w) => w.status === 'published');
  const withStatus = getWorldStatus(published);

  return (
    <Card padded={false} className="overflow-hidden">
      <h3 className="text-base font-extrabold px-4 pt-4 pb-2">Your worlds</h3>
      <div className="divide-y divide-[var(--border)]">
        {withStatus.map((world) => (
          <div key={world.id} className="px-4 py-3">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                {!world.unlocked && <Lock size={13} className="text-[var(--text-secondary)] shrink-0" />}
                {world.percent === 100 && (
                  <CheckCircle2 size={13} className="text-[var(--success-green)] shrink-0" />
                )}
                <span
                  className={`text-sm font-medium truncate ${
                    world.unlocked ? '' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {world.name}
                </span>
              </div>
              <span className="text-xs text-[var(--text-secondary)] shrink-0 ml-2">{world.percent}%</span>
            </div>
            {world.unlocked ? (
              <ProgressBar
                percent={world.percent}
                colorVar={world.percent >= 80 ? '--success-green' : '--accent-blue'}
                height="h-1.5"
                glow={false}
              />
            ) : (
              <p className="text-xs text-[var(--text-secondary)]">
                Reach 80% in the previous world to unlock.
              </p>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
