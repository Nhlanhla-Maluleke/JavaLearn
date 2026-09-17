import { Globe } from 'lucide-react';
import WorldCard from './WorldCard';

export default function WorldMap({ worlds, onPlay }) {
  const unlockedCount = worlds.filter((w) => w.unlocked).length;

  return (
    <section>
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-lg font-extrabold">Your learning path</h2>
        <span className="text-xs text-[var(--text-secondary)]">
          {unlockedCount} of {worlds.length} worlds unlocked
        </span>
      </div>

      {worlds.length === 0 ? (
        <div className="glass rounded-2xl px-5 py-12 flex flex-col items-center gap-3 text-center">
          <Globe size={36} className="text-[var(--text-secondary)] opacity-40" />
          <p className="text-sm font-semibold text-[var(--text-secondary)]">No worlds published yet.</p>
          <p className="text-xs text-[var(--text-secondary)]">
            Your lecturer is still preparing content — check back soon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {worlds.map((world, i) => (
            <WorldCard key={world.id} world={world} previousWorld={worlds[i - 1]} onPlay={onPlay} />
          ))}
        </div>
      )}
    </section>
  );
}