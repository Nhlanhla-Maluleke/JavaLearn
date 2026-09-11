import { AlertTriangle } from 'lucide-react';
import Avatar from '../common/Avatar';
import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';

const STRUGGLING_THRESHOLD = 40;

export default function ClassProgressTable({ students }) {
  const sorted = [...students].sort((a, b) => a.percent - b.percent);

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h3 className="text-base font-extrabold">Class progress</h3>
        <span className="text-xs text-[var(--text-secondary)]">{students.length} students</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[520px]">
          <thead>
            <tr className="text-left text-xs text-[var(--text-secondary)] border-y border-[var(--border)]">
              <th className="font-medium px-4 py-2">Student</th>
              <th className="font-medium px-4 py-2">Current world</th>
              <th className="font-medium px-4 py-2 w-40">Progress</th>
              <th className="font-medium px-4 py-2 text-right">XP</th>
              <th className="font-medium px-4 py-2 text-right">Last active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {sorted.map((student) => {
              const struggling = student.percent < STRUGGLING_THRESHOLD;
              return (
                <tr key={student.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={student.initials} size="sm" />
                      <span className="font-medium">{student.name}</span>
                      {struggling && (
                        <AlertTriangle
                          size={13}
                          className="text-[var(--xp-amber)]"
                          aria-label="Below 40% in current world"
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-[var(--text-secondary)]">{student.world}</td>
                  <td className="px-4 py-2.5">
                    <ProgressBar
                      percent={student.percent}
                      colorVar={struggling ? '--xp-amber' : '--accent-blue'}
                      height="h-1.5"
                      glow={false}
                      trailingLabel={`${student.percent}%`}
                    />
                  </td>
                  <td className="px-4 py-2.5 text-right font-semibold">{student.xp}</td>
                  <td className="px-4 py-2.5 text-right text-[var(--text-secondary)]">{student.lastActive}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
