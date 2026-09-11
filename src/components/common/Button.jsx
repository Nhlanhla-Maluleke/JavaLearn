const VARIANTS = {
  primary:
    'bg-[var(--accent-blue)] text-white hover:brightness-110 active:brightness-95 disabled:opacity-40 shadow-[0_0_20px_-4px_var(--accent-blue-glow)]',
  secondary:
    'bg-transparent border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] disabled:opacity-40',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] disabled:opacity-40',
  danger:
    'bg-[var(--danger-red)] text-white hover:brightness-110 disabled:opacity-40',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  ...props
}) {
  return (
    <button
        className={`inline-flex items-center justify-center gap-2 font-semibold rounded-full glass-btn
        transition-all duration-150 ease-out disabled:cursor-not-allowed
        ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={16} strokeWidth={2.5} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={16} strokeWidth={2.5} />}
    </button>
  );
}
