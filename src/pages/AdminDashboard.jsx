import { useState, useMemo } from 'react';
import { Users, GraduationCap, UserCog, Ban, Plus, Search } from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import StatCard from '../components/lecturer/StatCard';
import UsersTable from '../components/admin/UsersTable';
import CreateUserModal from '../components/admin/CreateUserModal';
import Button from '../components/common/Button';
import { ADMIN_NAV_ITEMS } from '../utils/navItems';
import { currentSystemAdmin, systemUsers } from '../data/mockData';

const TABS = [
  { key: 'lecturer', label: 'Lecturers', icon: UserCog },
  { key: 'student', label: 'Students', icon: GraduationCap },
];

export default function AdminDashboard({ onLogout }) {
  const [activeNav, setActiveNav] = useState('home');
  const [users, setUsers] = useState(systemUsers);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('lecturer');
  const [search, setSearch] = useState('');

  const stats = useMemo(
    () => ({
      total: users.length,
      lecturers: users.filter((u) => u.role === 'lecturer').length,
      students: users.filter((u) => u.role === 'student').length,
      suspended: users.filter((u) => u.status === 'suspended').length,
    }),
    [users]
  );

  // Admins provision and manage Lecturers and Students specifically —
  // their own account isn't part of either tab.
  const visibleUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return users
      .filter((u) => u.role === activeTab)
      .filter(
        (u) => !query || u.name.toLowerCase().includes(query) || u.username.toLowerCase().includes(query)
      );
  }, [users, activeTab, search]);

  function toggleStatus(id) {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u))
    );
  }

  function createUser(newUser) {
    const prefix = newUser.role === 'lecturer' ? 'lec' : 'stu';
    setUsers((prev) => [{ id: `${prefix}-${Date.now()}`, ...newUser }, ...prev]);
  }

  return (
    <AppLayout
      user={currentSystemAdmin}
      roleLabel="Admin"
      navItems={ADMIN_NAV_ITEMS}
      activeNav={activeNav}
      onNavigate={setActiveNav}
      onLogout={onLogout}
    >
      <header className="sticky top-0 z-10 bg-[var(--bg-primary)]/85 backdrop-blur border-b border-[var(--border)] px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold">System Overview</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            Provision and manage Lecturer and Student accounts.
          </p>
        </div>
        <Button size="sm" icon={Plus} onClick={() => setModalOpen(true)}>
          Create user
        </Button>
      </header>

      <div className="p-4 flex flex-col gap-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Total accounts" value={stats.total} icon={Users} tone="blue" />
          <StatCard label="Lecturers" value={stats.lecturers} icon={UserCog} tone="amber" />
          <StatCard label="Students" value={stats.students} icon={GraduationCap} tone="green" />
          <StatCard label="Suspended" value={stats.suspended} icon={Ban} tone="red" />
        </div>

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex gap-1.5">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-1.5 text-sm font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                  activeTab === key
                    ? 'bg-[var(--accent-blue)] text-white'
                    : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${activeTab}s by name or username`}
              className="w-full rounded-lg border-2 border-[var(--border-strong)] bg-transparent pl-9 pr-3 py-1.5 text-sm outline-none focus:border-[var(--accent-blue)] transition-colors"
            />
          </div>
        </div>

        <UsersTable
          title={activeTab === 'lecturer' ? 'Lecturers' : 'Students'}
          users={visibleUsers}
          onToggleStatus={toggleStatus}
        />
      </div>

      {modalOpen && (
        <CreateUserModal defaultRole={activeTab} onCreate={createUser} onClose={() => setModalOpen(false)} />
      )}
    </AppLayout>
  );
}