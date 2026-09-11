import { useState } from 'react';
import AppLayout from '../layouts/AppLayout';
import LevelXPCard from '../components/dashboard/LevelXPCard';
import NextLevelBreakdown from '../components/dashboard/NextLevelBreakdown';
import LeaderboardPreview from '../components/dashboard/LeaderboardPreview';
import WorldMap from '../components/student/WorldMap';
import WorldDetailView from '../components/student/WorldDetailView';
import StudentProfileModal from '../components/student/StudentProfileModal';
import { useXP } from '../hooks/useXP';
import { useSectionNav } from '../hooks/useSectionNav';
import { STUDENT_NAV_ITEMS } from '../utils/navItems';
import { currentStudent, leaderboard } from '../data/mockData';

const SECTIONS = ['home', 'worlds', 'leaderboard'];

export default function StudentDashboard({ progress, onPlayWorld, onLogout }) {
  const { activeNav, sectionRefs, handleNavigate, ringClass } = useSectionNav(SECTIONS, 'home');
  const { worlds, totalXP, availableExercises, completedIds } = progress;

  const [selectedWorld, setSelectedWorld] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const xp = useXP({ totalXP }, availableExercises);

  // Live leaderboard — student's XP recalculates as they complete exercises.
  const rankedLeaderboard = [
    ...leaderboard.filter((e) => !e.isCurrentUser),
    {
      name: currentStudent.name,
      initials: currentStudent.initials,
      xp: totalXP,
      isCurrentUser: true,
    },
  ]
    .sort((a, b) => b.xp - a.xp)
    .map((entry, i) => ({ ...entry, rank: i + 1 }));

  // World detail view — full-width focused context, no layout chrome.
  if (selectedWorld) {
    const liveWorld = worlds.find((w) => w.id === selectedWorld.id) || selectedWorld;
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] max-w-lg mx-auto">
        <WorldDetailView
          world={liveWorld}
          completedIds={completedIds}
          onPlay={() => {
            onPlayWorld(liveWorld);
            setSelectedWorld(null);
          }}
          onBack={() => setSelectedWorld(null)}
        />
      </div>
    );
  }

  return (
    <>
      <AppLayout
        user={currentStudent}
        roleLabel="Student"
        navItems={STUDENT_NAV_ITEMS}
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onLogout={onLogout}
        onViewProfile={() => setProfileOpen(true)}
      >
        {/* ── HOME ───────────────────────────────────────────────── */}
        <div ref={sectionRefs.home} className={ringClass('home')}>
          <header className="sticky top-0 z-10 bg-[var(--bg-primary)]/85 backdrop-blur border-b border-[var(--border)] px-4 py-3 rounded-t-2xl">
            <h1 className="text-xl font-extrabold">Home</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Welcome back, {currentStudent.name.split(' ')[0]}
            </p>
          </header>

          <div className="px-4 pt-4 pb-6 flex flex-col gap-4">
            <LevelXPCard
              level={xp.level}
              xpIntoLevel={xp.xpIntoLevel}
              xpForThisLevel={xp.xpForThisLevel}
              percent={xp.percent}
            />
            <NextLevelBreakdown
              level={xp.level}
              xpRemaining={xp.xpRemaining}
              plan={xp.plan}
              fullyCovered={xp.fullyCovered}
              shortBy={xp.shortBy}
            />
          </div>
        </div>

        {/* ── WORLDS ─────────────────────────────────────────────── */}
        <div ref={sectionRefs.worlds} className={`${ringClass('worlds')} px-4 pt-6 pb-4`}>
          <WorldMap worlds={worlds} onPlay={(world) => setSelectedWorld(world)} />
        </div>

        {/* ── LEADERBOARD ────────────────────────────────────────── */}
        <div ref={sectionRefs.leaderboard} className={`${ringClass('leaderboard')} px-4 pt-6 pb-10`}>
          <h2 className="text-lg font-extrabold mb-3">Leaderboard</h2>
          <LeaderboardPreview entries={rankedLeaderboard} />
        </div>
      </AppLayout>

      {profileOpen && (
        <StudentProfileModal
          student={currentStudent}
          level={xp.level}
          totalXP={totalXP}
          worlds={worlds}
          onClose={() => setProfileOpen(false)}
        />
      )}
    </>
  );
}