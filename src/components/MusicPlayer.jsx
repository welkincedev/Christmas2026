import { useEffect, useRef, useState } from 'react';
import './MusicPlayer.css';

const AUDIO_SRC = '/audio/christmas-nocturne.mp3';
const TARGET_VOLUME = 0.55;
const FADE_DURATION_MS = 900;

/**
 * Floating Christmas music controller.
 * - Never autoplays without explicit user click.
 * - Smoothly fades volume in on play and out on pause.
 * - Gracefully handles load failures with a retry action.
 */
export default function MusicPlayer() {
  const audioRef = useRef(null);
  const fadeRafRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const cancelFade = () => {
    if (fadeRafRef.current) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  };

  const fadeVolume = (audio, from, to, duration, onComplete) => {
    cancelFade();
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = t * (2 - t);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
        if (onComplete) onComplete();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioError) {
      setAudioError(false);
      audio.load();
    }

    if (isPlaying) {
      setIsPlaying(false);
      fadeVolume(audio, audio.volume, 0, FADE_DURATION_MS, () => {
        audio.pause();
      });
    } else {
      try {
        audio.volume = 0;
        await audio.play();
        setIsPlaying(true);
        fadeVolume(audio, 0, TARGET_VOLUME, FADE_DURATION_MS);
      } catch {
        setIsPlaying(false);
        setAudioError(true);
      }
    }
  };

  useEffect(() => {
    return () => cancelFade();
  }, []);

  return (
    <aside className="music-dock" aria-label="Christmas background music">
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="none"
        onError={() => {
          setIsPlaying(false);
          setAudioError(true);
        }}
      />

      <button
        type="button"
        className={`music-pill ${isPlaying ? 'music-pill--playing' : ''}`}
        onClick={togglePlay}
        aria-pressed={isPlaying}
        aria-label={
          audioError
            ? 'Retry loading Christmas music'
            : isPlaying
            ? 'Pause Christmas music'
            : 'Play Christmas music'
        }
      >
        <span className="music-pill__icon" aria-hidden="true">
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1.2" />
              <rect x="14" y="5" width="4" height="14" rx="1.2" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
            </svg>
          )}
        </span>

        <span className="music-pill__info">
          <span className="music-pill__title">
            {audioError ? 'Tap to Retry' : isPlaying ? 'Playing' : 'Christmas Music'}
          </span>
          <span className="music-pill__track">
            {audioError ? 'Audio unavailable' : 'Silent Night · Nocturne'}
          </span>
        </span>

        <span className="music-pill__bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
    </aside>
  );
}
