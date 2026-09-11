import { Zap, Trophy, Flame, Target } from 'lucide-react';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import StatCard from '../lecturer/StatCard';

export default function StudentProfileSection({ student, level, totalXP, worlds }) {
  const completed = worlds.reduce((sum, w) => sum + w.completedCount, 0);
  const totalExercises = worlds.reduce((sum, w) => sum + w.exerciseCount, 0);
  const worldsCleared = worlds.filter((w) => w.isComplete).length;

  return (
    <section>
      <h2 className="text-lg font-extrabold mb-3">Your profile</h2>
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Avatar initials={student.initials} size="lg" highlight />
          <div>
            <p className="font-bold text-lg">{student.name}</p>
            <p className="text-sm text-[var(--text-secondary)]">Level {level} · {totalXP} XP earned</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Total XP" value={totalXP} icon={Zap} tone="blue" />
          <StatCard label="Day streak" value={student.streakDays} icon={Flame} tone="amber" />
          <StatCard label="Worlds cleared" value={worldsCleared} icon={Trophy} tone="green" />
          <StatCard label="Exercises done" value={`${completed}/${totalExercises}`} icon={Target} tone="red" />
        </div>
      </Card>
    </section>
  );
}