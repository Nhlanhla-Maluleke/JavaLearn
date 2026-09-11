import Badge from '../common/Badge';
import Card from '../common/Card';
import Button from '../common/Button';

export default function UsersTable({ title, users, onToggleStatus }) {
  return (
    <Card padded={false} className="overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h3 className="text-base font-extrabold">{title}</h3>
        <span className="text-xs text-[var(--text-secondary)]">{users.length} accounts</span>
      </div>

      {users.length === 0 ? (
        <p className="text-sm text-[var(--text-secondary)] px-4 pb-5">No accounts match your search.</p>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {users.map((u) => (
            <div key={u.id} className="flex items-center gap-3 px-4 py-3 flex-wrap">
              <div className="flex-1 min-w-[180px]">
                <p className="font-medium text-sm">{u.name}</p>
                <p className="text-xs text-[var(--text-secondary)]">@{u.username}</p>
              </div>
              <span className="text-xs text-[var(--text-secondary)] shrink-0">Joined {u.createdAt}</span>
              <Badge tone={u.status === 'active' ? 'green' : 'red'}>{u.status}</Badge>
              <Button size="sm" variant="secondary" onClick={() => onToggleStatus(u.id)}>
                {u.status === 'active' ? 'Suspend' : 'Reactivate'}
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}