import { useState } from 'react';
import { Layers, Swords, Plus, Pencil } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import ContentStatusBadge from './ContentStatusBadge';
import { getNextActions } from '../../utils/contentStatus';

const FILTERS = [
  { key: 'all',       label: 'All'       },
  { key: 'draft',     label: 'Draft'     },
  { key: 'published', label: 'Published' },
  { key: 'archived',  label: 'Archived'  },
];

export default function ContentLibraryList({ items, onStatusChange, onCreateNew, onEdit }) {
  const [filter, setFilter] = useState('all');

  const publishable = items.filter((i) => i.kind === 'world' || i.kind === 'quest');
  const visible = filter === 'all'
    ? publishable
    : publishable.filter((item) => item.status === filter);

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-4 pb-3 gap-3 flex-wrap">
        <div>
          <h3 className="text-base font-extrabold">Content library</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Worlds and quests only — lessons and exercises live inside their world
          </p>
        </div>
        <Button size="sm" icon={Plus} onClick={onCreateNew}>
          Create content
        </Button>
      </div>

      <div className="flex gap-1.5 px-4 pb-3">
        {FILTERS.map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
              filter === key
                ? 'bg-[var(--accent-blue)] text-white'
                : 'bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}>
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-[var(--text-secondary)] px-4 pb-5">
          Nothing here yet — create a world or quest to get started.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {visible.map((item) => {
            const isWorld = item.kind === 'world';
            const actions = getNextActions(item.status, item.kind);

            return (
              <div key={item.id} className="flex items-center gap-3 px-4 py-3 flex-wrap">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isWorld ? 'bg-[var(--accent-blue-soft)]' : 'bg-[var(--xp-amber-soft)]'
                }`}>
                  {isWorld
                    ? <Layers size={16} className="text-[var(--accent-blue)]" />
                    : <Swords size={16} className="text-[var(--xp-amber)]" />}
                </div>

                <div className="flex-1 min-w-[180px]">
                  <span className="font-semibold text-sm text-[var(--text-primary)]">
                    {item.title}
                  </span>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {isWorld ? 'World' : 'Quest'}
                    {item.world && !isWorld ? ` · ${item.world}` : ''}
                    {' · Updated '}{item.updatedAt}
                    {isWorld ? ` · ${item.totalXP || 100} XP total` : ''}
                    {!isWorld && item.template
                      ? ` · ${(item.template.match(/___/g) || []).length} blanks · 150 XP`
                      : ''}
                  </p>
                </div>

                <ContentStatusBadge status={item.status} />

                <div className="flex gap-1.5 flex-wrap">
                  <Button size="sm" variant="secondary" icon={Pencil}
                    onClick={() => onEdit?.(item)}>
                    Edit
                  </Button>
                  {actions.map((action) => (
                    <Button key={action.to} size="sm" variant="secondary"
                      onClick={() => onStatusChange(item.id, action.to)}>
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}