import { useState } from 'react';
import { Code2, User, Eye, EyeOff, Loader2, AlertCircle, Zap } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import AnimatedCodeBackground from '../../components/auth/AnimatedCodeBackground';

/**
 * Deep Graphite + Lime Compute — a fixed brand identity for the login page.
 * These colours are deliberately NOT tied to the app's theme tokens: this
 * page always looks the same regardless of the user's light/dark preference.
 *
 * Deep Graphite: #1A1A2E / #16213E / #0F3460
 * Lime Compute:  #f9061f (primary accent, button, glow)
 */

const DEMO_ACCOUNTS = [
  { role: 'Student',  username: 'student1',  password: 'student123'  },
  { role: 'Lecturer', username: 'prof_java',  password: 'lecturer123' },
  { role: 'Admin',    username: 'admin_sys',  password: 'admin123'    },
];

export default function LoginPage() {
  const { login, isAuthenticating } = useAuth();
  const [username,     setUsername]     = useState('');
  const [password,     setPassword]     = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error,        setError]        = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try { await login(username, password); }
    catch (err) { setError(err.message); }
  }

  async function handleDemoLogin(account) {
    setError('');
    setUsername(account.username);
    setPassword(account.password);
    try { await login(account.username, account.password); }
    catch (err) { setError(err.message); }
  }

  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 40%, #16213E 70%, #0F3460 100%)' }}
    >
      <AnimatedCodeBackground />

      {/* Lime radial glow behind the card */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(170,255,0,0.04) 0%, rgba(170,255,0,0.01) 50%, transparent 100%)',
        }}
      />

      {/* Login card */}
      <div className="relative w-full max-w-sm z-10">
        <div
          className="rounded-2xl p-7"
          style={{
            background: 'rgba(15, 15, 26, 0.72)',
            backdropFilter: 'blur(24px) saturate(1.4)',
            WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
            border: '1px solid rgba(39, 36, 37, 0.18)',
            boxShadow: '0 0 80px -20px rgba(170,255,0,0.25), 0 8px 32px rgba(0,0,0,0.6)',
          }}
        >
          {/* Brand */}
          <div className="flex flex-col items-center text-center mb-7">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{
                background: 'linear-gradient(135deg, #ff0404, #100102)',
                boxShadow: '0 0 28px -4px rgba(255, 0, 0, 0.7)',
              }}
            >
              <Code2 size={24} color="#9c0505" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-extrabold tracking-tight" style={{ color: '#F0F0F0' }}>
              JavaLearn
            </span>
            <p className="text-sm mt-1.5" style={{ color: 'rgba(240,240,240,0.5)' }}>
              Sign in to pick up where you left off.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="username" className="text-xs font-semibold mb-1.5 block" style={{ color: 'rgba(243, 242, 242, 0.8)' }}>
                Username
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'rgba(252, 246, 247, 0.6)' }} />
                <input
                  id="username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. student1"
                  className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '2px solid rgba(255, 0, 0, 0.2)', color: '#F0F0F0' }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(255, 0, 17, 0.7)'; e.target.style.boxShadow = '0 0 0 3px rgba(170,255,0,0.1)'; }}
                  onBlur={(e)  => { e.target.style.borderColor = 'rgba(255, 0, 55, 0.2)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="text-xs font-semibold mb-1.5 block" style={{ color: 'rgba(244, 240, 240, 0.8)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all pr-11"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '2px solid rgba(255, 0, 17, 0.2)', color: '#f0f0f0' }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(255, 0, 0, 0.7)'; e.target.style.boxShadow = '0 0 0 3px rgba(255, 0, 17, 0.1)'; }}
                  onBlur={(e)  => { e.target.style.borderColor = 'rgba(170,255,0,0.2)'; e.target.style.boxShadow = 'none'; }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-100 transition-opacity"
                  style={{ color: 'rgb(243, 236, 236)', opacity: 0.7 }}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="flex items-start gap-2 rounded-xl text-sm px-3.5 py-3"
                style={{ background: 'rgba(244,33,46,0.15)', color: '#FF6B7A', border: '1px solid rgba(244,33,46,0.3)' }}
              >
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full mt-1 rounded-xl py-3 text-sm font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              style={{
                background: isAuthenticating ? 'rgba(246, 240, 240, 0.4)' : 'linear-gradient(135deg, #ff0000, #c92f48)',
                color: '#0F0F1A',
                boxShadow: isAuthenticating ? 'none' : '0 0 28px -6px rgba(238, 241, 232, 0.7)',
              }}
            >
              {isAuthenticating ? (
                <><Loader2 size={16} className="animate-spin" /> Signing in…</>
              ) : 'Sign in'}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-7 pt-5" style={{ borderTop: '1px solid rgba(170,255,0,0.12)' }}>
            <p className="text-xs font-semibold mb-2.5" style={{ color: 'rgba(240,240,240,0.4)' }}>
              Demo accounts — role comes from the account
            </p>
            <div className="flex gap-2">
              {DEMO_ACCOUNTS.map((account) => (
                <button
                  key={account.role}
                  type="button"
                  onClick={() => handleDemoLogin(account)}
                  disabled={isAuthenticating}
                  className="flex-1 text-xs font-semibold px-2 py-2 rounded-lg transition-all disabled:opacity-40"
                  style={{ background: 'rgba(170,255,0,0.06)', border: '1px solid rgba(170,255,0,0.2)', color: 'rgba(255, 0, 0, 0.75)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(170,255,0,0.12)'; e.currentTarget.style.color = '#ff0019'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(170,255,0,0.06)'; e.currentTarget.style.color = 'rgba(255, 0, 0, 0.75)'; }}
                >
                  {account.role}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="flex items-center justify-center gap-1.5 text-xs mt-5" style={{ color: 'rgba(170,255,0,0.4)' }}>
          <Zap size={12} style={{ fill: 'rgba(236, 14, 17, 0.6)', color: 'rgba(170,255,0,0.6)' }} />
          Level up your Java, one exercise at a time.
        </p>
      </div>
    </div>
  );
}