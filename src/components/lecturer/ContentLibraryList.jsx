import { useState } from 'react';
import { Layers, BookOpen, Dumbbell, Swords, Plus, ChevronRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import ContentStatusBadge from './ContentStatusBadge';
import { KIND_LABEL, LESSON_TYPE_LABEL, getNextActions } from '../../utils/contentStatus';

const KIND_ICON = { world: Layers, lesson: BookOpen, exercises: Dumbbell, challenge: Swords };

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'draft', label: 'Draft' },
  { key: 'published', label: 'Published' },
  { key: 'archived', label: 'Archived' },
];

/**
 * @param {(worldTitle: string) => void} onEditWorld - World rows are
 *   clickable specifically (not Lessons/Exercises/Challenges) — clicking
 *   one "enters" that world so the lecturer can add content to it without
 *   re-specifying which world, since it's already known.
 */
export default function ContentLibraryList({ items, onStatusChange, onCreateNew, onEditWorld }) {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? items : items.filter((item) => item.status === filter);

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-4 pb-3 gap-3 flex-wrap">
        <h3 className="text-base font-extrabold">Content library</h3>
        <Button size="sm" icon={Plus} onClick={onCreateNew}>
          Create content
        </Button>
      </div>

      <div className="flex gap-1.5 px-4 pb-3">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
              filter === key
                ? 'bg-[var(--accent-blue)] text-white'
                : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-[var(--text-secondary)] px-4 pb-5">
          Nothing here yet — content you create will show up in this list.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {visible.map((item) => {
            const Icon = KIND_ICON[item.kind] || BookOpen;
            const actions = getNextActions(item.status);
            const isWorld = item.kind === 'world';

            return (
              <div
                key={item.id}
                onClick={isWorld ? () => onEditWorld?.(item.title) : undefined}
                className={`flex items-center gap-3 px-4 py-3 flex-wrap ${
                  isWorld ? 'cursor-pointer hover:bg-[var(--bg-hover)] transition-colors' : ''
                }`}
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--bg-hover)] flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[var(--text-secondary)]" />
                </div>

                <div className="flex-1 min-w-[180px]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm">{item.title}</span>
                    {item.lessonType && (
                      <Badge tone="neutral">{LESSON_TYPE_LABEL[item.lessonType]}</Badge>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {KIND_LABEL[item.kind]}
                    {item.world ? ` · ${item.world}` : ''} · Updated {item.updatedAt}
                    {item.kind === 'exercises' && Array.isArray(item.questions)
                      ? ` · ${item.questions.length} exercise${item.questions.length === 1 ? '' : 's'}`
                      : ''}
                    {item.kind === 'challenge' && item.questions?.[0]?.timeLimitSeconds
                      ? ` · ${item.questions[0].timeLimitSeconds}s timed`
                      : ''}
                    {isWorld ? ' · Click to add content' : ''}
                  </p>
                </div>

                <ContentStatusBadge status={item.status} />

                <div className="flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                  {actions.map((action) => (
                    <Button
                      key={action.to}
                      size="sm"
                      variant="secondary"
                      onClick={() => onStatusChange(item.id, action.to)}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>

                {isWorld && <ChevronRight size={16} className="text-[var(--text-secondary)] shrink-0" />}
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}