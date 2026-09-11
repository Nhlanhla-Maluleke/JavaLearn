const GLOW_MAP = {
  '--accent-blue': 'var(--accent-blue-glow)',
  '--success-green': 'var(--success-green-soft)',
  '--xp-amber': 'var(--xp-amber-soft)',
};

export default function ProgressBar({
  percent,
  colorVar = '--accent-blue',
  height = 'h-2',
  glow = true,
  label,
  trailingLabel,
}) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div>
      {(label || trailingLabel) && (
        <div className="flex items-baseline justify-between mb-1.5">
          {label && <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>}
          {trailingLabel && (
            <span className="text-xs font-medium text-[var(--text-secondary)]">{trailingLabel}</span>
          )}
        </div>
      )}
      <div className={`w-full ${height} rounded-full bg-[var(--bg-hover)] overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-[width] duration-700 ease-out`}
          style={{
            width: `${clamped}%`,
            backgroundColor: `var(${colorVar})`,
            boxShadow: glow ? `0 0 10px 1px ${GLOW_MAP[colorVar] || 'transparent'}` : 'none',
          }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
