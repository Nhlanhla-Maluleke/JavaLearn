import { X, Award, Sparkles } from 'lucide-react';
import Avatar from '../common/Avatar';
import { currentLecturer } from '../../data/mockData';

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="rounded-xl p-3.5 flex items-center gap-3 bg-[var(--accent-blue-soft)] border border-[var(--border-strong)]">
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[var(--accent-blue-soft)]">
        <Icon size={17} className="text-[var(--accent-blue)]" />
      </div>
      <div>
        <p className="text-lg font-extrabold leading-none text-[var(--text-primary)]">{value}</p>
        <p className="text-xs mt-1 text-[var(--text-secondary)]">{label}</p>
      </div>
    </div>
  );
}

export default function LecturerProfileModal({ avgCompletion, totalStudents, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(8, 8, 8, 0.65)', backdropFilter: 'blur(6px)' }}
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
            <Avatar initials={currentLecturer.initials} size="lg" highlight />
            <div>
              <p className="font-bold text-lg text-[var(--text-primary)]">{currentLecturer.name}</p>
              <p className="text-sm text-[var(--text-secondary)]">{currentLecturer.department}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Stat label="Students taught" value={totalStudents}       icon={Award}    />
            <Stat label="Avg. completion" value={`${avgCompletion}%`} icon={Sparkles} />
          </div>
        </div>
      </div>
    </div>
  );
}