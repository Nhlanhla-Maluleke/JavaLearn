import { useState } from 'react';
import { X, GraduationCap, UserCog } from 'lucide-react';
import Button from '../common/Button';

const inputClasses =
  'w-full rounded-xl border-2 border-[var(--border-strong)] bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-blue)] transition-colors';

const ROLES = [
  { key: 'student', label: 'Student', icon: GraduationCap },
  { key: 'lecturer', label: 'Lecturer', icon: UserCog },
];

/**
 * @param {'student'|'lecturer'} [defaultRole] - pre-selects the role tab
 *   the admin was viewing when they clicked "Create user" (e.g. opening
 *   from the Students tab defaults this to 'student').
 */
export default function CreateUserModal({ defaultRole = 'student', onCreate, onClose }) {
  const [role, setRole] = useState(defaultRole);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const canSubmit = name.trim().length > 0 && username.trim().length > 0 && password.trim().length > 0;

  function submit() {
    onCreate({
      name: name.trim(),
      username: username.trim(),
      role,
      status: 'active',
      createdAt: new Date().toISOString().slice(0, 10),
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-lg)]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <h2 className="text-lg font-bold">Create user account</h2>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 flex flex-col gap-4">
          <div>
            <label className="text-sm font-semibold mb-1.5 block">Role</label>
            <div className="flex gap-1.5">
              {ROLES.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRole(key)}
                  className={`flex-1 flex items-center justify-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg border-2 transition-colors ${
                    role === key
                      ? 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)]'
                      : 'border-[var(--border-strong)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold mb-1.5 block">Full name</label>
            <input
              className={inputClasses}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={role === 'lecturer' ? 'Dr. Jane Sithole' : 'Thabo Nkosi'}
            />
          </div>

          <div>
            <label className="text-sm font-semibold mb-1.5 block">Username</label>
            <input
              className={inputClasses}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={role === 'lecturer' ? 'prof_sithole' : 'student_thabo'}
            />
          </div>

          <div>
            <label className="text-sm font-semibold mb-1.5 block">Initial password</label>
            <input
              className={inputClasses}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Temporary password to share with them"
            />
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              They'll be able to change this after their first login.
            </p>
          </div>
        </div>

        <div className="px-5 pb-5">
          <Button className="w-full" onClick={submit} disabled={!canSubmit}>
            Create {role === 'lecturer' ? 'lecturer' : 'student'} account
          </Button>
        </div>
      </div>
    </div>
  );
}