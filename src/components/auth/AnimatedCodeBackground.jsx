import { useMemo } from 'react';

const FLOATING_LINES = [
  { text: 'public static void main(String[] args) {',       top: '12%', left: '8%',  dur: '14s', delay: '0s',   size: '1.05rem', opacity: 0.55 },
  { text: 'System.out.println("Hello, JavaLearn!");',       top: '62%', left: '68%', dur: '18s', delay: '-3s',  size: '1.2rem',  opacity: 0.9,  glow: true },
  { text: 'private final List<Integer> scores;',            top: '78%', left: '12%', dur: '15s', delay: '-7s',  size: '0.9rem',  opacity: 0.45 },
  { text: 'boolean unlocked = xp >= threshold;',            top: '32%', left: '62%', dur: '20s', delay: '-2s',  size: '0.95rem', opacity: 0.55 },
  { text: 'Map<String, Integer> xpByWorld = new HashMap<>();', top: '8%', left: '52%', dur: '16s', delay: '-9s', size: '0.82rem', opacity: 0.4 },
  { text: 'class Exercise implements Gradeable {',           top: '48%', left: '6%',  dur: '22s', delay: '-5s',  size: '1.1rem',  opacity: 0.65 },
  { text: 'return Optional.empty();',                        top: '72%', left: '42%', dur: '17s', delay: '-12s', size: '0.9rem',  opacity: 0.5  },
  { text: 'int xp = completedCount * XP_PER_EXERCISE;',     top: '25%', left: '28%', dur: '19s', delay: '-6s',  size: '0.88rem', opacity: 0.45 },
  { text: 'for (int i = 0; i < worlds.length; i++) {',      top: '88%', left: '58%', dur: '21s', delay: '-4s',  size: '0.92rem', opacity: 0.4  },
];

/**
 * Fixed Deep Graphite + Lime Compute background.
 * Colours are intentionally hardcoded — the auth page has its own brand
 * identity that does not follow the app's light/dark theme toggle.
 */
export default function AnimatedCodeBackground({ className = '' }) {
  const lines = useMemo(() => FLOATING_LINES, []);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      style={{ background: 'linear-gradient(135deg, #ffffff 0%, #ff0000 40%, #ff0000 70%, #ff0000 100%)' }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes graphiteDrift {
          0%   { transform: translate(0px,  0px)  rotate(0deg);   }
          33%  { transform: translate(12px,-16px)  rotate(0.8deg); }
          66%  { transform: translate(-8px, 12px)  rotate(-0.6deg); }
          100% { transform: translate(0px,  0px)  rotate(0deg);   }
        }
        .graphite-drift { animation: graphiteDrift infinite ease-in-out; }
      `}</style>

      {lines.map((line, i) => (
        <div
          key={i}
          className="absolute font-mono whitespace-pre graphite-drift"
          style={{
            top: line.top,
            left: line.left,
            fontSize: line.size,
            opacity: line.opacity,
            animationDuration: line.dur,
            animationDelay: line.delay,
            color: line.glow ? '#fbfbff' : 'rgba(254, 254, 254, 0.7)',
            textShadow: line.glow
              ? '0 0 20px rgba(242, 245, 241, 0.9), 0 0 40px rgb(255, 255, 254)'
              : 'none',
            fontWeight: line.glow ? 600 : 400,
          }}
        >
          {line.text}
        </div>
      ))}

      {/* Vignette — keeps edges dark so the card in the centre pops */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 0%, rgba(253, 253, 254, 0.7) 100%)',
        }}
      />
    </div>
  );
}