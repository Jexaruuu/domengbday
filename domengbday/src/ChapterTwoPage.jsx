import { useMemo, useState, useEffect } from 'react';
import ChapterThreePage from './ChapterThreePage';

const CONFETTI_COLORS = [
  'bg-red-500',
  'bg-red-600',
  'bg-rose-500',
  'bg-red-400',
  'bg-red-700',
];

const SECRET_IMAGE_URL = 'domlexchibi.png';
const SECRET_MESSAGE = 'Bonus memory unlocked! Thank you for being my favorite person every single day, Dong.';

const MEMORIES = [
  {
    id: 1,
    label: '',
    image: 'rb1.png',
    message: 'Every time na kausap kita, napapansin ko yung sincerity at kabutihan mo palagi.',
  },
  {
    id: 2,
    label: '',
    image: 'rb2.png',
    message: 'Salamat kasi lagi kang nandiyan para sa akin, sa mga oras na kailangan kita.',
  },
  {
    id: 3,
    label: '',
    image: 'rb3.png',
    message: 'Sobrang appreciate ko yung mga effort mo sa akin, kahit na maliit lang yun, pero ramdam ko yung pagmamahal mo.',
  },
  {
    id: 4,
    label: '',
    image: 'rb4.png',
    message: 'Ikaw ang pahinga ko sa lahat ng stress at problema, kasi kapag kausap kita, nakakalimutan ko yung mga worries ko.',
  },
  {
    id: 5,
    label: '',
    image: 'rb5.png',
    message: 'Nandito lang ako palagi para sa iyo, at gusto kong malaman mo na mahalaga ka sa akin.',
  },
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

export default function ChapterTwoPage({ onBack }) {
  const [clearedIds, setClearedIds] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [enlargedMemory, setEnlargedMemory] = useState(null);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [secretAutoOpened, setSecretAutoOpened] = useState(false);
  const [showChapterThree, setShowChapterThree] = useState(false);

  const handleCardClick = (index, id) => {
    setClearedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setSelectedIndex(index);
  };

  const handleEnlargeClick = (e, item) => {
    e.stopPropagation();
    setClearedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
    setEnlargedMemory(item);
  };

  const activeMemory = selectedIndex !== null ? MEMORIES[selectedIndex] : null;
  const allUnlocked = clearedIds.length >= MEMORIES.length;

  useEffect(() => {
    if (allUnlocked && !secretAutoOpened) {
      setSecretAutoOpened(true);
      setShowSecretModal(true);
    }
  }, [allUnlocked, secretAutoOpened]);

  if (showChapterThree) {
    return <ChapterThreePage onBack={() => setShowChapterThree(false)} />;
  }

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/60 via-neutral-950 to-black text-white flex flex-col items-center justify-center p-6 overflow-hidden">
      <RedConfetti />
      <div className="relative z-10 w-fit min-w-80 max-w-full rounded-3xl bg-neutral-900/80 border border-red-900/40 shadow-[0_0_50px_rgba(220,38,38,0.18)] backdrop-blur-xl p-8 sm:p-10 space-y-6 text-center">
        {allUnlocked && (
          <button
            type="button"
            aria-label="Open secret memory"
            onClick={() => setShowSecretModal(true)}
            className="absolute top-5 right-5 z-20 w-9 h-9 rounded-xl bg-red-600/20 hover:bg-red-600 border border-red-500/50 flex items-center justify-center text-red-300 hover:text-white shadow-[0_0_16px_rgba(220,38,38,0.45)] transition-all duration-150 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 9.9-1" />
            </svg>
          </button>
        )}

        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] bg-red-600/20 text-red-400 border border-red-500/30">
          Chapter 02
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Best <span className="text-red-500">Memories</span>
        </h1>

        <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
          Just click the the images to reveal the memories. Each image holds a special message for you, Dong. Enjoy the journey through these cherished moments!
        </p>

        <div className="flex flex-row items-stretch justify-center gap-4 sm:gap-6 pt-1 overflow-x-auto pb-2">
          {MEMORIES.map((item, index) => {
            const isCleared = clearedIds.includes(item.id);
            const isSelected = selectedIndex === index;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => handleCardClick(index, item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(index, item.id);
                  }
                }}
                className={`group relative w-24 sm:w-32 shrink-0 aspect-[3/4] rounded-2xl overflow-hidden border transition-all duration-200 flex flex-col items-center justify-center p-1.5 cursor-pointer ${
                  isSelected
                    ? 'border-red-400 ring-2 ring-red-500/60 bg-neutral-950'
                    : isCleared
                    ? 'border-red-900/60 bg-neutral-950/90 hover:border-red-500/60'
                    : 'border-red-900/40 bg-neutral-950/80 hover:border-red-500/50'
                }`}
              >
                <button
                  type="button"
                  aria-label="Enlarge image"
                  onClick={(e) => handleEnlargeClick(e, item)}
                  className="absolute top-2 right-2 z-20 w-6 h-6 rounded-lg bg-neutral-950/80 hover:bg-red-600 border border-red-500/40 flex items-center justify-center text-red-300 hover:text-white transition-all duration-150 cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5"
                  >
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </button>

                <div className="relative w-full h-full overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.label}
                    style={{
                      filter: isCleared
                        ? 'blur(0px) brightness(1)'
                        : 'blur(28px) brightness(0.6)',
                      transform: isCleared ? 'scale(1)' : 'scale(1.6)',
                      transition: 'filter 300ms ease, transform 300ms ease',
                    }}
                    className="w-full h-full object-cover"
                  />
                  {!isCleared && (
                    <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-8 h-8 sm:w-10 sm:h-10 text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.9)] animate-pulse"
                      >
                        <path d="M2.5 7.5L6.5 11L12 5L17.5 11L21.5 7.5L19 18H5L2.5 7.5ZM5 20H19V21.5H5V20Z" />
                      </svg>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-red-300">
                        Tap to View
                      </span>
                    </span>
                  )}
                </div>
                {isCleared && (
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-neutral-950/85 border border-red-900/40 text-[9px] font-semibold uppercase tracking-wider text-red-300 truncate">
                    {item.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {activeMemory && (
          <div className="rounded-2xl bg-neutral-950/80 border border-red-900/40 p-4 sm:p-5 text-center space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">
              {activeMemory.label} Message
            </p>
            <p className="text-sm text-neutral-200 leading-relaxed">
              {activeMemory.message}
            </p>
          </div>
        )}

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
            onClick={() => setShowChapterThree(true)}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/30 transition-all duration-150 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>

      {enlargedMemory && (
        <div
          onClick={() => setEnlargedMemory(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl bg-neutral-900 border border-red-900/50 p-4 space-y-4 shadow-[0_0_60px_rgba(220,38,38,0.25)]"
          >
            <button
              type="button"
              aria-label="Close enlarged view"
              onClick={() => setEnlargedMemory(null)}
              className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-neutral-950/85 hover:bg-red-600 border border-red-500/40 flex items-center justify-center text-neutral-200 hover:text-white transition-all duration-150 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img
              src={enlargedMemory.image}
              alt={enlargedMemory.label || 'Memory'}
              className="w-full max-h-[70vh] object-contain rounded-2xl bg-neutral-950"
            />
            <p className="text-sm text-neutral-200 text-center leading-relaxed px-2">
              {enlargedMemory.message}
            </p>
          </div>
        </div>
      )}

      {showSecretModal && (
        <div
          onClick={() => setShowSecretModal(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl bg-neutral-900 border border-red-900/50 p-4 space-y-4 shadow-[0_0_60px_rgba(220,38,38,0.25)]"
          >
            <button
              type="button"
              aria-label="Close secret image"
              onClick={() => setShowSecretModal(false)}
              className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-neutral-950/85 hover:bg-red-600 border border-red-500/40 flex items-center justify-center text-neutral-200 hover:text-white transition-all duration-150 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img
              src={SECRET_IMAGE_URL}
              alt="Secret memory"
              className="w-full max-h-[70vh] object-contain rounded-2xl bg-neutral-950"
            />
            <p className="text-sm text-neutral-200 text-center leading-relaxed px-2">
              {SECRET_MESSAGE}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
