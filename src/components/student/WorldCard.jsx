import { Lock, Play, CheckCircle2, RotateCcw } from 'lucide-react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';

/**
 * World number badge — three morphic states, each with its own gradient,
 * specular highlight, and colour-matched shadow so the state is readable
 * in any palette (Ferrari light, Twitter dark, or anything in between).
 *
 *  Locked      — greyed out, padlock icon, no glow
 *  In progress — Rosso Corsa red radial gradient, number, red glow
 *  Complete    — Giallo Modena gold gradient, checkmark, gold glow
 */
function WorldBadge({ number, unlocked, isComplete }) {
  if (!unlocked) {
    return (
      <div
        style={{
          width: 56, height: 56,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.10) 0%, rgba(0,0,0,0.25) 100%)',
          border: '2px solid rgba(255,255,255,0.10)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
          backgroundColor: 'rgba(100,100,110,0.35)',
        }}
      >
        <Lock size={20} style={{ color: 'rgba(200,200,210,0.65)' }} />
      </div>
    );
  }

  if (isComplete) {
    return (
      <div
        style={{
          width: 56, height: 56,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: 'radial-gradient(circle at 35% 28%, #318a08 0%, #057c21 45%, #076d1f 100%)',
          border: '2px solid rgba(219, 14, 14, 0.6)',
          boxShadow: '0 0 20px -4px rgba(232, 17, 17, 0.75), 0 4px 12px rgba(255, 0, 0, 0.4), inset 0 1px 0 rgba(254, 11, 11, 0.3)',
        }}
      >
        <CheckCircle2 size={24} style={{ color: '#f2efef', strokeWidth: 2.5 }} />
      </div>
    );
  }

  // In progress — Rosso Corsa red
  return (
    <div
      style={{
        width: 56, height: 56,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        background: 'radial-gradient(circle at 35% 28%, #FF4060 0%, #f30031 45%, #9A0020 100%)',
        border: '2px solid rgba(249, 242, 243, 0.55)',
        boxShadow: '0 0 20px -4px rgba(220,20,60,0.75), 0 4px 12px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.22)',
      }}
    >
      <span style={{
        fontSize: '1.25rem',
        fontWeight: 900,
        color: '#FFFFFF',
        letterSpacing: '-0.02em',
        lineHeight: 1,
        textShadow: '0 1px 3px rgba(0,0,0,0.40)',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}>
        {number}
      </span>
    </div>
  );
}

export default function WorldCard({ world, previousWorld, onPlay }) {
  const {
    number, name, description, unlocked, percent, earnedXP, totalXP,
    completedCount, exerciseCount, isComplete, unlocksNext, xpToUnlockNext,
  } = world;

  return (
    <div
      className={`glass glass-interactive rounded-2xl p-4 transition-all duration-300 ${
        unlocked ? '' : 'opacity-55 grayscale-[30%]'
      }`}
    >
      <div className="flex items-start gap-3">
        <WorldBadge number={number} unlocked={unlocked} isComplete={isComplete} />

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