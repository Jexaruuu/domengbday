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

const LETTER_PARAGRAPHS = [
  "hi donggg, happy happiest birthday to you, my loveee!! 🤍",
  "first of all, thank youuu for coming into my life. thank you for loving me the way you do, for taking care of me, for spoiling me, for making efforts just to make me happy, and most especially, for always being there whenever i'm not okay. i hope you know how much i appreciate everything u do for me, even the smallest things. sometimes, hindi ko man nasasabi nang maayos, but please know that i notice every little effort, every reassurance, every time you choose to understand me, and every little thing you do just to make me feel loved.",
  "i'm always grateful kasi God gave me someone like you. a Domeng who's so kind, gentle, patient, understanding, loving, and handsome syempre HAHAHA. you have no idea how much it means to me to have someone like you in my life. after everything i've been through, it's such a beautiful feeling to finally experience a kind of love that doesn't make me question if my feelings are too much. someone who makes me feel safe, heard, and understood. thank you for treating my heart with so much gentleness, dong.",
  "on your special day, i pray that God gives you all the happiness your heart deserves. i hope He continues to guide you in every decision you make, protect you wherever you go, and bless you with the things you've been silently praying for. sana lahat ng pagod mo will eventually turn into something beautiful, and sana you never lose yourself while chasing all your dreams. i'm always proud of you, dong, even for the little things that you sometimes don't give yourself enough credit for.",
  "i want you to know na hindi lang ako nandito para sa happy moments mo. i'll be here even on days when things don't go as planned, when you're tired, when you feel lost, or when everything gets a little too heavy. you don't always have to be strong around me, okay? you can rest, you can be vulnerable, and you can let me take care of you, too. i want to be someone you can run to, someone you can share your worries with, and someone who will always remind you that you don't have to go through everything alone.",
  "i know i'm not perfect, and i know there are times na hindi rin ako madaling intindihin, but i hope you never doubt how genuine my love is for you. i want to grow with you, learn with you, celebrate your achievements, support your dreams, and experience all the little things life has in store for us. i want to see more versions of you as you grow older, and i hope i get to be beside you through all of them.",
  "happy birthday again, my donggg!! thank you for existing, for choosing me, and for making my life feel a little softer and warmer. i'm so lucky to have you, and if there's one thing i'll never get tired of, it's being grateful that i have you. i love you so so much daddi. enjoy your day my love. you deserve all the good things in this world. MWA MWA!! 🤍",
];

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
            A Special <span className="text-red-500">Letter</span>
          </h1>

          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            Drag the seal upward to open the envelope and read your letter.
          </p>

          <div className="relative w-80 sm:w-96 h-60 sm:h-72 my-4 flex items-center justify-center">
            <img
              src={ENVELOPE_IMAGE_URL}
              alt="Envelope"
              draggable={false}
              className="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_18px_40px_rgba(220,38,38,0.35)]"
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

          <div className="relative w-full max-w-5xl h-[42rem] sm:h-[54rem] max-h-[92vh] flex items-center justify-center">
            <img
              src={LETTER_BG_IMAGE_URL}
              alt="Letter background"
              draggable={false}
              className="w-full h-full object-fill select-none pointer-events-none"
            />

          
            <div className="absolute inset-x-14 sm:inset-x-36 top-32 sm:top-44 bottom-32 sm:bottom-44 flex flex-col items-center">
              <div
                style={{ color: '#000000' }}
                className="w-full max-w-md h-full overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden space-y-3.5 text-black select-text"
              >
                {LETTER_PARAGRAPHS.map((paragraph, idx) => (
                  <p
                    key={idx}
                    style={{ color: '#000000' }}
                    className={`text-[11px] sm:text-sm text-black leading-relaxed ${
                      idx === 0 ? 'font-semibold text-left' : 'text-justify'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}

                <p
                  style={{ color: '#000000' }}
                  className="pt-2 text-xs sm:text-sm font-semibold text-black text-right"
                >
                  {LETTER_SIGN}
                </p>
              </div>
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
