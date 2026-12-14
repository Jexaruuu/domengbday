import { useMemo, useState } from 'react';
import ChapterFourPage from './ChapterFourPage';

const CONFETTI_COLORS = [
  'bg-red-500',
  'bg-red-600',
  'bg-rose-500',
  'bg-red-400',
  'bg-red-700',
];

const LOWER_LEFT_IMAGE_URL = 'domlex1.png';
const CHAPTER_THREE_VIDEO_URL = 'domlex.mov';
const CHAPTER_THREE_MESSAGE =
  'Isa sa mga bagay na sobrang natutuwa ako ay yung palagi mo akong sinasabayan sa kung ano trip ko sa buhay. Salamat sa lahat ng support mo at sa pagiging patience. Happy Birthday, Mahal na mahal kita!';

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

export default function ChapterThreePage({ onBack }) {
  const [showChapterFour, setShowChapterFour] = useState(false);

  if (showChapterFour) {
    return <ChapterFourPage onBack={() => setShowChapterFour(false)} />;
  }

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/60 via-neutral-950 to-black text-white flex flex-col items-center justify-center p-6 overflow-hidden">
      <RedConfetti />
      <img
        src={LOWER_LEFT_IMAGE_URL}
        alt="Decorative corner"
        className="pointer-events-none fixed -bottom-4 left-0 z-40 w-96 h-96 sm:w-96 sm:h-96 object-contain select-none"
      />
      <div className="relative z-10 w-full max-w-xl rounded-3xl bg-neutral-900/80 border border-red-900/40 shadow-[0_0_50px_rgba(220,38,38,0.18)] backdrop-blur-xl p-8 sm:p-10 space-y-6 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] bg-red-600/20 text-red-400 border border-red-500/30">
          Chapter 03
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Our Video <span className="text-red-500"> Together</span>
        </h1>

        <div className="w-full rounded-2xl overflow-hidden border border-red-900/50 bg-neutral-950 shadow-lg">
          <video
            src={CHAPTER_THREE_VIDEO_URL}
            controls
            className="w-full max-h-[60vh] object-contain"
          />
        </div>

        <div className="rounded-2xl bg-neutral-950/80 border border-red-900/40 p-4 sm:p-5 text-center">
          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
            {CHAPTER_THREE_MESSAGE}
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2.5 rounded-xl bg-neutral-800 hover:bg-red-600 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white transition-all duration-150 cursor-pointer"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setShowChapterFour(true)}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/30 transition-all duration-150 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
