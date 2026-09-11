export default function Card({
  children,
  className = '',
  padded = true,
  glass = true,
  interactive = false,
  as: Tag = 'div',
}) {
  const baseClass = glass
    ? `glass${interactive ? ' glass-interactive' : ''}`
    : 'bg-[var(--bg-elevated)] border border-[var(--border)] shadow-[var(--shadow-md)]';

  return (
    <Tag className={`rounded-2xl ${baseClass} ${padded ? 'p-4' : ''} ${className}`}>
      {children}
    </Tag>
  );
}