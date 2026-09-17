import { Star, Zap, Globe, Swords, Trophy, Flame, Target, BookOpen } from 'lucide-react';

const ACHIEVEMENTS = [
  { id: 'first-step',   icon: Star,     name: 'First Step',       description: 'Complete your very first exercise.',             color: '#FFC200', glow: 'rgba(255,194,0,0.55)',   check: ({ totalExercises }) => totalExercises >= 1 },
  { id: 'world-1',      icon: Globe,    name: 'World Traveller',  description: 'Complete World 1 in full.',                      color: '#DC143C', glow: 'rgba(220,20,60,0.55)',    check: ({ worldsCleared }) => worldsCleared >= 1 },
  { id: 'two-worlds',   icon: Globe,    name: 'Explorer',         description: 'Complete two worlds.',                           color: '#DC143C', glow: 'rgba(220,20,60,0.55)',    check: ({ worldsCleared }) => worldsCleared >= 2 },
  { id: 'all-worlds',   icon: Trophy,   name: 'Java Journeyman',  description: 'Complete all three worlds.',                     color: '#FFC200', glow: 'rgba(255,194,0,0.70)',   check: ({ worldsCleared }) => worldsCleared >= 3 },
  { id: 'level-2',      icon: Zap,      name: 'Level Up',         description: 'Reach Level 2.',                                 color: '#22C55E', glow: 'rgba(34,197,94,0.55)',    check: ({ level }) => level >= 2 },
  { id: 'level-3',      icon: Zap,      name: 'Rising Star',      description: 'Reach Level 3.',                                 color: '#22C55E', glow: 'rgba(34,197,94,0.55)',    check: ({ level }) => level >= 3 },
  { id: 'first-quest',  icon: Swords,   name: 'Quest Taker',      description: 'Complete your first quest.',                     color: '#A855F7', glow: 'rgba(168,85,247,0.55)',   check: ({ questsCompleted }) => questsCompleted >= 1 },
  { id: 'xp-500',       icon: Flame,    name: 'XP Grinder',       description: 'Earn 500 total XP.',                             color: '#FB923C', glow: 'rgba(251,146,60,0.55)',   check: ({ totalXP }) => totalXP >= 500 },
  { id: 'xp-1000',      icon: Flame,    name: 'XP Champion',      description: 'Earn 1000 total XP.',                            color: '#FB923C', glow: 'rgba(251,146,60,0.70)',   check: ({ totalXP }) => totalXP >= 1000 },
  { id: 'all-exercises',icon: Target,   name: 'Complete Scholar', description: 'Complete every exercise across all worlds.',      color: '#FFC200', glow: 'rgba(255,194,0,0.70)',   check: ({ totalExercises, exerciseCount }) => exerciseCount > 0 && totalExercises >= exerciseCount },
  { id: 'reader',       icon: BookOpen, name: 'Dedicated Learner',description: 'Enter the Content tab of at least one world.',   color: '#3B82F6', glow: 'rgba(59,130,246,0.55)',   check: ({ hasReadContent }) => hasReadContent },
  { id: 'perfectionist',icon: Star,     name: 'Perfectionist',    description: 'Complete a quest with all blanks correct.',      color: '#FFC200', glow: 'rgba(255,194,0,0.80)',   check: ({ perfectQuests }) => perfectQuests >= 1 },
];

function AchievementBadge({ achievement, unlocked }) {
  const Icon = achievement.icon;
  return (
    <div className={`glass rounded-2xl p-4 flex flex-col items-center gap-2.5 text-center transition-all duration-300 ${unlocked ? '' : 'opacity-40 grayscale-[60%]'}`}>
      <div style={{
        width: 52, height: 52, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: unlocked ? `radial-gradient(circle at 35% 28%, rgba(255,255,255,0.25) 0%, ${achievement.color} 60%)` : 'rgba(100,100,110,0.25)',
        border: unlocked ? `2px solid ${achievement.color}` : '2px solid rgba(255,255,255,0.10)',
        boxShadow: unlocked ? `0 0 20px -4px ${achievement.glow}, 0 4px 12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.22)` : '0 2px 8px rgba(0,0,0,0.25)',
      }}>
        <Icon size={22} style={{ color: unlocked ? '#FFFFFF' : 'rgba(200,200,210,0.5)', strokeWidth: 2.5 }} />
      </div>
      <div>
        <p className={`text-sm font-bold leading-tight ${unlocked ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>{achievement.name}</p>
        <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">{achievement.description}</p>
      </div>
      {unlocked && <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--success-green)]">Unlocked</span>}
    </div>
  );
}

export default function Achievements({ stats }) {
  const unlockedCount = ACHIEVEMENTS.filter((a) => a.check(stats)).length;
  return (
    <section>
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-lg font-extrabold">Achievements</h2>
        <span className="text-xs text-[var(--text-secondary)]">{unlockedCount} / {ACHIEVEMENTS.length} unlocked</span>
      </div>
      <div className="h-2 rounded-full bg-[var(--bg-hover)] mb-5 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500"
          style={{ width: `${(unlockedCount / ACHIEVEMENTS.length) * 100}%`, background: 'linear-gradient(90deg, #DC143C, #FFC200)' }} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {ACHIEVEMENTS.map((a) => <AchievementBadge key={a.id} achievement={a} unlocked={a.check(stats)} />)}
      </div>
    </section>
  );
}