import { useMemo, useState } from 'react';
import ChapterTwoPage from './ChapterTwoPage';

const CONFETTI_COLORS = [
  'bg-red-500',
  'bg-red-600',
  'bg-rose-500',
  'bg-red-400',
  'bg-red-700',
];

function RedConfetti() {
  const pieces = useMemo(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: `${(i * 2.4 + (i % 5) * 1.7) % 100}%`,
      delay: `${-((i * 0.37) % 6)}s`,
      duration: `${5.5 + (i % 6) * 0.9}s`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      size: i % 3 === 0 ? 'w-2 h-3.5 rounded-xs' : 'w-2.5 h-2.5 rounded-xs',
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
          }}
          className={`absolute -top-6 animate-confetti ${piece.color} ${piece.size}`}
        />
      ))}
    </div>
  );
}

function RedBirthdayCake() {
  return (
    <div className="flex justify-center pt-1">
      <div className="relative flex flex-col items-center px-6 py-4 rounded-2xl bg-neutral-950/70 border border-red-900/40 shadow-[0_0_30px_rgba(220,38,38,0.22)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 120 110"
          className="w-28 h-28 sm:w-32 sm:h-32"
        >
          <ellipse cx="60" cy="96" rx="46" ry="7" fill="#450a0a" />
          <rect x="20" y="64" width="80" height="28" rx="8" fill="#991b1b" />
          <rect x="20" y="64" width="80" height="8" rx="4" fill="#dc2626" />
          <rect x="28" y="42" width="64" height="24" rx="7" fill="#b91c1c" />
          <path
            d="M28 48 C34 56, 40 42, 46 51 C52 58, 58 43, 64 52 C70 59, 76 44, 82 51 C86 55, 90 48, 92 48 L92 43 L28 43 Z"
            fill="#ef4444"
          />
          <rect x="38" y="24" width="6" height="18" rx="3" fill="#fca5a5" />
          <rect x="57" y="20" width="6" height="22" rx="3" fill="#fecaca" />
          <rect x="76" y="24" width="6" height="18" rx="3" fill="#fca5a5" />
          <ellipse cx="41" cy="18" rx="4" ry="6.5" fill="#f97316" />
          <ellipse cx="41" cy="19" rx="2" ry="3.5" fill="#fde047" />
          <ellipse cx="60" cy="13" rx="4.5" ry="7.5" fill="#ef4444" />
          <ellipse cx="60" cy="14.5" rx="2.2" ry="4" fill="#fde047" />
          <ellipse cx="79" cy="18" rx="4" ry="6.5" fill="#f97316" />
          <ellipse cx="79" cy="19" rx="2" ry="3.5" fill="#fde047" />
        </svg>
      </div>
    </div>
  );
}

export default function SurprisePage({ onBack }) {
  const [showChapterTwo, setShowChapterTwo] = useState(false);

  if (showChapterTwo) {
    return <ChapterTwoPage onBack={() => setShowChapterTwo(false)} />;
  }

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/60 via-neutral-950 to-black text-white flex flex-col items-center justify-center p-6 overflow-hidden">
      <RedConfetti />
      <div className="relative z-10 max-w-2xl w-full rounded-3xl bg-neutral-900/80 border border-red-900/40 shadow-[0_0_50px_rgba(220,38,38,0.18)] backdrop-blur-xl p-8 sm:p-10 space-y-6 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] bg-red-600/20 text-red-400 border border-red-500/30">
          Chapter 01
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Welcome to Your <span className="text-red-500">Birthday Surprise</span>
        </h1>

        <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
          Bago ka magsimula, mag wish ka muna for yourself at para rin sa mga taong mahalaga sa'yo then just blow the candle afterwards. Enjoy the surprise!
        </p>

        <RedBirthdayCake />

        <div className="pt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2.5 rounded-xl bg-neutral-800 hover:bg-red-600 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white transition-all duration-150 cursor-pointer"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setShowChapterTwo(true)}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/30 transition-all duration-150 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
