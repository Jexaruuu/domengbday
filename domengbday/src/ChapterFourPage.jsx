import { useMemo, useState, useRef, useEffect } from 'react';
import ChapterFivePage from './ChapterFivePage';

const CONFETTI_COLORS = [
  'bg-red-500',
  'bg-red-600',
  'bg-rose-500',
  'bg-red-400',
  'bg-red-700',
];

const SUB_CAPTION =
  'Special birthday voice notes recorded just for you, Dong. Tap play on each card to listen.';

const WAVE_BAR_HEIGHTS = [35, 65, 90, 50, 75, 100, 60, 85, 45, 95, 70, 55, 80, 40, 90, 65, 50, 75];

const VOICE_GREETINGS = [
  {
    id: 1,
    name: 'Lexi / Ga',
    avatar: 'lex.png',
    audio: 'lex.mp3',
  },
  {
    id: 2,
    name: 'Sato',
    avatar: 'sato.jpg',
    audio: 'sato.mp3',
  },
  {
    id: 3,
    name: 'Levi',
    avatar: 'levi.png',
    audio: 'levi.mp3',
  },
  {
    id: 4,
    name: 'Buko',
    avatar: 'buko.png',
    audio: 'buko.mp3',
  },
  {
    id: 5,
    name: 'Rio',
    avatar: 'rio.png',
    audio: 'rio4.mp3',
  },
    {
    id: 6,
    name: 'Reila',
    avatar: 'reila.png',
    audio: 'reila.mp3',
  },
    {
    id: 7,
    name: 'Ems',
    avatar: 'ems.png',
    audio: 'ems.mp3',
  },
      {
    id: 8,
    name: 'Medusa',
    avatar: 'medusa.png',
    audio: 'medusa.mp3',
  },
     {
    id: 9,
    name: 'Rayn',
    avatar: 'rayn.png',
    audio: 'rayn3.mp3',
  },
       {
    id: 10,
    name: 'Lau',
    avatar: 'lau.jpg',
    audio: 'lau.mp3',
  },
    {
    id: 11,
    name: 'Ordi',
    avatar: 'ordi.jpg',
    audio: 'ordi.mp3',
  },
      {
    id: 12,
    name: 'Mishi',
    avatar: 'mishi.jpg',
    audio: 'mishi.mp3',
  },
        {
    id: 13,
    name: 'Pai',
    avatar: 'pai.jpg',
    audio: 'pai.mp3',
  },
           {
    id: 14,
    name: 'Migz',
    avatar: 'migz.png',
    audio: 'migz.mp3',
  },
          {
    id: 15,
    name: 'Brain',
    avatar: 'brain.jpg',
    audio: 'brain.mp3',
  },
  {
    id: 16,
    name: 'Jex',
    avatar: 'jex.webp',
    audio: 'jex.mp3',
  },
];

const BONUS_VOICE_GREETINGS = [
  {
    id: 17,
    name: 'Bori',
    avatar: 'bori.png',
    audio: 'bori.mp3',
  },
    {
    id: 18,
    name: 'Shi',
    avatar: 'shi.png',
    audio: 'shi.mp3',
  },
    {
    id: 19,
    name: 'Floo',
    avatar: 'floo.png',
    audio: 'floo.mp3',
  },
];

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function VoiceGreetingCard({ item, isPlaying, onPlayToggle, onEnded, onEnlargeAvatar }) {
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const canEnlarge = item.name === 'Sato';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className="p-2 flex flex-col gap-2 transition-all duration-200"
      style={{ width: '100%' }}
    >
      <audio
        ref={audioRef}
        src={item.audio}
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => {
          setCurrentTime(0);
          onEnded();
        }}
      />

      <div className="w-full flex items-center justify-between gap-2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-red-300 truncate">
          {item.name}
        </span>
        <span
          className={`text-[10px] font-medium tabular-nums ${
            isPlaying ? 'text-red-400' : 'text-neutral-400'
          }`}
          style={{ fontSize: '10px' }}
        >
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>

      <div className="w-full flex flex-row items-center gap-2.5" style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
        <div
          role={canEnlarge ? 'button' : undefined}
          tabIndex={canEnlarge ? 0 : undefined}
          onClick={canEnlarge ? () => onEnlargeAvatar(item) : undefined}
          onKeyDown={
            canEnlarge
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onEnlargeAvatar(item);
                  }
                }
              : undefined
          }
          aria-label={canEnlarge ? `Enlarge ${item.name} avatar` : undefined}
          className={`w-11 h-11 rounded-full p-0.5 bg-gradient-to-tr from-red-600 via-red-500 to-red-900 shrink-0 transition-transform duration-200 ${
            isPlaying ? 'scale-105 shadow-[0_0_14px_rgba(239,68,68,0.5)]' : ''
          } ${canEnlarge ? 'cursor-pointer hover:scale-105' : ''}`}
          style={{ width: '44px', height: '44px', flexShrink: 0, cursor: canEnlarge ? 'pointer' : 'default' }}
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-neutral-900 border border-neutral-950">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-full h-full object-cover"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onPlayToggle}
          aria-label={isPlaying ? `Pause ${item.name}` : `Play ${item.name}`}
          className={`w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 transition-all duration-150 cursor-pointer active:scale-95 ${
            isPlaying
              ? 'bg-rose-500 hover:bg-rose-400 shadow-[0_0_16px_rgba(244,63,94,0.55)]'
              : 'bg-red-600 hover:bg-red-500 shadow-md shadow-red-600/30'
          }`}
          style={{ width: '36px', height: '36px', flexShrink: 0 }}
        >
          {isPlaying ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3.5 h-3.5"
              style={{ width: '14px', height: '14px' }}
            >
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3.5 h-3.5 ml-0.5"
              style={{ width: '14px', height: '14px', marginLeft: '2px' }}
            >
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          )}
        </button>

        <div
          className="relative flex-1 min-w-0 h-8 px-1.5 flex items-center overflow-hidden"
          style={{ position: 'relative', flex: 1, minWidth: 0, height: '32px', display: 'flex', alignItems: 'center' }}
        >
          <div
            className="w-full h-5 flex items-center justify-between gap-[3px]"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', height: '20px', gap: '3px' }}
          >
            {WAVE_BAR_HEIGHTS.map((heightPercent, idx) => {
              const barPercent = ((idx + 1) / WAVE_BAR_HEIGHTS.length) * 100;
              const isReached = progressPercent >= barPercent;
              const dynamicHeight = isPlaying
                ? Math.max(25, ((heightPercent + ((idx * 19) % 45)) % 100))
                : heightPercent;

              return (
                <span
                  key={idx}
                  style={{
                    height: `${dynamicHeight}%`,
                    width: '3px',
                    borderRadius: '9999px',
                    background: isReached || isPlaying
                      ? 'linear-gradient(to top, #dc2626, #fda4af)'
                      : '#404040',
                    transition: 'height 180ms ease, background 150ms ease',
                  }}
                />
              );
            })}
          </div>

          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label={`Seek ${item.name}`}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
          />
        </div>
      </div>
    </div>
  );
}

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
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" style={{ pointerEvents: 'none', position: 'fixed', inset: 0, overflow: 'hidden', zIndex: 0 }}>
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            position: 'absolute',
            top: '-24px',
          }}
          className={`absolute -top-6 animate-confetti ${piece.color} ${piece.size}`}
        />
      ))}
    </div>
  );
}

export default function ChapterFourPage({ onBack }) {
  const [playingId, setPlayingId] = useState(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [enlargedAvatar, setEnlargedAvatar] = useState(null);
  const [showChapterFive, setShowChapterFive] = useState(false);
  const [showWarningAlert, setShowWarningAlert] = useState(false);
  const [warningDismissed, setWarningDismissed] = useState(false);
  const [bonusUnlocked, setBonusUnlocked] = useState(false);
  const listRef = useRef(null);

  const visibleGreetings = useMemo(() => {
    return bonusUnlocked ? [...VOICE_GREETINGS, ...BONUS_VOICE_GREETINGS] : VOICE_GREETINGS;
  }, [bonusUnlocked]);

  const updateScrollIndicators = () => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollUp(el.scrollTop > 4);
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
    setCanScrollDown(!atBottom);
    if (atBottom && !warningDismissed && !bonusUnlocked) {
      setShowWarningAlert(true);
    }
  };

  useEffect(() => {
    updateScrollIndicators();
  }, [visibleGreetings.length]);

  const handleScrollBy = (offset) => {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({ top: offset, behavior: 'smooth' });
  };

  const handleListenClick = () => {
    setBonusUnlocked(true);
    setShowWarningAlert(false);
    setWarningDismissed(true);
    setTimeout(() => {
      const el = listRef.current;
      if (el) {
        el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
      }
      if (BONUS_VOICE_GREETINGS[0]) {
        setPlayingId(BONUS_VOICE_GREETINGS[0].id);
      }
    }, 60);
  };

  if (showChapterFive) {
    return <ChapterFivePage onBack={() => setShowChapterFive(false)} />;
  }

  return (
    <div
      className="relative min-h-screen w-full bg-neutral-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/60 via-neutral-950 to-black text-white flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        background: 'radial-gradient(ellipse at top, rgba(69,10,10,0.6), #0a0a0a 60%, #000)',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        overflow: 'hidden',
      }}
    >
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes warningPulse {
          0%, 100% {
            box-shadow: 0 0 35px rgba(220, 38, 38, 0.55), inset 0 0 24px rgba(220, 38, 38, 0.2);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 75px rgba(239, 68, 68, 0.9), inset 0 0 36px rgba(239, 68, 68, 0.35);
            transform: scale(1.015);
          }
        }
        @keyframes warningFlash {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
        @keyframes warningShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-4px); }
          40% { transform: translateX(4px); }
          60% { transform: translateX(-3px); }
          80% { transform: translateX(3px); }
        }
      `}</style>
      <RedConfetti />
      <div
        className="relative z-10 w-full max-w-xl rounded-3xl bg-neutral-900/80 border border-red-900/40 shadow-[0_0_50px_rgba(220,38,38,0.18)] backdrop-blur-xl p-6 sm:p-8 space-y-5"
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '576px',
          borderRadius: '24px',
          background: 'rgba(23,23,23,0.8)',
          border: '1px solid rgba(127,29,29,0.4)',
          boxShadow: '0 0 50px rgba(220,38,38,0.18)',
          padding: '32px',
        }}
      >
        <div className="text-center space-y-2" style={{ textAlign: 'center' }}>
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] bg-red-600/20 text-red-400 border border-red-500/30">
            Chapter 04
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ fontSize: '36px', fontWeight: 800, marginTop: '8px' }}>
            Voice <span className="text-red-500" style={{ color: '#ef4444' }}>Greetings</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed" style={{ fontSize: '14px', color: '#d4d4d4', maxWidth: '448px', margin: '8px auto 0' }}>
            {SUB_CAPTION}
          </p>
        </div>

        <div
          className="max-w-md mx-auto w-full flex flex-col items-center gap-1.5"
          style={{
            maxWidth: '448px',
            margin: '20px auto 0',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <div className="h-4 flex items-center justify-center" style={{ height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {canScrollUp && (
              <button
                type="button"
                onClick={() => handleScrollBy(-140)}
                aria-label="Scroll up"
                className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-widest text-red-400/80 hover:text-red-300 transition-colors cursor-pointer"
                style={{ fontSize: '10px', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3 h-3 animate-bounce"
                  style={{ width: '12px', height: '12px' }}
                >
                  <polyline points="18 15 12 9 6 15" />
                </svg>
                <span>Scroll Up</span>
              </button>
            )}
          </div>

          <div
            ref={listRef}
            onScroll={updateScrollIndicators}
            className="hide-scrollbar max-h-80 overflow-y-auto space-y-3 w-full"
            style={{
              maxHeight: '320px',
              overflowY: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              width: '100%',
            }}
          >
            {visibleGreetings.map((item) => (
              <VoiceGreetingCard
                key={item.id}
                item={item}
                isPlaying={playingId === item.id}
                onPlayToggle={() =>
                  setPlayingId((prev) => (prev === item.id ? null : item.id))
                }
                onEnded={() =>
                  setPlayingId((prev) => (prev === item.id ? null : prev))
                }
                onEnlargeAvatar={(avatarItem) => setEnlargedAvatar(avatarItem)}
              />
            ))}
          </div>

          <div className="h-4 flex items-center justify-center" style={{ height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {canScrollDown && (
              <button
                type="button"
                onClick={() => handleScrollBy(140)}
                aria-label="Scroll down"
                className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-widest text-red-400/80 hover:text-red-300 transition-colors cursor-pointer"
                style={{ fontSize: '10px', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
              >
                <span>Scroll Down</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3 h-3 animate-bounce"
                  style={{ width: '12px', height: '12px' }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="pt-1 flex items-center justify-center gap-3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginTop: '16px' }}>
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2.5 rounded-xl bg-neutral-800 hover:bg-red-600 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white transition-all duration-150 cursor-pointer"
            style={{
              padding: '10px 24px',
              borderRadius: '12px',
              background: '#262626',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#d4d4d4',
              cursor: 'pointer',
            }}
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setShowChapterFive(true)}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-600/30 transition-all duration-150 cursor-pointer"
            style={{
              padding: '10px 24px',
              borderRadius: '12px',
              background: '#dc2626',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            Next
          </button>
        </div>
      </div>

      {showWarningAlert && (
        <div
          onClick={() => {
            setShowWarningAlert(false);
            setWarningDismissed(true);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center p-4"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 40,
            background: 'rgba(69, 10, 10, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            animation: 'warningFlash 1.2s ease-in-out infinite',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl bg-neutral-950/95 border-2 border-red-500 p-7 text-center space-y-6"
            style={{
              position: 'relative',
              maxWidth: '448px',
              width: '100%',
              borderRadius: '24px',
              background: 'rgba(10, 10, 10, 0.96)',
              border: '2px solid #ef4444',
              padding: '28px',
              textAlign: 'center',
              animation: 'warningPulse 1.4s ease-in-out infinite, warningShake 0.45s ease-in-out 1',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '9999px',
                background: 'rgba(220, 38, 38, 0.25)',
                border: '1px solid rgba(248, 113, 113, 0.7)',
                color: '#fca5a5',
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                animation: 'warningFlash 0.9s ease-in-out infinite',
              }}
            >
              <span>⚠</span>
              <span>Incoming Transmission</span>
              <span>⚠</span>
            </div>

            <div
              style={{
                fontSize: '30px',
                lineHeight: 1.15,
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                color: '#ffffff',
                textShadow: '0 0 24px rgba(239, 68, 68, 0.9), 0 0 48px rgba(220, 38, 38, 0.6)',
                marginTop: '16px',
              }}
            >
              Warning, There&apos;s more voice message coming.
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                marginTop: '24px',
              }}
            >
              <button
                type="button"
                onClick={handleListenClick}
                className="cursor-pointer active:scale-95 transition-transform"
                style={{
                  padding: '14px 32px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
                  border: '1px solid #fca5a5',
                  color: '#ffffff',
                  fontSize: '13px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  boxShadow: '0 0 28px rgba(239, 68, 68, 0.75)',
                  cursor: 'pointer',
                }}
              >
                Listen
              </button>
            </div>
          </div>
        </div>
      )}

      {enlargedAvatar && (
        <div
          onClick={() => setEnlargedAvatar(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm w-full rounded-3xl bg-neutral-900 border border-red-900/50 p-4 space-y-3 shadow-[0_0_60px_rgba(220,38,38,0.25)]"
            style={{ position: 'relative', maxWidth: '384px', width: '100%', borderRadius: '24px', background: '#171717', border: '1px solid rgba(127,29,29,0.5)', padding: '16px' }}
          >
            <button
              type="button"
              aria-label="Close enlarged avatar"
              onClick={() => setEnlargedAvatar(null)}
              className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-neutral-950/85 hover:bg-red-600 border border-red-500/40 flex items-center justify-center text-neutral-200 hover:text-white transition-all duration-150 cursor-pointer"
              style={{ position: 'absolute', top: '24px', right: '24px', zIndex: 10, width: '32px', height: '32px', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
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
                style={{ width: '16px', height: '16px' }}
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img
              src={enlargedAvatar.avatar}
              alt={enlargedAvatar.name}
              className="w-full max-h-[65vh] object-contain rounded-2xl bg-neutral-950"
              style={{ width: '100%', maxHeight: '65vh', objectFit: 'contain', borderRadius: '16px' }}
            />
            <p className="text-xs font-semibold uppercase tracking-wider text-red-300 text-center" style={{ fontSize: '12px', textAlign: 'center', marginTop: '12px' }}>
              {enlargedAvatar.name}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
