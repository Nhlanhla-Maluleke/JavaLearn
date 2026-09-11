import { useState, useMemo } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import Button from '../common/Button';
import QuestionEditor, { blankQuestionOfType } from './QuestionEditor';
import { getNextWorldNumber } from '../../utils/worldUtils';

const GENERAL_KINDS = [
  { key: 'world',     label: 'World'     },
  { key: 'lesson',    label: 'Lesson'    },
  { key: 'exercises', label: 'Exercises' },
  { key: 'challenge', label: 'Challenge' },
];

// Lessons are only ever authored by first entering a specific World (see
// ContentLibraryList's onEditWorld) — that's the only place the World
// field is naturally already known, so the general "Create content"
// button never offers a Lesson tab at all, and never has to ask.
const GENERAL_KINDS = [
  { key: 'world', label: 'World' },
  { key: 'exercises', label: 'Exercises' },
  { key: 'challenge', label: 'Challenge' },
];

const LESSON_TYPES = [
  { key: 'reading', label: 'Reading' },
  { key: 'video', label: 'Video link' },
  { key: 'example', label: 'Worked example' },
];

const inputClasses =
  'w-full rounded-xl border-2 border-[var(--border-strong)] bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-blue)] transition-colors';

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="text-sm font-semibold mb-1.5 block">{label}</label>
      {children}
      {hint && <p className="text-xs text-[var(--text-secondary)] mt-1">{hint}</p>}
    </div>
  );
}

function blankExample() {
  return { content: '', explanation: '' };
}

/**
 * @param {string[]} worlds - existing world titles in creation order
 *   (oldest first, most recently created last — see LecturerDashboard's
 *   `worldNames`). Only used to suggest the next World number; ignored
 *   entirely when `lockedWorld` is set.
 * @param {string} [lockedWorld] - when the lecturer opened this by
 *   clicking into a specific World, pass that world's title here. This
 *   swaps in the Lesson/Exercises/Challenge tab set (no World tab) and
 *   the World field on every tab, since it's already known.
 *
 * "Exercises" covers 5 of the 6 exercise types a student can encounter
 * (Multiple Choice, True/False, Fill in the Blank, Drag & Drop Matching,
 * Order the Code) — each question independently picks its own type via
 * QuestionEditor. "Challenge" is its own tab for the 6th type, Identify
 * the Error — it's always exactly one timed "spot the bug" exercise, with
 * no type to choose, since that's the whole point of the tab.
 */
export default function CreateContentModal({ worlds, lockedWorld, onCreate, onClose }) {
  const KINDS = lockedWorld ? LOCKED_KINDS : GENERAL_KINDS;

  const [kind, setKind] = useState(lockedWorld ? 'lesson' : 'world');
  const [title, setTitle] = useState('');
  const [worldName, setWorldName] = useState(lockedWorld || worlds[worlds.length - 1] || '');

  // World fields — the number defaults to the next one in sequence as a
  // suggestion, but the lecturer can freely change it (e.g. to leave gaps,
  // or slot a world in at a specific number on purpose).
  const suggestedWorldNumber = useMemo(() => getNextWorldNumber(worlds), [worlds]);
  const [worldNumber, setWorldNumber] = useState(suggestedWorldNumber);
  const [worldNameInput, setWorldNameInput] = useState('');
  const [worldDescription, setWorldDescription] = useState('');
  const [totalXP, setTotalXP] = useState(100);

  // Lesson fields — each sub-type gets its own state so text typed into
  // one never bleeds into another when switching tabs. Worked examples
  // are a list — a lesson can walk through more than one.
  const [lessonType, setLessonType] = useState('reading');
  const [readingBody, setReadingBody] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [examples, setExamples] = useState([blankExample()]);

  // Exercises fields — any mix of 5 general-purpose types
  const [questions, setQuestions] = useState([blankQuestionOfType('multipleChoice')]);

  // Challenge field — always exactly one Identify the Error exercise;
  // there's no type to pick, so there's nothing else to configure here.
  const [challengeQuestion, setChallengeQuestion] = useState(blankQuestionOfType('identifyError'));

  const canSubmit =
    kind === 'world'
      ? worldNameInput.trim().length > 0 && String(worldNumber).trim().length > 0
      : title.trim().length > 0 && worldName.trim().length > 0;

  function updateQuestion(index, nextQuestion) {
    setQuestions((qs) => qs.map((q, i) => (i === index ? nextQuestion : q)));
  }

  function updateExample(index, patch) {
    setExamples((prev) => prev.map((ex, i) => (i === index ? { ...ex, ...patch } : ex)));
  }

  function submit(status) {
    if (kind === 'world') {
      const payload = {
        title: `World ${worldNumber}: ${worldNameInput.trim()}`,
        kind,
        status,
        updatedAt: 'Just now',
        description: worldDescription,
        totalXP: Number(totalXP) || 0,
      };
      onCreate(payload);
      onClose();
      return;
    }

    const base = { title: title.trim(), kind, status, updatedAt: 'Just now' };
    let payload = base;

    if (kind === 'lesson') {
      payload = {
        ...base,
        world: worldName.trim(),
        lessonType,
        body: lessonType === 'video' ? videoUrl : lessonType === 'example' ? examples : readingBody,
      };
    } else if (kind === 'exercises') {
      payload = { ...base, world: worldName.trim(), questions };
    } else if (kind === 'challenge') {
      payload = { ...base, world: worldName.trim(), questions: [challengeQuestion] };
    }

    onCreate(payload);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-lg)] flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div>
            <h2 className="text-lg font-bold">{lockedWorld ? 'Add content' : 'Create content'}</h2>
            {lockedWorld && <p className="text-xs text-[var(--text-secondary)] mt-0.5">to {lockedWorld}</p>}
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
            <X size={18} />
          </button>
        </div>

        <div className="flex gap-1.5 px-5 pt-4">
          {KINDS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setKind(key)}
              className={`text-sm font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                kind === key
                  ? 'bg-[var(--accent-blue)] text-white'
                  : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="px-5 py-4 overflow-y-auto flex-1 flex flex-col gap-4">
          {kind !== 'world' && (
            <Field label="Title">
              <input
                className={inputClasses}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give it a clear, student-facing name"
              />
            </Field>
          )}

          {kind !== 'world' && !lockedWorld && (
            <Field label="World" hint="Pick an existing world or type a new one — it'll be created for this item.">
              <input
                list="worlds-datalist"
                className={inputClasses}
                value={worldName}
                onChange={(e) => setWorldName(e.target.value)}
                placeholder="e.g. World 3: Loops & Arrays"
              />
              <datalist id="worlds-datalist">
                {worlds.map((w) => (
                  <option key={w} value={w} />
                ))}
              </datalist>
            </Field>
          )}

          {kind === 'world' && (
            <>
              <Field label="World number" hint="Suggested as the next in sequence — change it if you want a different number.">
                <input
                  type="number"
                  min={1}
                  className={inputClasses}
                  value={worldNumber}
                  onChange={(e) => setWorldNumber(e.target.value)}
                />
              </Field>
              <Field label="World name">
                <input
                  className={inputClasses}
                  value={worldNameInput}
                  onChange={(e) => setWorldNameInput(e.target.value)}
                  placeholder="e.g. Exceptions & Debugging"
                />
              </Field>
              <Field label="Description">
                <textarea
                  className={`${inputClasses} min-h-[80px] resize-none`}
                  value={worldDescription}
                  onChange={(e) => setWorldDescription(e.target.value)}
                  placeholder="What will students learn in this world?"
                />
              </Field>
              <Field label="Total XP available" hint="Students unlock the next world at 80% of this total.">
                <input
                  type="number"
                  min={0}
                  className={inputClasses}
                  value={totalXP}
                  onChange={(e) => setTotalXP(e.target.value)}
                />
              </Field>
            </>
          )}

          {kind === 'lesson' && (
            <>
              <Field label="Lesson type">
                <div className="flex gap-1.5">
                  {LESSON_TYPES.map(({ key, label }) => (
                    <button
                      key={key}
                      onClick={() => setLessonType(key)}
                      className={`flex-1 text-sm font-medium px-3 py-2 rounded-lg border-2 transition-colors ${
                        lessonType === key
                          ? 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)]'
                          : 'border-[var(--border-strong)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </Field>

              {lessonType === 'reading' && (
                <Field label="Reading content">
                  <textarea
                    className={`${inputClasses} min-h-[120px] resize-none`}
                    value={readingBody}
                    onChange={(e) => setReadingBody(e.target.value)}
                    placeholder="Write the lesson content students will read."
                  />
                </Field>
              )}

              {lessonType === 'video' && (
                <Field label="Video URL">
                  <input
                    className={inputClasses}
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://…"
                  />
                </Field>
              )}

              {lessonType === 'example' && (
                <div className="flex flex-col gap-3">
                  {examples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-[var(--border)] p-3.5 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[var(--text-secondary)]">Example {i + 1}</span>
                        {examples.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setExamples((prev) => prev.filter((_, idx) => idx !== i))}
                            aria-label={`Remove example ${i + 1}`}
                            className="text-[var(--text-secondary)] hover:text-[var(--danger-red)]"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                      <Field label="Example">
                        <textarea
                          className={`${inputClasses} min-h-[100px] resize-none font-mono-code`}
                          value={ex.content}
                          onChange={(e) => updateExample(i, { content: e.target.value })}
                          placeholder={'for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}'}
                        />
                      </Field>
                      <Field label="Explanation">
                        <textarea
                          className={`${inputClasses} min-h-[80px] resize-none`}
                          value={ex.explanation}
                          onChange={(e) => updateExample(i, { explanation: e.target.value })}
                          placeholder="Walk through what the example above does, line by line."
                        />
                      </Field>
                    </div>
                  ))}
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Plus}
                    onClick={() => setExamples((prev) => [...prev, blankExample()])}
                    className="self-start"
                  >
                    Add example
                  </Button>
                </div>
              )}
            </>
          )}

          {kind === 'exercises' && (
            <div className="flex flex-col gap-3">
              {questions.map((q, qIndex) => (
                <QuestionEditor
                  key={qIndex}
                  index={qIndex}
                  question={q}
                  removable={questions.length > 1}
                  onChange={(next) => updateQuestion(qIndex, next)}
                  onRemove={() => setQuestions((qs) => qs.filter((_, i) => i !== qIndex))}
                />
              ))}
              <Button
                variant="secondary"
                size="sm"
                icon={Plus}
                onClick={() => setQuestions((qs) => [...qs, blankQuestionOfType('multipleChoice')])}
                className="self-start"
              >
                Add exercise
              </Button>
            </div>
          )}

          {kind === 'challenge' && (
            <div className="flex flex-col gap-2">
              <p className="text-xs text-[var(--text-secondary)] -mt-1">
                Challenges are always the timed "spot the bug" format — students click the buggy
                line before time runs out.
              </p>
              <QuestionEditor
                index={0}
                question={challengeQuestion}
                onChange={setChallengeQuestion}
                removable={false}
                hideTypeSelector
              />
            </div>
          )}
        </div>

        <div className="flex gap-2.5 px-5 py-4 border-t border-[var(--border)]">
          <Button variant="secondary" className="flex-1" onClick={() => submit('draft')} disabled={!canSubmit}>
            Save as draft
          </Button>
          <Button className="flex-1" onClick={() => submit('published')} disabled={!canSubmit}>
            Publish
          </Button>
        </div>
      </div>
    </div>
  );
}