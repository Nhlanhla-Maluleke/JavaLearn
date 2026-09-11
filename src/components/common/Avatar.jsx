const SIZES = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-16 h-16 text-lg',
};

export default function Avatar({ initials, size = 'md', highlight = false }) {
  return (
    <div
      className={`shrink-0 rounded-full flex items-center justify-center font-semibold ${SIZES[size]} ${
          highlight
          ? 'bg-[var(--accent-blue)] text-white'
          : 'bg-[var(--bg-hover)] text-[var(--text-primary)] border border-[var(--border)]'
      }`}
    >
      {initials}
    </div>
  );
}
