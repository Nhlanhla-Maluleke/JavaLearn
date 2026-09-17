import { useState, useEffect, useRef } from 'react';
import { X, Timer, CheckCircle2, XCircle, Zap } from 'lucide-react';
import Button from '../common/Button';

const QUEST_DURATION_SECONDS = 120;

export default function QuestEngine({ quest, onComplete, onClose }) {
  const parts      = quest.template.split('___');
  const blankCount = parts.length - 1;

  const [values,      setValues]      = useState(Array(blankCount).fill(''));
  const [submitted,   setSubmitted]   = useState(false);
  const [allCorrect,  setAllCorrect]  = useState(false);
  const [results,     setResults]     = useState([]);
  const [attempts,    setAttempts]    = useState(0);
  const [justWrong,   setJustWrong]   = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(QUEST_DURATION_SECONDS);
  const intervalRef   = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) { clearInterval(intervalRef.current); handleAutoExpire(); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const correctAnswers = quest.blanks;

  function grade(currentValues) {
    return currentValues.map((v, i) =>
      v.trim().toLowerCase() === (correctAnswers[i] || '').toLowerCase()
    );
  }

  function handleAutoExpire() {
    const r = grade(values);
    setResults(r);
    setAllCorrect(r.every(Boolean));
    setSubmitted(true);
  }

  function handleSubmit() {
    clearInterval(intervalRef.current);
    const r = grade(values);
    const ok = r.every(Boolean);
    setResults(r);
    setAttempts((a) => a + 1);

    if (ok) {
      setAllCorrect(true);
      setSubmitted(true);
      setJustWrong(false);
    } else {
      // Wrong — reset inputs, restart timer, let them try again
      setJustWrong(true);
      setValues(Array(blankCount).fill(''));
      setSecondsLeft(QUEST_DURATION_SECONDS);
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) { clearInterval(intervalRef.current); handleAutoExpire(); return 0; }
          return s - 1;
        });
      }, 1000);
    }
  }

  function handleFinish() {
    onComplete?.({
      questId:      quest.id,
      xpEarned:     allCorrect ? quest.xp : 0,
      allCorrect,
      correctCount: results.filter(Boolean).length,
      total:        blankCount,
    });
    onClose?.();
  }

  function setBlank(i, val) {
    setJustWrong(false);
    setValues((prev) => prev.map((v, idx) => (idx === i ? val : v)));
  }

  const mins     = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs     = String(secondsLeft % 60).padStart(2, '0');
  const timerRed = secondsLeft <= 30;

  function renderTemplate() {
    return parts.map((part, i) => {
      const lines = part.split('\\n');
      const textNodes = lines.map((line, li) => (
        <span key={li}>{line}{li < lines.length - 1 && <br />}</span>
      ));
      const isCorrectBlank = submitted && allCorrect && results[i];
      return (
        <span key={i}>
          {textNodes}
          {i < blankCount && (
            <input
              type="text"
              value={values[i]}
              onChange={(e) => setBlank(i, e.target.value)}
              disabled={submitted && allCorrect}
              spellCheck={false}
              aria-label={`Blank ${i + 1}`}
              className="inline-block font-mono-code text-sm rounded-md px-2 py-0.5 mx-0.5 outline-none border-b-2 bg-transparent transition-colors"
              style={{
                width: `${Math.max(6, (correctAnswers[i]?.length || 4) + 2)}ch`,
                borderColor: isCorrectBlank ? 'var(--success-green)' : 'var(--accent-blue)',
                color: isCorrectBlank ? 'var(--success-green)' : 'var(--text-primary)',
                backgroundColor: isCorrectBlank ? 'var(--success-green-soft)' : 'transparent',
              }}
            />
          )}
        </span>
      );
    });
  }

  return (
    <div className="w-full max-w-xl bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-lg)] flex flex-col max-h-[92vh]">

      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border)] shrink-0">
        <button onClick={onClose} aria-label="Close quest"
          className="p-1.5 -ml-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
          <X size={18} />
        </button>
        <div className="flex-1">
          <p className="text-xs text-[var(--accent-blue)] font-semibold uppercase tracking-wide">Quest</p>
          <h2 className="font-bold text-[var(--text-primary)]">{quest.title}</h2>
        </div>
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono font-bold text-sm ${
          timerRed ? 'bg-[var(--danger-red-soft)] text-[var(--danger-red)] animate-pulse' : 'bg-[var(--bg-hover)] text-[var(--text-secondary)]'
        }`}>
          <Timer size={14} />{mins}:{secs}
        </div>
        <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl shrink-0"
          style={{ background: 'radial-gradient(circle at 35% 30%, #FFE566 0%, #FFC200 60%, #CC9A00 100%)', boxShadow: '0 0 14px -4px rgba(255,194,0,0.65)' }}>
          <Zap size={12} style={{ color: '#3A2800', fill: '#3A2800' }} />
          <span className="text-xs font-extrabold" style={{ color: '#3A2800' }}>+{quest.xp}</span>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-5 overflow-y-auto flex-1 flex flex-col gap-4">
        <p className="text-sm text-[var(--text-primary)] leading-relaxed">{quest.description}</p>

        {attempts > 0 && !allCorrect && (
          <p className="text-xs text-[var(--text-secondary)]">
            Attempt {attempts + 1} — fill in the blanks and try again.
          </p>
        )}

        <div className="rounded-2xl overflow-hidden border border-[var(--border)] shadow-[var(--shadow-md)]">
          <div className="bg-[var(--bg-sunken)] px-4 py-2.5 flex items-center gap-1.5 border-b border-[var(--border)]">
            <span className="w-3 h-3 rounded-full bg-[var(--danger-red)] opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[var(--xp-amber)] opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[var(--success-green)] opacity-80" />
            <span className="ml-2 text-xs text-[var(--text-secondary)] font-mono-code">Fill in the blanks</span>
          </div>
          <div className="font-mono-code text-[13px] leading-relaxed px-5 py-5 bg-[var(--bg-elevated)] overflow-x-auto whitespace-pre">
            {renderTemplate()}
          </div>
        </div>

        {justWrong && (
          <div className="flex items-start gap-2.5 rounded-xl px-4 py-3 animate-rise-in bg-[var(--danger-red-soft)] border border-[var(--danger-red)]">
            <XCircle size={18} className="text-[var(--danger-red)] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm text-[var(--danger-red)]">Not correct — try again!</p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Your blanks have been cleared. Read the description carefully and try again.
              </p>
            </div>
          </div>
        )}

        {submitted && allCorrect && (
          <div className="flex items-start gap-2.5 rounded-xl px-4 py-3 animate-rise-in bg-[var(--success-green-soft)] border border-[var(--success-green)]">
            <CheckCircle2 size={18} className="text-[var(--success-green)] shrink-0 mt-0.5" />
            <p className="font-semibold text-sm text-[var(--success-green)]">
              Perfect! All {blankCount} blank{blankCount !== 1 ? 's' : ''} correct — +{quest.xp} XP earned
            </p>
          </div>
        )}

        {submitted && !allCorrect && (
          <div className="flex items-start gap-2.5 rounded-xl px-4 py-3 animate-rise-in bg-[var(--danger-red-soft)] border border-[var(--danger-red)]">
            <XCircle size={18} className="text-[var(--danger-red)] shrink-0 mt-0.5" />
            <p className="font-semibold text-sm text-[var(--danger-red)]">
              Time's up — no XP this time. Try again when the quest refreshes.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 pt-4 flex flex-col gap-2.5 shrink-0 border-t border-[var(--border)]">
        {!submitted && (
          <Button className="w-full" size="lg" onClick={handleSubmit}
            disabled={values.every((v) => v.trim() === '')}>
            Submit
          </Button>
        )}
        <Button className="w-full" variant={allCorrect ? 'primary' : 'secondary'} onClick={handleFinish}>
          {allCorrect ? 'Claim XP & close' : 'Close'}
        </Button>
      </div>
    </div>
  );
}