import { Lock, Play, CheckCircle2, RotateCcw } from 'lucide-react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';

export default function WorldCard({ world, previousWorld, onPlay }) {
  const {
    number, name, description, unlocked, percent, earnedXP, totalXP,
    completedCount, exerciseCount, isComplete, unlocksNext, xpToUnlockNext,
  } = world;

  return (
    <div
      className={`glass rounded-2xl p-4 transition-all duration-300 ${
        unlocked ? '' : 'opacity-55 grayscale-[30%]'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* World number badge */}
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-extrabold text-lg ${
            !unlocked
              ? 'bg-[var(--bg-hover)] text-[var(--text-secondary)]'
              : isComplete
              ? 'bg-[var(--success-green-soft)] text-[var(--success-green)]'
              : 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]'
          }`}
        >
          {unlocked ? number : <Lock size={20} />}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold">World {number}: {name}</h3>
            {isComplete && <Badge tone="green" icon={CheckCircle2}>Complete</Badge>}
            {unlocked && !isComplete && unlocksNext && <Badge tone="blue">Next world unlocked</Badge>}
          </div>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">{description}</p>
        </div>
      </div>

      {unlocked ? (
        <div className="mt-4">
          <ProgressBar
            percent={percent}
            colorVar={isComplete ? '--success-green' : '--accent-blue'}
            height="h-2"
            label={`${earnedXP} / ${totalXP} XP · ${completedCount}/${exerciseCount} exercises`}
            trailingLabel={`${percent}%`}
          />
          {!unlocksNext && number < 3 && (
            <p className="text-xs text-[var(--text-secondary)] mt-2">
              Earn {xpToUnlockNext} more XP here to unlock World {number + 1}.
            </p>
          )}
          <Button
            className="w-full mt-3"
            variant={isComplete ? 'secondary' : 'primary'}
            icon={isComplete ? RotateCcw : Play}
            onClick={() => onPlay(world)}
          >
            {isComplete
              ? 'Practice again'
              : completedCount > 0
              ? `Continue World ${number}`
              : `Enter World ${number}`}
          </Button>
        </div>
      ) : (
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--bg-sunken)] px-3.5 py-3">
          <Lock size={15} className="text-[var(--text-secondary)] shrink-0 mt-0.5" />
          <p className="text-xs text-[var(--text-secondary)] leading-snug">
            {previousWorld
              ? `Earn ${previousWorld.xpToUnlockNext} more XP in World ${previousWorld.number} to unlock this.`
              : 'Complete the previous world to unlock this.'}
          </p>
        </div>
      )}
    </div>
  );
}
