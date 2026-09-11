import { useState } from 'react';
import { ArrowLeft, Play, CheckCircle2, Lock, Zap, RotateCcw, BookOpen, Dumbbell } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import LessonContent from './LessonContent';
import { EXERCISE_LABELS, EXERCISE_XP } from '../../utils/levelUtils';

const TABS = [
  { key: 'content',   label: 'Content',   icon: BookOpen },
  { key: 'exercises', label: 'Exercises', icon: Dumbbell },
];

export default function WorldDetailView({ world, completedIds, onPlay, onBack }) {
  const [tab, setTab] = useState('content');
  const hasLessons = world.lessons && world.lessons.length > 0;
  const remaining  = world.exercises.filter((ex) => !completedIds.has(ex.id));
  const done       = world.exercises.filter((ex) =>  completedIds.has(ex.id));

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Sticky glassmorphism header ─────────────────────────── */}
      <header className="sticky top-0 z-10 glass px-4 py-3 flex items-center gap-3 rounded-none border-x-0 border-t-0">
        <button
          onClick={onBack}
          aria-label="Back to world map"
          className="p-1.5 rounded-full hover:bg-[var(--bg-hover)] transition-colors shrink-0"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-extrabold truncate">
            World {world.number}: {world.name}
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">{world.description}</p>
        </div>
        {world.isComplete && <Badge tone="green" icon={CheckCircle2}>Complete</Badge>}
      </header>

      {/* ── XP bar — always above the tabs ─────────────────────── */}
      <div className="px-4 pt-4 pb-3 border-b border-[var(--border)]">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">XP Progress</span>
          <span className="text-xs font-bold text-[var(--accent-blue)]">
            {world.earnedXP} / {world.totalXP} XP
          </span>
        </div>
        <ProgressBar
          percent={world.percent}
          colorVar={world.isComplete ? '--success-green' : '--accent-blue'}
          height="h-2"
        />
        {!world.unlocksNext && world.unlocked && world.number < 3 && (
          <p className="text-xs text-[var(--text-secondary)] mt-1.5">
            Earn {world.xpToUnlockNext} more XP to unlock World {world.number + 1}.
          </p>
        )}
        {world.unlocksNext && !world.isComplete && (
          <p className="text-xs text-[var(--success-green)] mt-1.5 font-medium">
            World {world.number + 1} unlocked — keep going!
          </p>
        )}
      </div>

      {/* ── Tab switcher ────────────────────────────────────────── */}
      <div className="flex px-4 pt-3 pb-2 gap-2">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              tab === key
                ? 'bg-[var(--accent-blue)] text-white shadow-[0_0_16px_-4px_var(--accent-blue-glow)]'
                : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon size={14} />
            {label}
            {key === 'exercises' && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                tab === key
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--border)] text-[var(--text-secondary)]'
              }`}>
                {done.length}/{world.exerciseCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── CONTENT TAB ─────────────────────────────────────────── */}
      {tab === 'content' && (
        <div className="px-4 py-5 flex flex-col">
          {hasLessons ? (
            <>
              {world.lessons.map((lesson, i) => (
                <LessonContent key={lesson.id} lesson={lesson} isFirst={i === 0} />
              ))}
              <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col items-center gap-3 text-center">
                <p className="text-sm text-[var(--text-secondary)]">
                  Ready to put it into practice?
                </p>
                <Button icon={Dumbbell} onClick={() => setTab('exercises')} variant="secondary">
                  Go to exercises
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <BookOpen size={32} className="text-[var(--border-strong)]" />
              <p className="text-sm text-[var(--text-secondary)]">
                No lessons published for this world yet.
              </p>
              <Button icon={Dumbbell} onClick={() => setTab('exercises')} variant="secondary">
                Go to exercises
              </Button>
            </div>
          )}
        </div>
      )}

      {/* ── EXERCISES TAB ───────────────────────────────────────── */}
      {tab === 'exercises' && (
        <div className="px-4 py-5 flex flex-col gap-4 pb-10">
          {world.unlocked ? (
            <Button
              size="lg"
              className="w-full"
              variant={world.isComplete ? 'secondary' : 'primary'}
              icon={world.isComplete ? RotateCcw : Play}
              onClick={onPlay}
              disabled={remaining.length === 0 && !world.isComplete}
            >
              {world.isComplete
                ? 'Practice again'
                : done.length > 0
                ? `Continue — ${remaining.length} left`
                : `Start World ${world.number}`}
            </Button>
          ) : (
            <div className="flex items-start gap-2.5 glass rounded-xl px-4 py-3">
              <Lock size={15} className="text-[var(--text-secondary)] shrink-0 mt-0.5" />
              <p className="text-sm text-[var(--text-secondary)]">
                Complete 80% of the previous world's XP to unlock this one.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {world.exercises.map((ex, i) => {
              const isDone  = completedIds.has(ex.id);
              const xpValue = EXERCISE_XP[ex.type] || 0;
              return (
                <div
                  key={ex.id}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                    isDone
                      ? 'border-[var(--success-green)] bg-[var(--success-green-soft)]'
                      : world.unlocked
                      ? 'glass'
                      : 'glass opacity-50'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-[var(--bg-hover)]">
                    {isDone ? (
                      <CheckCircle2 size={16} className="text-[var(--success-green)]" />
                    ) : !world.unlocked ? (
                      <Lock size={14} className="text-[var(--text-secondary)]" />
                    ) : (
                      <span className="text-xs font-bold text-[var(--text-secondary)]">{i + 1}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${isDone ? 'line-through text-[var(--text-secondary)]' : ''}`}>
                      {ex.prompt || ex.promptLabel || `Exercise ${i + 1}`}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">{EXERCISE_LABELS[ex.type]}</p>
                  </div>
                  <span className={`text-xs font-bold flex items-center gap-0.5 shrink-0 ${
                    isDone ? 'text-[var(--success-green)]' : 'text-[var(--xp-amber)]'
                  }`}>
                    <Zap size={11} fill={isDone ? 'var(--success-green)' : 'var(--xp-amber)'} />
                    {isDone ? `+${xpValue}` : `${xpValue} XP`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
