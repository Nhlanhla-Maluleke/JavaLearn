import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

/**
 * Self-contained theme toggle — drop it anywhere (nav rail, a header bar,
 * a settings row) and it reads/writes the app's theme via useTheme() on
 * its own; no props are required to make it work.
 *
 * @param {boolean} [showLabel] - show the "Light mode"/"Dark mode" text
 *   next to the icon (hidden below the `xl` breakpoint, matching the
 *   nav's own label behavior). Off by default for compact/icon-only use.
 * @param {string} [className] - extra classes merged onto the button,
 *   e.g. to stretch it full-width inside a nav column.
 */
export default function ThemeToggle({ showLabel = false, className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`flex items-center gap-4 px-3 py-3 rounded-full hover:bg-[var(--bg-hover)] transition-colors ${className}`}
    >
      {/* Both icons are always mounted and cross-fade/rotate between each
          other — swapping the element on click would just pop, this tweens. */}
      <span className="relative w-[22px] h-[22px] shrink-0">
        <Sun
          size={22}
          className={`absolute inset-0 text-[var(--xp-amber)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'
          }`}
        />
        <Moon
          size={22}
          className={`absolute inset-0 text-[var(--accent-blue)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isDark ? 'opacity-0 -rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
          }`}
        />
      </span>
      {showLabel && (
        <span className="hidden xl:inline text-[15px] font-medium">
          {isDark ? 'Light mode' : 'Dark mode'}
        </span>
      )}
    </button>
  );
}