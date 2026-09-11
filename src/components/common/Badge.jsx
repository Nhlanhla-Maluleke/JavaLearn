const TONES = {
  neutral: 'bg-[var(--bg-hover)] text-[var(--text-secondary)]',
  blue: 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]',
  amber: 'bg-[var(--xp-amber-soft)] text-[var(--xp-amber)]',
  green: 'bg-[var(--success-green-soft)] text-[var(--success-green)]',
  red: 'bg-[var(--danger-red-soft)] text-[var(--danger-red)]',
};

export default function Badge({ children, tone = 'neutral', icon: Icon, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${TONES[tone]} ${className}`}
    >
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  );
}
