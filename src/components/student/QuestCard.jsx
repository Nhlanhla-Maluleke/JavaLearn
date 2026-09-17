import { Timer, Zap, CheckCircle2, Clock } from 'lucide-react';
import Button from '../common/Button';

function useCountdown(expiresAt) {
  const now = Date.now();
  const end = new Date(expiresAt).getTime();
  const ms  = Math.max(0, end - now);
  const h   = Math.floor(ms / 3600000);
  const m   = Math.floor((ms % 3600000) / 60000);
  const expired = ms === 0;
  return { h, m, expired };
}

export default function QuestCard({ quest, completed, onPlay }) {
  const { h, m, expired } = useCountdown(quest.expiresAt);

  return (
    <div
      className={`glass glass-interactive rounded-2xl p-4 flex flex-col gap-3 ${
        expired && !completed ? 'opacity-50 grayscale-[40%]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <span className="text-xs font-semibold text-[var(--accent-blue)] bg-[var(--accent-blue-soft)] px-2 py-0.5 rounded-full">
              Quest
            </span>
            {quest.world && (
              <span className="text-xs text-[var(--text-secondary)]">{quest.world}</span>
            )}
          </div>
          <h3 className="font-bold text-[var(--text-primary)]">{quest.title}</h3>
        </div>
        <div
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl shrink-0"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #FFE566 0%, #FFC200 60%, #CC9A00 100%)',
            boxShadow: '0 0 14px -4px rgba(255,194,0,0.65)',
          }}
        >
          <Zap size={13} style={{ color: '#3A2800', fill: '#3A2800' }} />
          <span className="text-xs font-extrabold" style={{ color: '#3A2800' }}>
            +{quest.xp} XP
          </span>
        </div>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {quest.description}
      </p>

      <div className="flex items-center justify-between gap-3 pt-1">
        {completed ? (
          <div className="flex items-center gap-1.5 text-[var(--success-green)] text-sm font-semibold">
            <CheckCircle2 size={16} />
            Completed
          </div>
        ) : expired ? (
          <div className="flex items-center gap-1.5 text-[var(--text-secondary)] text-sm">
            <Clock size={15} />
            Expired
          </div>
        ) : (
          <div className={`flex items-center gap-1.5 text-sm font-semibold ${
            h === 0 && m < 30 ? 'text-[var(--danger-red)]' : 'text-[var(--text-secondary)]'
          }`}>
            <Timer size={15} />
            {h}h {m}m remaining
          </div>
        )}

        {!completed && !expired && (
          <Button size="sm" onClick={() => onPlay(quest)}>Start Quest</Button>
        )}
        {completed && (
          <Button size="sm" variant="secondary" onClick={() => onPlay(quest)}>Try again</Button>
        )}
      </div>
    </div>
  );
}