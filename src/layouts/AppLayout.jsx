import { Code2 } from 'lucide-react';
import ThemeToggle from '../components/common/ThemeToggle';
import ProfileMenu from '../components/common/ProfileMenu';
import { STUDENT_NAV_ITEMS } from '../utils/navItems';

/**
 * Shared 3-column shell (Twitter/X-style) used by every role's dashboard.
 * The role only changes what's passed in as `navItems`/`roleLabel`/`sidebar` —
 * the chrome itself (nav, theme toggle, profile menu, layout) is identical.
 *
 * Profile + Log out live in a dropdown fixed to the top-right corner
 * (ProfileMenu), reachable from anywhere regardless of scroll position.
 * The theme toggle is grouped directly with the nav tabs — the last item
 * in that same list, not pinned separately at the bottom.
 */
export default function AppLayout({
  children,
  sidebar,
  user,
  roleLabel = 'Student',
  navItems = STUDENT_NAV_ITEMS,
  activeNav = 'home',
  onNavigate,
  onLogout,
  onViewProfile,
}) {
    return (
    /*
      h-screen overflow-hidden — the outer wrapper is exactly the viewport.
      Left nav and right sidebar are fixed-height columns that NEVER scroll.
      Only the center <main> column scrolls internally via overflow-y-auto.
    */
    <div className="h-screen overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col">
      <div className="fixed top-4 right-4 md:top-5 md:right-6 z-40">
        <ProfileMenu user={user} roleLabel={roleLabel} onViewProfile={onViewProfile} onLogout={onLogout} />
      </div>

      <div className="flex flex-1 min-h-0 mx-auto w-full max-w-[1280px]">
        {/* Left nav — full viewport height, never scrolls, never moves */}
        <aside className="hidden md:flex flex-col w-[72px] xl:w-[260px] shrink-0 h-full px-2 xl:px-4 py-4 glass border-r border-[var(--glass-border)] rounded-none border-l-0 border-t-0 border-b-0">
          <div className="flex items-center gap-2.5 px-3 py-2 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-blue)] flex items-center justify-center shrink-0">
              <Code2 size={19} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="hidden xl:inline text-lg font-extrabold tracking-tight">JavaLearn</span>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map(({ key, label, icon: Icon }) => {
              const isActive = key === activeNav;
              return (
                <button
                  key={key}
                  onClick={() => onNavigate?.(key)}
                  className={`group flex items-center gap-4 px-3 py-3 rounded-full glass glass-interactive
                    ${isActive ? 'font-bold border-[var(--glass-border-hover)]' : 'font-medium text-[var(--text-primary)]'}`}
                >
                  <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="hidden xl:inline text-[15px]">{label}</span>
                </button>
              );
            })}
            <ThemeToggle showLabel />
          </nav>
        </aside>

        {/* Center column — the ONLY thing that scrolls */}
        <main className="flex-1 min-w-0 border-x border-[var(--border)] overflow-y-auto h-full">
          {children}
        </main>

        {/* Right sidebar — fixed height, scrolls internally if needed */}
        {sidebar && (
          <aside className="hidden lg:block w-[320px] shrink-0 px-4 py-4 overflow-y-auto h-full">
            <div className="flex flex-col gap-4">{sidebar}</div>
          </aside>
        )}
      </div>
    </div>
  );
}