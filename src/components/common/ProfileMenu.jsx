import { useState, useRef, useEffect } from 'react';
import { User, LogOut, ChevronDown } from 'lucide-react';
import Avatar from './Avatar';

export default function ProfileMenu({ user, roleLabel, onViewProfile, onLogout }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Open profile menu"
        className="flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full transition-all"
        style={{
          background: 'rgba(54, 53, 52, 0.85)',
          border: '1px solid rgba(239, 240, 235, 0.97)',
          boxShadow: '0 0 12px -4px rgba(248, 248, 248, 0.15)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(249, 251, 246, 0.55)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(244, 245, 242, 0.25)'; }}
      >
        <Avatar initials={user.initials} size="sm" highlight />
        <ChevronDown
          size={14}
          style={{ color: 'rgba(239, 234, 234, 0.7)', transition: 'transform 0.2s' }}
          className={open ? 'rotate-180' : ''}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-56 rounded-xl overflow-hidden animate-rise-in z-50"
          style={{
            background: '#111212',
            border: '1px solid rgba(15, 16, 15, 0.25)',
            boxShadow: '0 0 40px -8px rgba(170,255,0,0.18), 0 16px 40px rgba(0,0,0,0.7)',
          }}
        >
          <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(170,255,0,0.10)' }}>
            <p className="text-sm font-semibold truncate" style={{ color: '#f9f6f6' }}>{user.name}</p>
            <p className="text-xs" style={{ color: 'rgb(243, 237, 237)' }}>{roleLabel}</p>
          </div>

          <div className="py-1.5">
            {onViewProfile && (
              <button
                onClick={() => { setOpen(false); onViewProfile(); }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-all"
                style={{ color: 'rgba(244, 241, 241, 0.8)' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(136, 133, 133, 0.98)'; e.currentTarget.style.color = '#9d9999'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(249, 248, 248, 0.8)'; }}
              >
                <User size={16} style={{ color: 'rgba(244, 239, 239, 0.6)' }} />
                View profile
              </button>
            )}
            <button
              onClick={() => { setOpen(false); onLogout(); }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-all"
              style={{ color: '#f1ecec' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgb(136, 134, 134)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}