import { useMemo, useState, useRef, useEffect } from 'react';

const CONFETTI_COLORS = [
  'bg-red-500',
  'bg-red-600',
  'bg-rose-500',
  'bg-red-400',
  'bg-red-700',
];

const ENVELOPE_IMAGE_URL = 'redenvelope.png';
const SEAL_IMAGE_URL = 'redseal.png';
const LETTER_BG_IMAGE_URL = 'scroll.png';

const LETTER_TITLE_PREFIX = 'Happy Birthday,';
const LETTER_TITLE_NAMES = ['Dong!', 'Domeng!', 'Tres!', 'Ga!'];
const LETTER_SUBCAPTION = 'A special note made just for you.';
const LETTER_BODY =
  'Happy Birthday, Dong! Salamat sa lahat ng memories, tawanan, at sa palaging pagiging nandiyan para sa akin. Sana matupad lahat ng mga pangarap at wishes mo sa buhay. Nandito lang ako palagi para sa iyo!';
const LETTER_SIGN = 'With all my love,';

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

export default function ChapterFivePage({ onBack }) {
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [nameIndex, setNameIndex] = useState(0);
  const [typedCount, setTypedCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [closeDragY, setCloseDragY] = useState(0);
  const [isClosingDrag, setIsClosingDrag] = useState(false);
  const startYRef = useRef(0);
  const closeStartYRef = useRef(0);

  const currentName = LETTER_TITLE_NAMES[nameIndex];
  const currentFullTitle = `${LETTER_TITLE_PREFIX} ${currentName}`;

  useEffect(() => {
    if (!isOpened) {
      setNameIndex(0);
      setTypedCount(0);
      setIsDeleting(false);
      setCloseDragY(0);
      setIsClosingDrag(false);
      return;
    }

    if (!isDeleting && typedCount < currentFullTitle.length) {
      const timer = setTimeout(() => {
        setTypedCount((prev) => prev + 1);
      }, 65);
      return () => clearTimeout(timer);
    }

    if (!isDeleting && typedCount === currentFullTitle.length) {
      const timer = setTimeout(() => {
        setIsDeleting(true);
      }, 1300);
      return () => clearTimeout(timer);
    }

    if (isDeleting && typedCount > 0) {
      const timer = setTimeout(() => {
        setTypedCount((prev) => prev - 1);
      }, 40);
      return () => clearTimeout(timer);
    }

    if (isDeleting && typedCount === 0) {
      const timer = setTimeout(() => {
        setNameIndex((prev) => (prev + 1) % LETTER_TITLE_NAMES.length);
        setIsDeleting(false);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [isOpened, typedCount, isDeleting, currentFullTitle]);

  const handlePointerDown = (e) => {
    if (isOpened) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startYRef.current = e.clientY;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || isOpened) return;
    const deltaY = e.clientY - startYRef.current;
    const clamped = Math.max(-110, Math.min(20, deltaY));
    setDragOffsetY(clamped);

    if (clamped <= -65) {
      setIsDragging(false);
      setDragOffsetY(0);
      setIsOpened(true);
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (!isOpened) {
      setDragOffsetY(0);
    }
  };

  const handleClosePointerDown = (e) => {
    if (!isOpened) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    closeStartYRef.current = e.clientY;
    setIsClosingDrag(true);
  };

  const handleClosePointerMove = (e) => {
    if (!isClosingDrag || !isOpened) return;
    const deltaY = e.clientY - closeStartYRef.current;
    const clamped = Math.max(-110, Math.min(15, deltaY));
    setCloseDragY(clamped);

    if (clamped <= -65) {
      setIsClosingDrag(false);
      setCloseDragY(0);
      setIsOpened(false);
    }
  };

  const handleClosePointerUp = () => {
    if (!isClosingDrag) return;
    setIsClosingDrag(false);
    if (isOpened) {
      setCloseDragY(0);
    }
  };

  const dragProgress = Math.min(1, Math.max(0, -dragOffsetY / 65));

  const prefixLength = LETTER_TITLE_PREFIX.length;
  const shownPrefix = LETTER_TITLE_PREFIX.slice(
    0,
    Math.min(typedCount, prefixLength)
  );
  const shownName =
    typedCount > prefixLength + 1
      ? currentName.slice(0, typedCount - (prefixLength + 1))
      : '';
  const showSpace = typedCount > prefixLength;

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/60 via-neutral-950 to-black text-white flex flex-col items-center justify-center p-6 overflow-hidden select-none">
      <RedConfetti />

      {!isOpened ? (
        <div className="relative z-10 w-full max-w-xl rounded-3xl bg-neutral-900/80 border border-red-900/40 shadow-[0_0_50px_rgba(220,38,38,0.18)] backdrop-blur-xl p-8 sm:p-10 space-y-6 text-center flex flex-col items-center">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] bg-red-600/20 text-red-400 border border-red-500/30">
            Chapter 05
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Final <span className="text-red-500">Letter</span>
          </h1>

          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            Drag the seal upward to open the envelope and read your letter.
          </p>

          <div className="relative w-80 sm:w-96 h-60 sm:h-72 my-4 flex items-center justify-center">
            <img
              src={ENVELOPE_IMAGE_URL}
              alt="Envelope"
              draggable={false}
              className=" w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_18px_40px_rgba(220,38,38,0.35)]"
            />

            <div
              role="button"
              tabIndex={0}
              aria-label="Drag seal up to open envelope"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsOpened(true);
                }
              }}
              style={{
                transform: `translate(-50%, calc(-50% + 26px + ${dragOffsetY}px)) scale(${1 + dragProgress * 0.06})`,
                touchAction: 'none',
              }}
              className="absolute left-1/2 top-1/2 z-20 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center cursor-grab active:cursor-grabbing hover:scale-105 transition-transform duration-150"
            >
              <img
                src={SEAL_IMAGE_URL}
                alt="Envelope seal"
                draggable={false}
                className="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_0_20px_rgba(239,68,68,0.75)]"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-2.5 rounded-xl bg-neutral-800 hover:bg-red-600 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white transition-all duration-150 cursor-pointer"
            >
              Back
            </button>
          </div>
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-6xl p-2 sm:p-6 space-y-6 text-center flex flex-col items-center">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] bg-red-600/20 text-red-400 border border-red-500/30">
            Chapter 05
          </span>

          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white min-h-[2.5rem]">
              <span>{shownPrefix}</span>
              {showSpace && <span> </span>}
              <span className="text-red-500">{shownName}</span>
              <span className="inline-block w-0.5 h-7 sm:h-8 ml-1 align-middle bg-red-500 animate-pulse" />
            </h1>
            <p className="text-neutral-300 text-xs sm:text-sm max-w-md mx-auto">
              {LETTER_SUBCAPTION}
            </p>
          </div>

          <div className="relative w-full max-w-5xl min-h-[40rem] sm:min-h-[54rem] flex items-center justify-center">
            <img
              src={LETTER_BG_IMAGE_URL}
              alt="Letter background"
              draggable={false}
              className="w-full h-[40rem] sm:h-[54rem] max-h-[96vh] object-fill select-none pointer-events-none"
            />
            <div
              style={{ color: '#000000' }}
              className="absolute inset-0 flex flex-col items-center justify-start px-20 sm:px-36 pt-44 sm:pt-56 pb-16 space-y-3 text-black"
            >
              <p
                style={{ color: '#000000' }}
                className="text-xs sm:text-base text-black leading-relaxed max-w-md w-full text-justify"
              >
                {LETTER_BODY}
              </p>
              <p
                style={{ color: '#000000' }}
                className="text-xs sm:text-sm font-semibold text-black max-w-md w-full text-right"
              >
                {LETTER_SIGN}
              </p>
            </div>
          </div>

          <div className="pt-2 w-full flex flex-col items-center justify-center">
            <div
              role="button"
              tabIndex={0}
              aria-label="Drag arrow up to close letter"
              onPointerDown={handleClosePointerDown}
              onPointerMove={handleClosePointerMove}
              onPointerUp={handleClosePointerUp}
              onPointerCancel={handleClosePointerUp}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsOpened(false);
                }
              }}
              style={{
                transform: `translateY(${closeDragY}px)`,
                touchAction: 'none',
              }}
              className="flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing text-neutral-300 hover:text-red-400 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-red-500 animate-bounce"
              >
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
              </svg>
              <span className="text-xs font-semibold uppercase tracking-wider">
                Drag arrow up to close
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
