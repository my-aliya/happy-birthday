import React from 'react';
import { Music, VolumeX } from 'lucide-react';

export function MusicToggle({ isPlaying, onToggle }) {
  return (
    <div className="fixed top-3.5 right-3.5 z-40 sm:top-5 sm:right-6">
      {/* Subtle neon pulsing halo so mobile visitors spot the music button immediately */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1 rounded-full blur-md transition-opacity duration-500 ${
          isPlaying ? 'opacity-80 animate-neon-pulse' : 'opacity-65 animate-neon-pulse'
        }`}
        style={{
          background:
            'linear-gradient(120deg, #ff6fb5 0%, #c084fc 36%, #67e8f9 68%, #fcd34d 100%)',
        }}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute song' : 'Play song'}
        className={`relative flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 active:scale-95 sm:px-4 sm:py-2.5 ${
          isPlaying
            ? 'border-pink-200/80 bg-gradient-to-r from-[#ff6fb5] via-[#a855f7] to-[#38bdf8] text-white shadow-[0_0_24px_rgba(255,111,181,0.65)]'
            : 'border-white/55 bg-[#2a0f24]/88 text-white shadow-[0_0_20px_rgba(192,132,252,0.55)] backdrop-blur-md hover:bg-[#3d1735]'
        }`}
      >
        {isPlaying ? (
          <>
            <Music className="h-3.5 w-3.5 sm:h-4 sm:w-4 animate-bounce" style={{ animationDuration: '1.8s' }} />
            <span>Playing</span>
            <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
              {[0, 0.2, 0.38].map((delay, i) => (
                <span
                  key={i}
                  className="w-0.5 rounded-full bg-white"
                  style={{
                    height: '100%',
                    animation: `eqBar 0.85s ease-in-out ${delay}s infinite`,
                  }}
                />
              ))}
            </span>
          </>
        ) : (
          <>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-85" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>
            <VolumeX className="h-3.5 w-3.5 text-pink-200 sm:h-4 sm:w-4" />
            <span>Play Song</span>
          </>
        )}
      </button>
    </div>
  );
}
