import { useState, useEffect, useCallback, useMemo } from 'react';
import SurprisePage from './SurprisePage';
import MusicPlayer from './MusicPlayer';

const CORRECT_PIN = '127941';
const AVATAR_URL = 'dom.webp';
const LOWER_LEFT_IMAGE_URL = 'domlex2.png';
const UPPER_LEFT_IMAGE_URL = 'domlex4.png';
const UPPER_RIGHT_IMAGE_URL = 'domlex3.png';
const LOWER_RIGHT_IMAGE_URL = 'domlex5.png';
const GREETING_PREFIX = 'Happy Birthday, ';
const GREETING_NAME = 'Dong!';
const FULL_GREETING = `${GREETING_PREFIX}${GREETING_NAME}`;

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

function TypewriterGreeting() {
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    if (!isDeleting && charIndex < FULL_GREETING.length) {
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 95);
    } else if (!isDeleting && charIndex === FULL_GREETING.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, 55);
    } else if (isDeleting && charIndex === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 400);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting]);

  const currentText = FULL_GREETING.slice(0, charIndex);
  const prefixPart = currentText.slice(0, GREETING_PREFIX.length);
  const namePart = currentText.slice(GREETING_PREFIX.length);

  return (
    <h1 className="min-h-[4.5rem] sm:min-h-[6rem] text-4xl sm:text-5xl font-extrabold tracking-tight flex items-center justify-center flex-wrap">
      <span>{prefixPart}</span>
      <span className="text-red-500">{namePart}</span>
      <span className="inline-block w-[3px] h-8 sm:h-11 bg-red-500 ml-1 animate-pulse align-middle" />
    </h1>
  );
}

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showNextPage, setShowNextPage] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const handleDigit = useCallback(
    (digit) => {
      if (pin.length >= CORRECT_PIN.length || isUnlocked) return;
      const nextPin = pin + digit;
      setPin(nextPin);
      setError(false);

      if (nextPin.length === CORRECT_PIN.length) {
        if (nextPin === CORRECT_PIN) {
          setTimeout(() => {
            setIsUnlocked(true);
          }, 250);
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 600);
        }
      }
    },
    [pin, isUnlocked]
  );

  const handleBackspace = useCallback(() => {
    if (isUnlocked) return;
    setPin((prev) => prev.slice(0, -1));
    setError(false);
  }, [isUnlocked]);

  const handleClear = useCallback(() => {
    if (isUnlocked) return;
    setPin('');
    setError(false);
  }, [isUnlocked]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isUnlocked) return;
      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Escape') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isUnlocked, handleDigit, handleBackspace, handleClear]);

  return (
    <>
      <MusicPlayer />

      {!isUnlocked && (
        <>
          <img
            src={UPPER_LEFT_IMAGE_URL}
            alt="Decorative upper left"
            className="pointer-events-none fixed top-3 left-2 z-40 w-96 h-96 sm:w-96 sm:h-96 object-contain select-none -rotate-12"
          />
          <img
            src={UPPER_RIGHT_IMAGE_URL}
            alt="Decorative upper right"
            className="pointer-events-none fixed -top-3 right-3 z-40 w-96 h-96 sm:w-96 sm:h-96 object-contain select-none rotate-12"
          />
          <img
            src={LOWER_RIGHT_IMAGE_URL}
            alt="Decorative lower right"
            className="pointer-events-none fixed -bottom-3 right-2 z-40 w-96 h-96 sm:w-96 sm:h-96 object-contain select-none rotate-6"
          />
          <img
            src={LOWER_LEFT_IMAGE_URL}
            alt="Decorative corner"
            className="pointer-events-none fixed -bottom-4 left-0 z-40 w-96 h-96 sm:w-96 sm:h-96 object-contain select-none"
          />
        </>
      )}

      {!isUnlocked ? (
        <div className="relative min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/60 via-neutral-950 to-black flex items-center justify-center p-4 select-none overflow-hidden">
          <RedConfetti />
          <div className="relative z-10 w-full max-w-sm rounded-3xl bg-neutral-900/80 border border-red-900/40 shadow-[0_0_50px_rgba(220,38,38,0.18)] backdrop-blur-xl p-8 flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center shadow-lg shadow-red-600/30 mb-5 border border-red-500/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>

            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-red-500 mb-1">
              Restricted Access
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight text-center">
              Enter Passcode
            </h1>
            <p className="text-xs text-neutral-400 mt-1 text-center">
              Unlock to reveal your birthday surprise
            </p>

            <div className={`flex items-center gap-3 my-7 ${error ? 'animate-shake' : ''}`}>
              {Array.from({ length: CORRECT_PIN.length }, (_, index) => {
                const isFilled = index < pin.length;
                return (
                  <div
                    key={index}
                    className={`w-3.5 h-3.5 rounded-full transition-all duration-200 ${
                      error
                        ? 'bg-red-500 scale-110 shadow-[0_0_12px_rgba(239,68,68,0.9)]'
                        : isFilled
                        ? 'bg-red-600 scale-110 shadow-[0_0_14px_rgba(220,38,38,0.85)] border border-red-400'
                        : 'bg-neutral-800 border border-neutral-700'
                    }`}
                  />
                );
              })}
            </div>

            <div className="h-5 mb-2 flex items-center justify-center">
              {error && (
                <p className="text-xs font-medium text-red-500 tracking-wide">
                  Invalid passcode. Try again.
                </p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3.5 w-full max-w-[260px]">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigit(digit)}
                  className="h-16 rounded-2xl bg-neutral-900/90 hover:bg-red-950/50 active:bg-red-600 active:scale-95 border border-neutral-800 hover:border-red-700/60 text-xl font-semibold text-white transition-all duration-150 shadow-inner cursor-pointer"
                >
                  {digit}
                </button>
              ))}

              <button
                type="button"
                onClick={handleClear}
                className="h-16 rounded-2xl bg-neutral-950/60 hover:bg-neutral-800/80 active:scale-95 border border-neutral-800/80 text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-white transition-all duration-150 cursor-pointer"
              >
                Clear
              </button>

              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="h-16 rounded-2xl bg-neutral-900/90 hover:bg-red-950/50 active:bg-red-600 active:scale-95 border border-neutral-800 hover:border-red-700/60 text-xl font-semibold text-white transition-all duration-150 shadow-inner cursor-pointer"
              >
                0
              </button>

              <button
                type="button"
                onClick={handleBackspace}
                aria-label="Delete"
                className="h-16 rounded-2xl bg-neutral-950/60 hover:bg-neutral-800/80 active:scale-95 border border-neutral-800/80 flex items-center justify-center text-neutral-400 hover:text-red-400 transition-all duration-150 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                  <line x1="18" y1="9" x2="12" y2="15" />
                  <line x1="12" y1="9" x2="18" y2="15" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : showNextPage ? (
        <SurprisePage onBack={() => setShowNextPage(false)} />
      ) : (
        <div className="relative min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/50 via-neutral-950 to-black text-white flex flex-col items-center justify-center p-6 overflow-hidden">
          <RedConfetti />
          <div className="relative z-10 max-w-lg w-full text-center space-y-6 p-8 rounded-3xl bg-neutral-900/70 border border-red-900/40 shadow-[0_0_50px_rgba(220,38,38,0.15)] backdrop-blur-md">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-red-600/20 text-red-400 border border-red-500/30">
              Access Granted
            </span>

            <TypewriterGreeting />

            <div className="flex justify-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-red-600 via-red-500 to-red-900 shadow-[0_0_30px_rgba(220,38,38,0.45)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-neutral-900 border-2 border-neutral-950 flex items-center justify-center">
                  {!avatarError ? (
                    <img
                      src={AVATAR_URL}
                      alt="Domeng"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl sm:text-4xl font-extrabold text-red-500 tracking-wider">
                      D
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              I hope you will like this birthday surprise that I made for you. Click the button below to continue and see your surprise!
            </p>
            <button
              type="button"
              onClick={() => setShowNextPage(true)}
              className="px-7 py-3 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-red-600/30 transition-all duration-150 cursor-pointer"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </>
  );
}
