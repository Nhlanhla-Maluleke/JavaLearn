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

      <div className="flex flex-col gap-3">
        {worlds.map((world, i) => (
          <WorldCard key={world.id} world={world} previousWorld={worlds[i - 1]} onPlay={onPlay} />
        ))}
      </div>
    </section>
  );
}