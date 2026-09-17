import { X, Zap, Trophy, Target } from 'lucide-react';
import Avatar from '../common/Avatar';

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="flex-1 flex flex-col items-center gap-1.5 rounded-xl py-4 px-2 bg-[var(--accent-blue-soft)] border border-[var(--border-strong)]">
      <Icon size={16} className="text-[var(--accent-blue)]" />
      <p className="text-xl font-extrabold leading-none text-[var(--text-primary)]">{value}</p>
      <p className="text-[11px] text-center text-[var(--text-secondary)] leading-snug">{label}</p>
    </div>
  );
}

export default function StudentProfileModal({ student, level, totalXP, worlds, onClose }) {
  const completed      = worlds.reduce((sum, w) => sum + w.completedCount, 0);
  const totalExercises = worlds.reduce((sum, w) => sum + w.exerciseCount, 0);
  const worldsCleared  = worlds.filter((w) => w.isComplete).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(240, 240, 240, 0.65)', backdropFilter: 'blur(6px)' }}
    >
      <div className="glass w-full max-w-sm rounded-2xl overflow-hidden animate-rise-in">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">My profile</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full transition-colors text-[var(--text-secondary)] hover:bg-[var(--accent-blue-soft)] hover:text-[var(--accent-blue)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-5 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <Avatar initials={student.initials} size="lg" />
            <div>
              <p className="font-bold text-lg text-[var(--text-primary)]">{student.name}</p>
              <p className="text-sm text-[var(--text-secondary)]">
                Level {level} · {totalXP} XP earned
              </p>
            </div>
          </div>

          {/* Stats in a horizontal row — icon, value, label stacked in each cell */}
          <div className="flex gap-2.5">
            <Stat label="Total XP"       value={totalXP}                          icon={Zap}    />
            <Stat label="Worlds cleared" value={worldsCleared}                    icon={Trophy} />
            <Stat label="Exercises"      value={`${completed}/${totalExercises}`} icon={Target} />
          </div>
        </div>
      </div>
    </div>
  );
}