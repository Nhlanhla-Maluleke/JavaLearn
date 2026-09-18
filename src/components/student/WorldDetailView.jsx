import { useState } from 'react';
import {
  ArrowLeft, Play, CheckCircle2, Lock, Zap,
  RotateCcw, BookOpen, Dumbbell, ChevronLeft, ChevronRight,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import LessonContent from './LessonContent';
import { EXERCISE_LABELS, EXERCISE_XP } from '../../utils/levelUtils';

const TABS = [
  { key: 'content',   label: 'Content',   icon: BookOpen },
  { key: 'exercises', label: 'Exercises', icon: Dumbbell },
];

/**
 * Groups flat lesson items into pages.
 *
 * A "lesson page" = one named lesson with all its content types
 * (reading, example, video) grouped together.
 *
 * How grouping works:
 *   - Lessons that share the same title → same page (reading + example + video).
 *   - Lessons with distinct titles → separate pages (Lesson 1, Lesson 2, …).
 *
 * Order within a page: reading first, then example, then video.
 */
function groupLessonsIntoPages(lessons) {
  if (!lessons || lessons.length === 0) return [];

  const TYPE_ORDER = { reading: 0, example: 1, video: 2 };
  const pages = [];
  const seen = new Map(); // title → page index

  for (const lesson of lessons) {
    const key = lesson.title?.trim() || 'Untitled';
    if (seen.has(key)) {
      pages[seen.get(key)].items.push(lesson);
    } else {
      seen.set(key, pages.length);
      pages.push({ title: key, items: [lesson] });
    }
  }

  // Sort items within each page: reading → example → video
  pages.forEach((page) => {
    page.items.sort((a, b) =>
      (TYPE_ORDER[a.lessonType] ?? 99) - (TYPE_ORDER[b.lessonType] ?? 99)
    );
  });

  return pages;
}

export default function WorldDetailView({ world, completedIds, onPlay, onBack }) {
  const [tab,       setTab]       = useState('content');
  const [pageIndex, setPageIndex] = useState(0);

  const exercises  = world.exercises || [];
  const lessons    = world.lessons   || [];
  const pages      = groupLessonsIntoPages(lessons);
  const hasLessons = pages.length > 0;
  const remaining  = exercises.filter((ex) => !completedIds.has(ex.id));
  const done       = exercises.filter((ex) =>  completedIds.has(ex.id));

  const currentPage = pages[pageIndex] || null;
  const isFirstPage = pageIndex === 0;
  const isLastPage  = pageIndex === pages.length - 1;

  function goToPrev()      { setPageIndex((i) => Math.max(0, i - 1)); window.scrollTo(0, 0); }
  function goToNext()      { setPageIndex((i) => Math.min(pages.length - 1, i + 1)); window.scrollTo(0, 0); }
  function openExercises() { setTab('exercises'); window.scrollTo(0, 0); }

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── Sticky header ───────────────────────────────────────── */}
      <header className="sticky top-0 z-10 glass px-4 py-3 flex items-center gap-3 rounded-none border-x-0 border-t-0">
        <button onClick={onBack} aria-label="Back to world map"
          className="p-1.5 rounded-full hover:bg-[var(--bg-hover)] transition-colors shrink-0">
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

      {/* ── XP bar ──────────────────────────────────────────────── */}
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
      <div className="flex px-4 pt-3 pb-2 gap-2 border-b border-[var(--border)]">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              tab === key
                ? 'bg-[var(--accent-blue)] text-white shadow-[0_0_16px_-4px_var(--accent-blue-glow)]'
                : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}>
            <Icon size={14} />
            {label}
            {key === 'exercises' && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                tab === key ? 'bg-white/20 text-white' : 'bg-[var(--border)] text-[var(--text-secondary)]'
              }`}>
                {done.length}/{world.exerciseCount ?? exercises.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── CONTENT TAB ─────────────────────────────────────────── */}
      {tab === 'content' && (
        <>
          {hasLessons ? (
            <>
              {/* Lesson page — pb-24 keeps content clear of the fixed bottom bar */}
              <div className="px-4 py-5 pb-24 flex flex-col gap-8">

                {/* Lesson heading — only when multiple pages exist */}
                {pages.length > 1 && (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-blue)]">
                      Lesson {pageIndex + 1}
                    </span>
                    <span className="text-sm font-bold text-[var(--text-primary)]">
                      {currentPage.title}
                    </span>
                  </div>
                )}

                {/*
                  Render ALL content for this lesson page in order:
                  Reading → Worked Example → Video.
                  Each is a full LessonContent block with its own type badge.
                */}
                {currentPage.items.map((lesson, i) => (
                  <LessonContent key={lesson.id || i} lesson={lesson} isFirst={i === 0} />
                ))}
              </div>

              {/* Fixed bottom navigator — always visible */}
              <div className="fixed bottom-0 left-0 right-0 z-20
                              bg-[var(--bg-elevated)]/95 backdrop-blur-md
                              border-t border-[var(--border)]
                              px-4 py-3
                              flex items-center justify-between gap-3">

                {/* Prev */}
                <button onClick={goToPrev} disabled={isFirstPage}
                  aria-label="Previous lesson"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                    isFirstPage
                      ? 'text-[var(--text-secondary)] opacity-30 cursor-not-allowed'
                      : 'bg-[var(--bg-hover)] text-[var(--accent-blue)] hover:bg-[var(--accent-blue-soft)]'
                  }`}>
                  <ChevronLeft size={14} /> Prev
                </button>

                {/* Dots + counter */}
                <div className="flex items-center gap-2">
                  {pages.map((_, i) => (
                    <button key={i}
                      onClick={() => { setPageIndex(i); window.scrollTo(0, 0); }}
                      aria-label={`Lesson ${i + 1}`}
                      className={`rounded-full transition-all duration-200 ${
                        i === pageIndex
                          ? 'w-5 h-2 bg-[var(--accent-blue)]'
                          : 'w-2 h-2 bg-[var(--border-strong)] hover:bg-[var(--accent-blue)]'
                      }`}
                    />
                  ))}
                  {pages.length > 1 && (
                    <span className="text-xs text-[var(--text-secondary)] ml-1 font-medium">
                      {pageIndex + 1} / {pages.length}
                    </span>
                  )}
                </div>

                {/* Next / Exercises */}
                <button
                  onClick={isLastPage ? openExercises : goToNext}
                  aria-label={isLastPage ? 'Go to exercises' : 'Next lesson'}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[var(--accent-blue)] text-white hover:opacity-90 transition-opacity">
                  {isLastPage ? 'Exercises' : 'Next'}
                  <ChevronRight size={14} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 py-12 text-center px-4">
              <BookOpen size={32} className="text-[var(--border-strong)]" />
              <p className="text-sm text-[var(--text-secondary)]">
                No lessons published for this world yet.
              </p>
              <Button icon={Dumbbell} onClick={openExercises} variant="secondary">
                Go to exercises
              </Button>
            </div>
          )}
        </>
      )}

      {/* ── EXERCISES TAB ───────────────────────────────────────── */}
      {tab === 'exercises' && (
        <div className="px-4 py-5 flex flex-col gap-4 pb-10">
          {world.unlocked ? (
            <Button size="lg" className="w-full"
              variant={world.isComplete ? 'secondary' : 'primary'}
              icon={world.isComplete ? RotateCcw : Play}
              onClick={onPlay}
              disabled={remaining.length === 0 && !world.isComplete}>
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
            {exercises.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <Dumbbell size={32} className="text-[var(--border-strong)]" />
                <p className="text-sm text-[var(--text-secondary)]">
                  No exercises published for this world yet.
                </p>
              </div>
            ) : (
              exercises.map((ex, i) => {
                const isDone  = completedIds.has(ex.id);
                const xpValue = EXERCISE_XP[ex.type] || 0;
                return (
                  <div key={ex.id}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                      isDone
                        ? 'border-[var(--success-green)] bg-[var(--success-green-soft)]'
                        : world.unlocked ? 'glass' : 'glass opacity-50'
                    }`}>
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
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}