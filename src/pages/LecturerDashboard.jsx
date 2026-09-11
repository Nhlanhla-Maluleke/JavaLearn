import { useState, useMemo, useRef, useCallback } from 'react';
import { Users, TrendingUp, BookCheck, Swords } from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import StatCard from '../components/lecturer/StatCard';
import ClassProgressTable from '../components/lecturer/ClassProgressTable';
import ContentLibraryList from '../components/lecturer/ContentLibraryList';
import CreateContentModal from '../components/lecturer/CreateContentModal';
import LecturerProfileModal from '../components/lecturer/LecturerProfileModal';
import { LECTURER_NAV_ITEMS } from '../utils/navItems';
import { currentLecturer, classProgress, contentLibrary } from '../data/mockData';

// How long the "you just navigated here" ring stays visible.
const HIGHLIGHT_DURATION_MS = 1400;

export default function LecturerDashboard({ onLogout }) {
  const [activeNav, setActiveNav] = useState('home');
  const [items, setItems] = useState(contentLibrary);
  const [modalConfig, setModalConfig] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(null);

  const homeRef = useRef(null);
  const studentsRef = useRef(null);
  const contentRef = useRef(null);
  const highlightTimeoutRef = useRef(null);
  const sectionRefs = { home: homeRef, students: studentsRef, content: contentRef };

  // Makes the left-nav items actually functional: clicking one scrolls
  // that section into view and briefly rings it, instead of just
  // changing which nav label is bold while nothing else happens.
  const handleNavigate = useCallback((key) => {
    setActiveNav(key);
    sectionRefs[key]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setHighlighted(key);
    clearTimeout(highlightTimeoutRef.current);
    highlightTimeoutRef.current = setTimeout(() => setHighlighted(null), HIGHLIGHT_DURATION_MS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function ringClass(key) {
    return highlighted === key
      ? 'ring-2 ring-[var(--accent-blue)] ring-offset-2 ring-offset-[var(--bg-primary)] rounded-2xl transition-shadow duration-300'
      : 'ring-2 ring-transparent rounded-2xl transition-shadow duration-300';
  }

  const worldNames = useMemo(
    () => items.filter((i) => i.kind === 'world').map((i) => i.title),
    [items]
  );

  const stats = useMemo(() => {
    const avgCompletion = Math.round(
      classProgress.reduce((sum, s) => sum + s.percent, 0) / classProgress.length
    );
    const publishedCount = items.filter((i) => i.status === 'published').length;
    const timedChallenges = items.filter((i) => i.kind === 'challenge' && i.status === 'published').length;
    return { totalStudents: classProgress.length, avgCompletion, publishedCount, timedChallenges };
  }, [items]);

  function handleStatusChange(id, nextStatus) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: nextStatus, updatedAt: 'Just now' } : item)));
  }

  function handleCreate(payload) {
    // Appended, not prepended — this keeps `items` in true creation order
    // (oldest → newest) so `worldNames`'s last entry is always the most
    // recently created world. ContentLibraryList is given a reversed copy
    // below so the lecturer still sees newest content first in the UI.
    setItems((prev) => [...prev, { id: `c-${Date.now()}`, ...payload }]);
  }

  return (
    <AppLayout
      user={currentLecturer}
      roleLabel="Lecturer"
      navItems={LECTURER_NAV_ITEMS}
      activeNav={activeNav}
      onNavigate={handleNavigate}
      onLogout={onLogout}
      onViewProfile={() => setProfileOpen(true)}
    >
      <div ref={homeRef} className={ringClass('home')}>
        <header className="sticky top-0 z-10 bg-[var(--bg-primary)]/85 backdrop-blur border-b border-[var(--border)] px-4 py-3 rounded-t-2xl">
          <h1 className="text-xl font-extrabold">Command Center</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            {currentLecturer.department} · Welcome back, {currentLecturer.name}
          </p>
        </header>

        <div className="p-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Students" value={stats.totalStudents} icon={Users} tone="blue" />
          <StatCard label="Avg. completion" value={`${stats.avgCompletion}%`} icon={TrendingUp} tone="green" />
          <StatCard label="Published items" value={stats.publishedCount} icon={BookCheck} tone="amber" />
          <StatCard label="Timed challenges" value={stats.timedChallenges} icon={Swords} tone="red" />
        </div>
      </div>

      <div className="px-4 pb-4 flex flex-col gap-4">
        <div ref={studentsRef} className={ringClass('students')}>
          <ClassProgressTable students={classProgress} />
        </div>

          <div ref={contentRef} className={ringClass('content')}>
          <ContentLibraryList
            items={[...items].reverse()}
            onStatusChange={handleStatusChange}
            onCreateNew={() => setModalConfig({ lockedWorld: null })}
            onEditWorld={(worldTitle) => setModalConfig({ lockedWorld: worldTitle })}
          />
        </div>
      </div>

        {modalConfig && (
        <CreateContentModal
          worlds={worldNames}
          lockedWorld={modalConfig.lockedWorld}
          onCreate={handleCreate}
          onClose={() => setModalConfig(null)}
        />
      )}

      {profileOpen && (
              <LecturerProfileModal
          avgCompletion={stats.avgCompletion}
          totalStudents={stats.totalStudents}
          onClose={() => setProfileOpen(false)}
        />
      )}
    </AppLayout>
  );
}