import { useState } from 'react';
import AppLayout from '../layouts/AppLayout';
import LevelXPCard from '../components/dashboard/LevelXPCard';
import NextLevelBreakdown from '../components/dashboard/NextLevelBreakdown';
import LeaderboardPreview from '../components/dashboard/LeaderboardPreview';
import WorldMap from '../components/student/WorldMap';
import WorldDetailView from '../components/student/WorldDetailView';
import QuestCard from '../components/student/QuestCard';
import QuestEngine from '../components/student/QuestEngine';
import Achievements from '../components/student/Achievements';
import StudentProfileModal from '../components/student/StudentProfileModal';
import { useXP } from '../hooks/useXP';
import { useSectionNav } from '../hooks/useSectionNav';
import { STUDENT_NAV_ITEMS } from '../utils/navItems';
import { currentStudent, leaderboard, contentLibrary } from '../data/mockData';

const SECTIONS = ['leaderboard', 'home', 'worlds', 'quests', 'achievements'];

export default function StudentDashboard({ progress, onPlayWorld, onLogout }) {
  const { activeNav, sectionRefs, handleNavigate, ringClass } = useSectionNav(SECTIONS, 'leaderboard');
  const { worlds, totalXP, availableExercises, completedIds } = progress;

  const [selectedWorld,   setSelectedWorld]   = useState(null);
  const [activeQuest,     setActiveQuest]     = useState(null);
  const [completedQuests, setCompletedQuests] = useState(new Set());
  const [perfectQuests,   setPerfectQuests]   = useState(0);
  const [profileOpen,     setProfileOpen]     = useState(false);

  const xp = useXP({ totalXP }, availableExercises);

  function handleQuestComplete({ questId, xpEarned, allCorrect }) {
    setCompletedQuests((prev) => new Set(prev).add(questId));
    if (allCorrect) setPerfectQuests((n) => n + 1);
    if (xpEarned > 0) progress.completeExercises([`quest-${questId}`]);
  }

  // Achievement stats — derived from current progress
  const totalExercises   = worlds.reduce((s, w) => s + w.completedCount, 0);
  const exerciseCount    = worlds.reduce((s, w) => s + w.exerciseCount, 0);
  const worldsCleared    = worlds.filter((w) => w.isComplete).length;
  const achievementStats = {
    totalXP,
    level: xp.level,
    totalExercises,
    exerciseCount,
    worldsCleared,
    questsCompleted: completedQuests.size,
    perfectQuests,
    hasReadContent: true,
  };

  // Published non-expired quests from contentLibrary
  const activeQuests = contentLibrary.filter((q) => {
    if (q.kind !== 'quest' || q.status !== 'published') return false;
    if (!q.expiresAt) return false;
    return new Date(q.expiresAt).getTime() > Date.now();
  });

  // Live leaderboard
  const rankedLeaderboard = [
    ...leaderboard.filter((e) => !e.isCurrentUser),
    { name: currentStudent.name, initials: currentStudent.initials, xp: totalXP, isCurrentUser: true },
  ]
    .sort((a, b) => b.xp - a.xp)
    .map((entry, i) => ({ ...entry, rank: i + 1 }));

  // World detail — full-screen focused view
  if (selectedWorld) {
    const liveWorld = worlds.find((w) => w.id === selectedWorld.id) || selectedWorld;
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] max-w-lg mx-auto">
        <WorldDetailView
          world={liveWorld}
          completedIds={completedIds}
          onPlay={() => { onPlayWorld(liveWorld); setSelectedWorld(null); }}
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
        {/* ── LEADERBOARD ────────────────────────────────────────── */}
        <div ref={sectionRefs.leaderboard} className={`${ringClass('leaderboard')} px-4 pt-6 pb-4`}>
          <h2 className="text-lg font-extrabold mb-3">Leaderboard</h2>
          <LeaderboardPreview entries={rankedLeaderboard} />
        </div>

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

        {/* ── QUESTS ─────────────────────────────────────────────── */}
        <div ref={sectionRefs.quests} className={`${ringClass('quests')} px-4 pt-6 pb-4`}>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="text-lg font-extrabold">Quests</h2>
            <span className="text-xs text-[var(--text-secondary)]">
              {completedQuests.size} completed · resets every 24h
            </span>
          </div>
          {activeQuests.length === 0 ? (
            <div className="glass rounded-2xl px-5 py-10 flex flex-col items-center gap-2 text-center">
              <p className="text-sm font-semibold text-[var(--text-secondary)]">No active quests right now.</p>
              <p className="text-xs text-[var(--text-secondary)]">Check back soon — new quests are published daily.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeQuests.map((quest) => (
                <QuestCard
                  key={quest.id}
                  quest={quest}
                  completed={completedQuests.has(quest.id)}
                  onPlay={setActiveQuest}
                />
              ))}
            </div>
          )}
        </div>

        {/* ── ACHIEVEMENTS ───────────────────────────────────────── */}
        <div ref={sectionRefs.achievements} className={`${ringClass('achievements')} px-4 pt-6 pb-10`}>
          <Achievements stats={achievementStats} />
        </div>
      </AppLayout>

      {/* Quest engine modal */}
      {activeQuest && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <QuestEngine
            quest={activeQuest}
            onComplete={handleQuestComplete}
            onClose={() => setActiveQuest(null)}
          />
        </div>
      )}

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