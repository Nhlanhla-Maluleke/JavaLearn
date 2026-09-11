import { BookOpen, Video, ExternalLink, Code2 } from 'lucide-react';

const TYPE_META = {
  reading: {
    icon: BookOpen,
    label: 'Reading',
    color: 'text-[var(--accent-blue)]',
    bg: 'bg-[var(--accent-blue-soft)]',
    border: 'border-[var(--accent-blue)]',
  },
  video: {
    icon: Video,
    label: 'Video',
    color: 'text-[var(--danger-red)]',
    bg: 'bg-[var(--danger-red-soft)]',
    border: 'border-[var(--danger-red)]',
  },
  example: {
    icon: Code2,
    label: 'Worked Example',
    color: 'text-[var(--xp-amber)]',
    bg: 'bg-[var(--xp-amber-soft)]',
    border: 'border-[var(--xp-amber)]',
  },
};

function ReadingLesson({ body }) {
  // Split on blank lines to create visual paragraphs. Lines that start with
  // a keyword pattern (int, double, etc.) get code styling.
  const paragraphs = body.split(/\n{2,}/);

  return (
    <div className="flex flex-col gap-4">
      {paragraphs.map((para, i) => {
        const lines = para.split('\n');
        // Heuristic: if every non-empty line is indented with spaces or
        // starts with a Java keyword pattern, render as a code block.
        const isCodeBlock = lines.every(
          (l) => l === '' || l.startsWith('  ') || /^(int|double|boolean|String|if|for|while|System|public|class|void|return|import)\b/.test(l.trim())
        ) && lines.some((l) => l.startsWith('  ') || /[{};()]/.test(l));

        if (isCodeBlock) {
          return (
            <div key={i} className="rounded-xl overflow-hidden border border-[var(--border)]">
              <div className="bg-[var(--bg-sunken)] px-4 py-2 flex items-center gap-1.5 border-b border-[var(--border)]">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--danger-red)] opacity-70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--xp-amber)] opacity-70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--success-green)] opacity-70" />
              </div>
              <pre className="font-mono-code text-[13px] leading-relaxed px-4 py-4 overflow-x-auto text-[var(--text-primary)] bg-[var(--bg-elevated)] whitespace-pre">
                {para}
              </pre>
            </div>
          );
        }

        return (
          <p key={i} className="text-sm text-[var(--text-primary)] leading-[1.85] whitespace-pre-line">
            {para}
          </p>
        );
      })}
    </div>
  );
}

function VideoLesson({ body }) {
  let embedUrl = body;
  try {
    const url = new URL(body);
    const v = url.searchParams.get('v') || url.pathname.split('/').pop();
    embedUrl = `https://www.youtube.com/embed/${v}?rel=0&modestbranding=1`;
  } catch { /* use as-is */ }

  const isYouTube = body.includes('youtube') || body.includes('youtu.be');

  return isYouTube ? (
    <div className="relative w-full rounded-2xl overflow-hidden bg-black aspect-video shadow-[var(--glass-shadow)]">
      <iframe
        src={embedUrl}
        title="Lesson video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  ) : (
    <a
      href={body}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-3 glass rounded-xl text-sm font-medium hover:opacity-80 transition-opacity"
    >
      <ExternalLink size={16} className="text-[var(--accent-blue)] shrink-0" />
      <span className="truncate text-[var(--accent-blue)]">{body}</span>
    </a>
  );
}

function ExampleLesson({ body }) {
  const examples = Array.isArray(body) ? body : [body];
  return (
    <div className="flex flex-col gap-6">
      {examples.map((ex, i) => (
        <div key={i} className="flex flex-col gap-3">
          {examples.length > 1 && (
            <p className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-widest">
              Example {i + 1}
            </p>
          )}
          {/* Code block with glass chrome */}
          <div className="rounded-2xl overflow-hidden border border-[var(--border)] shadow-[var(--glass-shadow)]">
            <div className="bg-[var(--bg-sunken)] px-4 py-2.5 flex items-center gap-1.5 border-b border-[var(--border)]">
              <span className="w-3 h-3 rounded-full bg-[var(--danger-red)] opacity-80" />
              <span className="w-3 h-3 rounded-full bg-[var(--xp-amber)] opacity-80" />
              <span className="w-3 h-3 rounded-full bg-[var(--success-green)] opacity-80" />
            </div>
            <pre className="font-mono-code text-[13px] leading-relaxed px-5 py-5 overflow-x-auto text-[var(--text-primary)] bg-[var(--bg-elevated)] whitespace-pre">
              {ex.content || ex}
            </pre>
          </div>
          {/* Explanation flows directly below — no gap or divider, reads as a caption */}
          {ex.explanation && (
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed px-1">
              {ex.explanation}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Renders one published lesson. Stacked siblings flow continuously — only a
 * thin divider separates them, not cards or boxes. The type icon + label
 * at the top of each gives the student orientation without interrupting flow.
 */
export default function LessonContent({ lesson, isFirst }) {
  const meta = TYPE_META[lesson.lessonType] || TYPE_META.reading;
  const Icon = meta.icon;

  return (
    <div className={`flex flex-col gap-4 ${isFirst ? '' : 'pt-8 mt-2 border-t border-[var(--border)]'}`}>
      {/* Type badge + title */}
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.bg} border ${meta.border}/30`}>
          <Icon size={16} className={meta.color} />
        </div>
        <div>
          <p className={`text-[10px] font-bold uppercase tracking-[0.12em] ${meta.color}`}>
            {meta.label}
          </p>
          <h3 className="font-bold text-[var(--text-primary)] leading-snug mt-0.5">
            {lesson.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      {lesson.lessonType === 'reading' && <ReadingLesson body={lesson.body} />}
      {lesson.lessonType === 'video'   && <VideoLesson   body={lesson.body} />}
      {lesson.lessonType === 'example' && <ExampleLesson body={lesson.body} />}
    </div>
  );
}
