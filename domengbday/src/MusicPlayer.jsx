import { useState, useRef, useEffect, useCallback } from 'react';

const PLAYLIST = [
  {
    title: 'A Thousand Years',
    artist: 'Christina Perri',
    src: 'athousandyears.mp3',
  },
  {
    title: 'You',
    artist: 'Chase Atlantic',
    src: 'you.mp3',
  },
  {
    title: 'Angels',
    artist: 'Chase Atlantic',
    src: 'angels.mp3',
  },
  {
    title: 'Gravity',
    artist: 'Chase Atlantic',
    src: 'gravity.mp3',
  },
  {
    title: 'Moonlight',
    artist: 'Chase Atlantic',
    src: 'moonlight.mp3',
  },
  {
    title: 'Right Here',
    artist: 'Chase Atlantic',
    src: 'righthere.mp3',
  },
];

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const playlistRef = useRef(null);
  const playerRef = useRef(null);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragState = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startAudio = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          cleanup();
        })
        .catch(() => {});
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', startAudio);
      window.removeEventListener('keydown', startAudio);
    };

    startAudio();
    window.addEventListener('pointerdown', startAudio);
    window.addEventListener('keydown', startAudio);

    return cleanup;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = PLAYLIST[currentTrack].src;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrack]);

  const handlePlaylistWheel = (e) => {
    const el = playlistRef.current;
    if (!el) return;
    e.preventDefault();
    el.scrollTop += e.deltaY;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleVolumeChange = (e) => {
    const nextVolume = parseFloat(e.target.value);
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
      if (audioRef.current) audioRef.current.muted = false;
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audio) {
      audio.muted = nextMuted;
    }
  };

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrack((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const selectTrack = (index) => {
    setCurrentTrack(index);
    setIsPlaying(true);
  };

  const handlePointerDown = useCallback((e) => {
    if (e.target.closest('[data-no-drag]')) return;
    if (e.button !== 0) return;
    const rect = playerRef.current.getBoundingClientRect();
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
      moved: false,
    };
    playerRef.current.style.right = 'auto';
    playerRef.current.style.bottom = 'auto';
    playerRef.current.style.left = `${rect.left}px`;
    playerRef.current.style.top = `${rect.top}px`;
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragState.current.moved = true;
    }
    const nextX = Math.max(0, Math.min(window.innerWidth - 40, dragState.current.origX + dx));
    const nextY = Math.max(0, Math.min(window.innerHeight - 40, dragState.current.origY + dy));
    if (playerRef.current) {
      playerRef.current.style.left = `${nextX}px`;
      playerRef.current.style.top = `${nextY}px`;
    }
  }, []);

  const handlePointerUp = useCallback((e) => {
    if (!dragState.current.dragging) return;
    dragState.current.dragging = false;
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
    if (playerRef.current) {
      const rect = playerRef.current.getBoundingClientRect();
      setPosition({ x: rect.left, y: rect.top });
    }
  }, [handlePointerMove]);

  useEffect(() => {
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  if (isHidden) {
    return (
      <div
        ref={playerRef}
        style={{
          left: position.x ? `${position.x}px` : undefined,
          top: position.y ? `${position.y}px` : undefined,
        }}
        className="fixed bottom-5 right-5 z-50 select-none"
      >
        <audio
          ref={audioRef}
          src={PLAYLIST[currentTrack].src}
          onEnded={handleNext}
          preload="auto"
        />
        <button
          type="button"
          data-no-drag
          onClick={() => setIsHidden(false)}
          aria-label="Show music player"
          className="w-12 h-12 rounded-full bg-neutral-900/95 border border-red-900/60 shadow-[0_0_30px_rgba(220,38,38,0.35)] backdrop-blur-xl flex items-center justify-center text-red-400 hover:text-white hover:bg-red-600 transition-all cursor-pointer"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={playerRef}
      onPointerDown={handlePointerDown}
      style={{
        left: position.x ? `${position.x}px` : undefined,
        top: position.y ? `${position.y}px` : undefined,
      }}
      className={`fixed z-50 flex flex-col items-end select-none ${
        position.x ? '' : 'bottom-5 right-5'
      } cursor-grab active:cursor-grabbing`}
    >
      <audio
        ref={audioRef}
        src={PLAYLIST[currentTrack].src}
        onEnded={handleNext}
        preload="auto"
      />

      {!isPlaying && (
        <div className="mb-2 mr-12 flex flex-col items-center pointer-events-none animate-bounce">
          <span className="px-2.5 py-1 rounded-full bg-neutral-900/95 border border-red-500/40 text-[11px] font-medium text-neutral-200 shadow-lg backdrop-blur-md">
            press here to play music
          </span>
          <svg
            className="w-4 h-4 text-red-400 mt-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </div>
      )}

      {isExpanded && (
        <div
          data-no-drag
          className="mb-3 w-72 rounded-2xl bg-neutral-900/95 border border-red-900/50 shadow-[0_0_35px_rgba(220,38,38,0.25)] backdrop-blur-xl p-4 text-white"
        >
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-neutral-800">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red-500">
              Playlist ({PLAYLIST.length})
            </span>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="text-xs text-neutral-400 hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>

          <div
            ref={playlistRef}
            onWheel={handlePlaylistWheel}
            className="max-h-44 overflow-hidden space-y-1.5"
          >
            {PLAYLIST.map((track, index) => {
              const active = index === currentTrack;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => selectTrack(index)}
                  className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
                    active
                      ? 'bg-red-600/20 border border-red-500/40 text-white'
                      : 'hover:bg-neutral-800/80 text-neutral-400 hover:text-white border border-transparent'
                  }`}
                >
                  <div className="truncate pr-2">
                    <p className="text-xs font-semibold truncate">{track.title}</p>
                    <p className="text-[10px] text-neutral-400 truncate">{track.artist}</p>
                  </div>
                  {active && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 shrink-0">
                      {isPlaying ? 'Playing' : 'Paused'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div
        data-no-drag
        className="flex items-center gap-3 rounded-2xl bg-neutral-900/90 border border-red-900/50 shadow-[0_0_30px_rgba(220,38,38,0.22)] backdrop-blur-xl px-4 py-2.5"
      >
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="text-left max-w-[130px] cursor-pointer group"
        >
          <p className="text-xs font-semibold text-white truncate group-hover:text-red-400 transition-colors">
            {PLAYLIST[currentTrack].title}
          </p>
          <p className="text-[10px] text-neutral-400 truncate">
            {PLAYLIST[currentTrack].artist}
          </p>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous track"
            className="w-8 h-8 rounded-xl bg-neutral-800/80 hover:bg-neutral-700 flex items-center justify-center text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-9 h-9 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 flex items-center justify-center text-white shadow-md shadow-red-600/30 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next track"
            className="w-8 h-8 rounded-xl bg-neutral-800/80 hover:bg-neutral-700 flex items-center justify-center text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 pl-1 pr-1.5 h-8 rounded-xl bg-neutral-800/80">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
              className="w-6 h-6 flex items-center justify-center text-neutral-300 hover:text-red-400 transition-colors cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              aria-label="Volume"
              className="w-14 h-1 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label="Toggle playlist"
            className="w-8 h-8 rounded-xl bg-neutral-800/80 hover:bg-neutral-700 flex items-center justify-center text-neutral-300 hover:text-red-400 transition-colors cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setIsHidden(true)}
            aria-label="Hide music player"
            className="w-8 h-8 rounded-xl bg-neutral-800/80 hover:bg-red-600 flex items-center justify-center text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}