import Card from '../common/Card';

const TONE_MAP = {
  blue: { bg: 'var(--accent-blue-soft)', fg: 'var(--accent-blue)' },
  green: { bg: 'var(--success-green-soft)', fg: 'var(--success-green)' },
  amber: { bg: 'var(--xp-amber-soft)', fg: 'var(--xp-amber)' },
  red: { bg: 'var(--danger-red-soft)', fg: 'var(--danger-red)' },
};

export default function StatCard({ label, value, icon: Icon, tone = 'blue' }) {
  const { bg, fg } = TONE_MAP[tone] || TONE_MAP.blue;

  return (
    <Card className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
        <Icon size={19} style={{ color: fg }} />
      </div>
      <div>
        <p className="text-xl font-extrabold leading-none">{value}</p>
        <p className="text-xs text-[var(--text-secondary)] mt-1">{label}</p>
      </div>
    </Card>
  );
}
