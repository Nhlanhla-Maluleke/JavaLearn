import { useState, useMemo } from 'react';
import { X, Plus, Trash2, BookOpen, Dumbbell, Swords, Globe } from 'lucide-react';
import Button from '../common/Button';
import QuestionEditor, { blankQuestionOfType } from './QuestionEditor';
import { getNextWorldNumber } from '../../utils/worldUtils';

const CONTENT_TABS = [
  { key: 'lesson',    label: 'Lesson',    icon: BookOpen },
  { key: 'exercises', label: 'Exercises', icon: Dumbbell },
  { key: 'challenge', label: 'Challenge', icon: Swords   },
];

const inputClasses =
  'w-full rounded-xl border-2 border-[var(--border-strong)] bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-blue)] transition-colors';

function Field({ label, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold">{label}</label>
      {children}
      {hint && <p className="text-xs text-[var(--text-secondary)]">{hint}</p>}
    </div>
  );
}

function blankExample() { return { content: '', explanation: '' }; }

function extractBlanks(template, answer) {
  const parts = template.split('___');
  if (parts.length < 2) return [];
  let remaining = answer;
  const blanks = [];
  for (let i = 0; i < parts.length - 1; i++) {
    const before = parts[i];
    const after  = parts[i + 1] || '';
    const start  = remaining.indexOf(before);
    if (start === -1) { blanks.push(''); continue; }
    remaining = remaining.slice(start + before.length);
    const end = after ? remaining.indexOf(after) : remaining.length;
    blanks.push(end === -1 ? '' : remaining.slice(0, end).trim());
    if (after) remaining = remaining.slice(Math.max(0, end));
  }
  return blanks;
}

export default function CreateContentModal({
  worlds, lockedWorld, editItem, onCreate, onSave, onClose,
}) {
  const isEditing = !!editItem;

  const resolveTopKind = () => {
    if (isEditing) {
      return (editItem.kind === 'lesson' || editItem.kind === 'exercises' || editItem.kind === 'challenge')
        ? 'world' : editItem.kind;
    }
    return 'world';
  };
  const [topKind, setTopKind] = useState(resolveTopKind);

  const [worldMode, setWorldMode] = useState(
    lockedWorld ? 'pick'
    : isEditing && editItem?.kind === 'world' ? 'edit'
    : 'pick'
  );

  const [pickedWorld, setPickedWorld] = useState(
    lockedWorld || (isEditing ? editItem.world || '' : worlds[0] || '')
  );

  const [contentTab, setContentTab] = useState(
    isEditing
      ? editItem.kind === 'lesson'    ? 'lesson'
      : editItem.kind === 'challenge' ? 'challenge'
      : 'exercises'
      : 'lesson'
  );

  const suggestedNumber = useMemo(() => getNextWorldNumber(worlds), [worlds]);
  const [worldNumber,      setWorldNumber]      = useState(
    isEditing && editItem.kind === 'world'
      ? Number(editItem.title.match(/^World (\d+):/)?.[1] || suggestedNumber)
      : suggestedNumber
  );
  const [worldNameInput,   setWorldNameInput]   = useState(
    isEditing && editItem.kind === 'world' ? editItem.title.replace(/^World \d+: /, '') : ''
  );
  const [worldDescription, setWorldDescription] = useState(
    isEditing && editItem.kind === 'world' ? editItem.description || '' : ''
  );
  const [totalXP, setTotalXP] = useState(
    isEditing && editItem.kind === 'world' ? editItem.totalXP || 100 : 100
  );

  const worldContent = (isEditing && editItem.kind === 'world' && editItem._content) || [];
  const wLessons   = worldContent.filter((i) => i.kind === 'lesson');
  const wExercises = worldContent.find((i) => i.kind === 'exercises');
  const wChallenge = worldContent.find((i) => i.kind === 'challenge');

  // ── LESSON PAGES ────────────────────────────────────────────────
  // Each card = one lesson page (reading + example + video grouped).
  // Different titles = different pages the student navigates with Prev/Next.

  function blankLessonPage() {
    return {
      _id: `new-${Date.now()}-${Math.random()}`,
      title: '',
      reading: { enabled: true,  body: '' },
      example: { enabled: false, body: [blankExample()] },
      video:   { enabled: false, url: '' },
    };
  }

  function groupItemsIntoPages(items) {
    const pages = [];
    const seen = new Map();
    for (const item of items) {
      const key = item.title?.trim() || 'Untitled';
      if (!seen.has(key)) {
        seen.set(key, pages.length);
        pages.push({
          _id: item.id || `new-${Date.now()}-${Math.random()}`,
          title: key,
          reading: { enabled: false, body: '',              ids: [] },
          example: { enabled: false, body: [blankExample()], ids: [] },
          video:   { enabled: false, url: '',               ids: [] },
        });
      }
      const page = pages[seen.get(key)];
      if (item.lessonType === 'reading') {
        page.reading = { enabled: true, body: item.body || '', ids: [item.id] };
      } else if (item.lessonType === 'example') {
        page.example = { enabled: true, body: Array.isArray(item.body) ? item.body : [blankExample()], ids: [item.id] };
      } else if (item.lessonType === 'video') {
        page.video = { enabled: true, url: item.body || '', ids: [item.id] };
      }
    }
    return pages;
  }

  const initialLessons = isEditing && editItem.kind === 'lesson'
    ? [{
        _id: editItem.id || `new-${Date.now()}`,
        title: editItem.title || '',
        reading: { enabled: editItem.lessonType === 'reading', body: editItem.lessonType === 'reading' ? editItem.body || '' : '', ids: [editItem.id] },
        example: { enabled: editItem.lessonType === 'example', body: editItem.lessonType === 'example' ? (Array.isArray(editItem.body) ? editItem.body : [blankExample()]) : [blankExample()], ids: [editItem.id] },
        video:   { enabled: editItem.lessonType === 'video',   url:  editItem.lessonType === 'video'   ? editItem.body || '' : '', ids: [editItem.id] },
      }]
    : wLessons.length > 0
    ? groupItemsIntoPages(wLessons)
    : [blankLessonPage()];

  const [lessons, setLessons] = useState(initialLessons);

  function addLesson()            { setLessons((prev) => [...prev, blankLessonPage()]); }
  function removeLesson(idx)      { setLessons((prev) => prev.filter((_, i) => i !== idx)); }
  function updateLesson(idx, patch) { setLessons((prev) => prev.map((l, i) => i === idx ? { ...l, ...patch } : l)); }
  function updateLessonSection(idx, section, patch) {
    setLessons((prev) => prev.map((l, i) => i !== idx ? l : { ...l, [section]: { ...l[section], ...patch } }));
  }
  function updateLessonExample(li, ei, patch) {
    setLessons((prev) => prev.map((l, i) => i !== li ? l : {
      ...l, example: { ...l.example, body: l.example.body.map((ex, j) => j === ei ? { ...ex, ...patch } : ex) },
    }));
  }

  const [exTitle,   setExTitle]   = useState(isEditing && editItem.kind === 'exercises' ? editItem.title : wExercises ? wExercises.title : '');
  const [questions, setQuestions] = useState(
    isEditing && editItem.kind === 'exercises' && Array.isArray(editItem.questions) ? editItem.questions
    : wExercises && Array.isArray(wExercises.questions) ? wExercises.questions
    : [blankQuestionOfType('multipleChoice')]
  );

  const [chTitle,           setChTitle]           = useState(isEditing && editItem.kind === 'challenge' ? editItem.title : wChallenge ? wChallenge.title : '');
  const [challengeQuestion, setChallengeQuestion] = useState(
    isEditing && editItem.kind === 'challenge' && editItem.questions?.[0] ? editItem.questions[0]
    : wChallenge && wChallenge.questions?.[0] ? wChallenge.questions[0]
    : blankQuestionOfType('identifyError')
  );

  const [questTitle,       setQuestTitle]       = useState(isEditing && editItem.kind === 'quest' ? editItem.title       : '');
  const [questDescription, setQuestDescription] = useState(isEditing && editItem.kind === 'quest' ? editItem.description : '');
  const [questTemplate,    setQuestTemplate]    = useState(isEditing && editItem.kind === 'quest' ? editItem.template    : '');
  const [questAnswer,      setQuestAnswer]      = useState(isEditing && editItem.kind === 'quest' ? editItem.answer      : '');

  function updateQ(i, next) { setQuestions((qs) => qs.map((q, idx) => idx === i ? next : q)); }

  const effectiveWorld = worldMode === 'new'
    ? `World ${worldNumber}: ${worldNameInput.trim()}`
    : worldMode === 'edit' ? editItem?.title || pickedWorld
    : pickedWorld;

  const isSavingWorldEdit = isEditing && editItem?.kind === 'world';

  const canSubmit = (() => {
    if (topKind === 'quest') return !!(questTitle.trim() && questTemplate.trim() && questAnswer.trim());
    if (topKind === 'world') {
      if (isSavingWorldEdit) return worldNameInput.trim().length > 0;
      if (worldMode === 'new'  && !worldNameInput.trim()) return false;
      if (worldMode === 'pick' && !pickedWorld)           return false;
      if (contentTab === 'lesson')    return lessons.some((l) => l.title.trim().length > 0 && (l.reading.enabled || l.example.enabled || l.video.enabled));
      if (contentTab === 'exercises') return exTitle.trim().length > 0;
      if (contentTab === 'challenge') return chTitle.trim().length > 0;
    }
    return false;
  })();

  function buildLessonPayloads(world) {
    const payloads = [];
    lessons.filter((l) => l.title.trim().length > 0).forEach((l) => {
      const title = l.title.trim();
      if (l.reading.enabled && l.reading.body.trim())
        payloads.push({ id: l.reading.ids?.[0], title, kind: 'lesson', lessonType: 'reading', status: 'published', updatedAt: 'Just now', world, body: l.reading.body });
      if (l.example.enabled && l.example.body.length > 0)
        payloads.push({ id: l.example.ids?.[0], title, kind: 'lesson', lessonType: 'example', status: 'published', updatedAt: 'Just now', world, body: l.example.body });
      if (l.video.enabled && l.video.url.trim())
        payloads.push({ id: l.video.ids?.[0],   title, kind: 'lesson', lessonType: 'video',   status: 'published', updatedAt: 'Just now', world, body: l.video.url });
    });
    return payloads;
  }

  function buildContentPayload() {
    const world = effectiveWorld;
    if (contentTab === 'lesson')    { const all = buildLessonPayloads(world); return all.length > 0 ? all[0] : {}; }
    if (contentTab === 'exercises') return { title: exTitle.trim(), kind: 'exercises', status: 'published', updatedAt: 'Just now', world, questions };
    if (contentTab === 'challenge') return { title: chTitle.trim(), kind: 'challenge', status: 'published', updatedAt: 'Just now', world, questions: [challengeQuestion] };
    return {};
  }

  function buildPayload(status) {
    if (topKind === 'quest') {
      return {
        title: questTitle.trim(), kind: 'quest', status: 'published', updatedAt: 'Just now',
        description: questDescription.trim(), template: questTemplate, answer: questAnswer,
        blanks: extractBlanks(questTemplate, questAnswer), xp: 20,
        publishedAt: new Date().toISOString(),
        expiresAt:   new Date(Date.now() + 24*60*60*1000).toISOString(),
      };
    }
    if (isSavingWorldEdit) {
      return {
        title: `World ${worldNumber}: ${worldNameInput.trim()}`,
        kind: 'world', status: 'published', updatedAt: 'Just now',
        description: worldDescription, totalXP: Number(totalXP) || 0,
      };
    }
    return buildContentPayload(status);
  }

  function submit(status) {
    if (worldMode === 'new' && !isEditing) {
      const worldTitle = `World ${worldNumber}: ${worldNameInput.trim()}`;
      onCreate?.({ title: worldTitle, kind: 'world', status, updatedAt: 'Just now', description: worldDescription, totalXP: Number(totalXP) || 0 });
      if (contentTab === 'lesson') { buildLessonPayloads(worldTitle).forEach((l) => onCreate?.(l)); }
      else { const c = buildContentPayload(); if (c.title) onCreate?.(c); }
      onClose(); return;
    }
    if (isSavingWorldEdit) {
      const worldPayload = buildPayload(status);
      let contentUpdates = [];
      if (contentTab === 'lesson') {
        contentUpdates = buildLessonPayloads(effectiveWorld).map((l, i) => ({ ...l, id: l.id || `c-lesson-${Date.now()}-${i}` }));
      } else {
        const c = buildContentPayload();
        const existing = contentTab === 'exercises' ? wExercises : wChallenge;
        if (c.title) contentUpdates = [{ ...c, id: existing?.id || `c-${Date.now()}` }];
      }
      onSave?.({ ...editItem, ...worldPayload, _contentUpdates: contentUpdates });
      onClose(); return;
    }
    if (contentTab === 'lesson') {
      buildLessonPayloads(effectiveWorld).forEach((l) => onCreate?.({ ...l, id: `c-${Date.now()}-${Math.random()}` }));
      onClose(); return;
    }
    const payload = buildPayload(status);
    if (isEditing) { onSave?.({ ...editItem, ...payload }); }
    else            { onCreate?.(payload); }
    onClose();
  }

  const headerTitle = isEditing ? 'Edit content' : lockedWorld ? `Add to ${lockedWorld}` : 'Create content';

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[var(--bg-elevated)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-lg)] flex flex-col max-h-[95vh]">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)] shrink-0">
          <div>
            <h2 className="text-lg font-bold">{headerTitle}</h2>
            {isEditing && editItem.world && <p className="text-xs text-[var(--text-secondary)] mt-0.5">in {editItem.world}</p>}
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]"><X size={18} /></button>
        </div>

        {/* Top tabs: World | Quest */}
        {!isEditing && !lockedWorld && (
          <div className="flex gap-2 px-5 pt-4 shrink-0">
            {[{ key: 'world', label: 'World', icon: Globe }, { key: 'quest', label: 'Quest', icon: Swords }].map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setTopKind(key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${topKind === key ? 'bg-[var(--accent-blue)] text-white' : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
                <Icon size={15} />{label}
              </button>
            ))}
          </div>
        )}

        {/* Scrollable body */}
        <div className="px-5 py-4 overflow-y-auto flex-1 flex flex-col gap-5">

          {/* ══ WORLD TAB ══ */}
          {topKind === 'world' && (
            <div className="flex flex-col gap-5">

              {/* Editing world meta — collapsible */}
              {isSavingWorldEdit && (
                <details className="rounded-xl border border-[var(--border-strong)] overflow-hidden">
                  <summary className="flex items-center justify-between px-4 py-3 cursor-pointer select-none bg-[var(--bg-sunken)] hover:bg-[var(--bg-hover)] transition-colors">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xs font-bold text-[var(--accent-blue)] shrink-0">World details</span>
                      <span className="text-xs text-[var(--text-secondary)] truncate">{editItem.title}</span>
                    </div>
                    <span className="text-[10px] text-[var(--text-secondary)] shrink-0 ml-2">click to expand</span>
                  </summary>
                  <div className="flex flex-col gap-3 px-4 py-4">
                    <Field label="World number"><input type="number" min={1} className={inputClasses} value={worldNumber} onChange={(e) => setWorldNumber(e.target.value)} /></Field>
                    <Field label="World name"><input className={inputClasses} value={worldNameInput} onChange={(e) => setWorldNameInput(e.target.value)} placeholder="e.g. Exceptions & Debugging" /></Field>
                    <Field label="Description"><textarea className={`${inputClasses} min-h-[60px] resize-none`} value={worldDescription} onChange={(e) => setWorldDescription(e.target.value)} placeholder="What will students learn?" /></Field>
                    <Field label="Total XP" hint="Students unlock the next world at 80% of this total."><input type="number" min={0} className={inputClasses} value={totalXP} onChange={(e) => setTotalXP(e.target.value)} /></Field>
                  </div>
                </details>
              )}

              {/* Mode switcher + world picker */}
              {!isSavingWorldEdit && (
                <>
                  {!lockedWorld && !isEditing && (
                    <div className="flex gap-1.5">
                      {[{ key: 'pick', label: 'Add to existing world' }, { key: 'new', label: 'Create new world' }].map(({ key, label }) => (
                        <button key={key} onClick={() => setWorldMode(key)}
                          className={`flex-1 text-xs font-semibold px-3 py-2.5 rounded-xl border-2 transition-colors ${worldMode === key ? 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]' : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                  {worldMode === 'pick' && !isEditing && (
                    <Field label="World" hint="Content will be added to this world.">
                      <select className={`${inputClasses} bg-[var(--bg-elevated)]`} value={pickedWorld} onChange={(e) => setPickedWorld(e.target.value)}>
                        {worlds.length === 0 ? <option value="">No worlds yet — create one first</option> : worlds.map((w) => <option key={w} value={w}>{w}</option>)}
                      </select>
                    </Field>
                  )}
                  {worldMode === 'new' && !isEditing && (
                    <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] p-4 bg-[var(--bg-sunken)]">
                      <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">New world details</p>
                      <Field label="World number" hint="Suggested as next in sequence."><input type="number" min={1} className={inputClasses} value={worldNumber} onChange={(e) => setWorldNumber(e.target.value)} /></Field>
                      <Field label="World name"><input className={inputClasses} value={worldNameInput} onChange={(e) => setWorldNameInput(e.target.value)} placeholder="e.g. Exceptions & Debugging" /></Field>
                      <Field label="Description"><textarea className={`${inputClasses} min-h-[60px] resize-none`} value={worldDescription} onChange={(e) => setWorldDescription(e.target.value)} placeholder="What will students learn in this world?" /></Field>
                      <Field label="Total XP" hint="Students unlock the next world at 80% of this total."><input type="number" min={0} className={inputClasses} value={totalXP} onChange={(e) => setTotalXP(e.target.value)} /></Field>
                    </div>
                  )}
                </>
              )}

              {/* Content sub-tabs */}
              <div>
                <p className="text-xs font-semibold text-[var(--text-secondary)] mb-2">
                  {isSavingWorldEdit ? 'World content — edit then republish' : 'Add content to this world'}
                </p>
                <div className="flex gap-1.5">
                  {CONTENT_TABS.map(({ key, label, icon: Icon }) => (
                    <button key={key} onClick={() => setContentTab(key)}
                      className={`flex items-center gap-1.5 flex-1 justify-center text-xs font-semibold px-3 py-2.5 rounded-xl border-2 transition-colors ${contentTab === key ? 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]' : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
                      <Icon size={13} />{label}
                      {isSavingWorldEdit && ((key === 'lesson' && wLessons.length > 0) || (key === 'exercises' && wExercises) || (key === 'challenge' && wChallenge))
                        ? <span className="w-1.5 h-1.5 rounded-full bg-[var(--success-green)] shrink-0" /> : null}
                    </button>
                  ))}
                </div>
              </div>

              {/* ── LESSON sub-tab ── */}
              {contentTab === 'lesson' && (
                <div className="flex flex-col gap-4">
                  <div className="bg-[var(--bg-sunken)] rounded-xl px-3.5 py-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Each card is one <strong className="text-[var(--text-primary)]">lesson page</strong> the student sees (Reading + Example + Video together).
                    Press <strong className="text-[var(--text-primary)]">Add new lesson</strong> to add a second page the student reaches by pressing Next.
                  </div>

                  {lessons.map((lesson, li) => (
                    <div key={lesson._id} className="rounded-xl border-2 border-[var(--border-strong)] p-4 flex flex-col gap-4">
                      {/* Card header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[var(--accent-blue)] text-white text-[10px] font-bold flex items-center justify-center shrink-0">{li + 1}</span>
                          <span className="text-sm font-bold text-[var(--text-primary)]">{lesson.title || `Lesson ${li + 1}`}</span>
                        </div>
                        {lessons.length > 1 && (
                          <button type="button" onClick={() => removeLesson(li)} className="text-[var(--text-secondary)] hover:text-[var(--danger-red)] transition-colors p-1"><Trash2 size={14} /></button>
                        )}
                      </div>

                      <Field label="Lesson title" hint="Use a different title for each lesson page — students see this as the heading.">
                        <input className={inputClasses} value={lesson.title} onChange={(e) => updateLesson(li, { title: e.target.value })} placeholder="e.g. Variables & Primitive Types" />
                      </Field>

                      {/* Reading */}
                      <div className={`rounded-xl border-2 p-3.5 flex flex-col gap-3 transition-colors ${lesson.reading.enabled ? 'border-[var(--accent-blue)] bg-[var(--accent-blue-soft)]/30' : 'border-[var(--border-strong)]'}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--accent-blue)] uppercase tracking-wide">Reading</span>
                          <button type="button" onClick={() => updateLessonSection(li, 'reading', { enabled: !lesson.reading.enabled })}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${lesson.reading.enabled ? 'bg-[var(--accent-blue)] text-white' : 'bg-[var(--bg-hover)] text-[var(--text-secondary)]'}`}>
                            {lesson.reading.enabled ? 'On' : 'Off'}
                          </button>
                        </div>
                        {lesson.reading.enabled && (
                          <textarea className={`${inputClasses} min-h-[100px] resize-none`} value={lesson.reading.body}
                            onChange={(e) => updateLessonSection(li, 'reading', { body: e.target.value })}
                            placeholder="Write the lesson theory the student reads first." />
                        )}
                      </div>

                      {/* Worked Example */}
                      <div className={`rounded-xl border-2 p-3.5 flex flex-col gap-3 transition-colors ${lesson.example.enabled ? 'border-[var(--xp-amber)] bg-[var(--xp-amber-soft)]/20' : 'border-[var(--border-strong)]'}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--xp-amber)] uppercase tracking-wide">Worked Example</span>
                          <button type="button" onClick={() => updateLessonSection(li, 'example', { enabled: !lesson.example.enabled })}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${lesson.example.enabled ? 'bg-[var(--xp-amber)] text-black' : 'bg-[var(--bg-hover)] text-[var(--text-secondary)]'}`}>
                            {lesson.example.enabled ? 'On' : 'Off'}
                          </button>
                        </div>
                        {lesson.example.enabled && (
                          <div className="flex flex-col gap-3">
                            {lesson.example.body.map((ex, ei) => (
                              <div key={ei} className="rounded-lg border border-[var(--border)] p-3 flex flex-col gap-2 bg-[var(--bg-elevated)]">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs text-[var(--text-secondary)]">Example {ei + 1}</span>
                                  {lesson.example.body.length > 1 && (
                                    <button type="button" onClick={() => updateLessonSection(li, 'example', { body: lesson.example.body.filter((_, i) => i !== ei) })} className="text-[var(--text-secondary)] hover:text-[var(--danger-red)]"><Trash2 size={13} /></button>
                                  )}
                                </div>
                                <Field label="Code">
                                  <textarea className={`${inputClasses} min-h-[80px] resize-none font-mono-code`} value={ex.content}
                                    onChange={(e) => updateLessonExample(li, ei, { content: e.target.value })}
                                    placeholder={"for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}"} />
                                </Field>
                                <Field label="Explanation">
                                  <textarea className={`${inputClasses} min-h-[60px] resize-none`} value={ex.explanation}
                                    onChange={(e) => updateLessonExample(li, ei, { explanation: e.target.value })}
                                    placeholder="Walk through what the example does." />
                                </Field>
                              </div>
                            ))}
                            <Button variant="secondary" size="sm" icon={Plus} className="self-start"
                              onClick={() => updateLessonSection(li, 'example', { body: [...lesson.example.body, blankExample()] })}>
                              Add example
                            </Button>
                          </div>
                        )}
                      </div>

                      {/* Video */}
                      <div className={`rounded-xl border-2 p-3.5 flex flex-col gap-3 transition-colors ${lesson.video.enabled ? 'border-[var(--danger-red)] bg-[var(--danger-red-soft)]/20' : 'border-[var(--border-strong)]'}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--danger-red)] uppercase tracking-wide">Video</span>
                          <button type="button" onClick={() => updateLessonSection(li, 'video', { enabled: !lesson.video.enabled })}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${lesson.video.enabled ? 'bg-[var(--danger-red)] text-white' : 'bg-[var(--bg-hover)] text-[var(--text-secondary)]'}`}>
                            {lesson.video.enabled ? 'On' : 'Off'}
                          </button>
                        </div>
                        {lesson.video.enabled && (
                          <input className={inputClasses} value={lesson.video.url}
                            onChange={(e) => updateLessonSection(li, 'video', { url: e.target.value })}
                            placeholder="https://www.youtube.com/watch?v=…" />
                        )}
                      </div>
                    </div>
                  ))}

                  <Button variant="secondary" size="sm" icon={Plus} onClick={addLesson} className="self-start">
                    Add new lesson
                  </Button>
                </div>
              )}

              {/* ── EXERCISES sub-tab ── */}
              {contentTab === 'exercises' && (
                <div className="flex flex-col gap-3">
                  <Field label="Exercise set title"><input className={inputClasses} value={exTitle} onChange={(e) => setExTitle(e.target.value)} placeholder="e.g. Java Basics Quiz" /></Field>
                  {questions.map((q, i) => (
                    <QuestionEditor key={i} index={i} question={q} removable={questions.length > 1}
                      onChange={(next) => updateQ(i, next)}
                      onRemove={() => setQuestions((qs) => qs.filter((_, idx) => idx !== i))} />
                  ))}
                  <Button variant="secondary" size="sm" icon={Plus} className="self-start"
                    onClick={() => setQuestions((qs) => [...qs, blankQuestionOfType('multipleChoice')])}>
                    Add exercise
                  </Button>
                </div>
              )}

              {/* ── CHALLENGE sub-tab ── */}
              {contentTab === 'challenge' && (
                <div className="flex flex-col gap-3">
                  <Field label="Challenge title"><input className={inputClasses} value={chTitle} onChange={(e) => setChTitle(e.target.value)} placeholder="e.g. Spot the Off-by-One" /></Field>
                  <p className="text-xs text-[var(--text-secondary)] -mt-1">Challenges are the timed "spot the bug" format — students click the buggy line before time runs out.</p>
                  <QuestionEditor index={0} question={challengeQuestion} onChange={setChallengeQuestion} removable={false} hideTypeSelector />
                </div>
              )}
            </div>
          )}

          {/* ══ QUEST TAB ══ */}
          {topKind === 'quest' && (
            <div className="flex flex-col gap-4">
              <div className="bg-[var(--accent-blue-soft)] border border-[var(--border-strong)] rounded-xl px-4 py-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                A quest gives students a template with blanks marked{' '}
                <code className="font-mono-code bg-[var(--bg-sunken)] px-1 rounded">___</code>.
                {' '}Fill every blank before a 2-minute timer runs out. All blanks must match to earn{' '}
                <strong className="text-[var(--text-primary)]">20 XP</strong>.
                Live for <strong className="text-[var(--text-primary)]">24 hours</strong>.
              </div>
              <Field label="Quest title"><input className={inputClasses} value={questTitle} onChange={(e) => setQuestTitle(e.target.value)} placeholder="e.g. Print a Greeting" /></Field>
              <Field label="Description" hint="Tell the student exactly what the completed result should produce.">
                <textarea className={`${inputClasses} min-h-[72px] resize-none`} value={questDescription} onChange={(e) => setQuestDescription(e.target.value)} placeholder="e.g. Complete the program so it prints exactly: Hello, Java!" />
              </Field>
              <Field label="Text template" hint="Use ___ wherever the student fills in. Can be code, a sentence, or a formula.">
                <textarea className={`${inputClasses} min-h-[140px] resize-none font-mono-code text-[13px]`} value={questTemplate} onChange={(e) => setQuestTemplate(e.target.value)} placeholder={'System.out.___(\"Hello, ___!\");'} />
              </Field>
              <Field label="Correct answer" hint="The fully completed version used to grade each blank.">
                <textarea className={`${inputClasses} min-h-[140px] resize-none font-mono-code text-[13px]`} value={questAnswer} onChange={(e) => setQuestAnswer(e.target.value)} placeholder={'System.out.println(\"Hello, World!\");'} />
              </Field>
              {questTemplate && (
                <div className="rounded-xl bg-[var(--bg-sunken)] px-4 py-3 flex items-center justify-between">
                  <span className="text-xs text-[var(--text-secondary)]">Blanks detected:</span>
                  <span className="text-sm font-bold text-[var(--text-primary)]">{(questTemplate.match(/___/g) || []).length}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-2.5 px-5 py-4 border-t border-[var(--border)] shrink-0">
          {!isEditing && worldMode === 'new' && topKind === 'world' && (
            <>
              <Button variant="secondary" className="flex-1" disabled={!canSubmit} onClick={() => submit('draft')}>Save as draft</Button>
              <Button className="flex-1" disabled={!canSubmit} onClick={() => submit('published')}>Publish world</Button>
            </>
          )}
          {isEditing && editItem?.kind === 'world' && (
            <>
              <Button variant="secondary" className="flex-1" disabled={!canSubmit} onClick={() => { onSave?.({ ...editItem, ...buildPayload('draft') }); onClose(); }}>Save as draft</Button>
              <Button className="flex-1" disabled={!canSubmit} onClick={() => submit('published')}>Save &amp; republish</Button>
            </>
          )}
          {topKind === 'quest' && (
            <>
              {!isEditing && (
                <Button variant="secondary" className="flex-1" disabled={!canSubmit}
                  onClick={() => { onCreate?.({ ...buildPayload('published'), status: 'draft', publishedAt: null, expiresAt: null }); onClose(); }}>
                  Save as draft
                </Button>
              )}
              <Button className="flex-1" disabled={!canSubmit} onClick={() => submit('published')}>
                {isEditing ? 'Save & republish' : 'Publish quest'}
              </Button>
            </>
          )}
          {topKind === 'world' && worldMode === 'pick' && !isEditing && (
            <Button className="flex-1" disabled={!canSubmit} onClick={() => submit('published')}>Save content</Button>
          )}
          {isEditing && editItem?.kind !== 'world' && editItem?.kind !== 'quest' && (
            <Button className="flex-1" disabled={!canSubmit} onClick={() => { onSave?.({ ...editItem, ...buildContentPayload() }); onClose(); }}>Save changes</Button>
          )}
        </div>
      </div>
    </div>
  );
}