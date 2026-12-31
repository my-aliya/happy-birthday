import React, { useEffect, useMemo, useState } from 'react';

function PetalIcon({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden="true">
      <path d="M12 2C9.5 6.2 4 9.2 4 14.5C4 18.7 7.6 22 12 22C16.4 22 20 18.7 20 14.5C20 9.2 14.5 6.2 12 2Z" />
    </svg>
  );
}

function HeartSvg({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

const NEON_COLORS = [
  { color: '#ff6fb5', glow: 'rgba(255, 111, 181, 0.9)' }, // Neon Pink
  { color: '#67e8f9', glow: 'rgba(103, 232, 249, 0.9)' }, // Electric Cyan
  { color: '#c084fc', glow: 'rgba(192, 132, 252, 0.9)' }, // Soft Violet
  { color: '#fcd34d', glow: 'rgba(252, 211, 77, 0.9)' },  // Warm Gold
  { color: '#6ee7b7', glow: 'rgba(110, 231, 183, 0.9)' }, // Mint Glow
  { color: '#fda4af', glow: 'rgba(253, 164, 175, 0.9)' }, // Rose Coral
];

export function AmbientBackdrop({ tone = 'dark', celebration = false }) {
  const [cursorSparkles, setCursorSparkles] = useState([]);

  const fairyBulbs = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: `bulb-${i}`,
        ...NEON_COLORS[i % NEON_COLORS.length],
        drop: i % 2 === 0 ? 10 : 18,
        delay: `${(i * 0.28).toFixed(2)}s`,
        dur: `${2.1 + (i % 4) * 0.45}s`,
      })),
    []
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: `star-${i}`,
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53 + 7) % 96}%`,
        size: 2 + (i % 3) * 1.6,
        dur: `${2.8 + (i % 5) * 0.75}s`,
        delay: `${(i % 7) * 0.45}s`,
        color: NEON_COLORS[i % NEON_COLORS.length].color,
      })),
    []
  );

  const floaters = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: `floater-${i}`,
        left: `${4 + ((i * 17) % 90)}%`,
        size: 11 + (i % 4) * 4,
        dur: `${12 + (i % 5) * 3}s`,
        delay: `${i * -1.9}s`,
        isHeart: i % 2 === 0,
        neon: NEON_COLORS[i % NEON_COLORS.length].color,
      })),
    []
  );

  // Lightweight cursor sparkle trail only on fine-pointer desktop devices
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    let lastTime = 0;
    const handleMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 85) return;
      lastTime = now;
      const id = now + Math.random();
      const color = NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)].color;
      setCursorSparkles((prev) => [
        ...prev.slice(-9),
        { id, x: e.clientX, y: e.clientY, color },
      ]);
      window.setTimeout(() => {
        setCursorSparkles((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const isLight = tone === 'light';

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Colorful neon fairy-light garland along the top edge (mobile-friendly CSS) */}
      <div className="fixed inset-x-0 top-0 z-30 flex h-8 items-start justify-between px-2 sm:px-6">
        <div
          className="absolute inset-x-0 top-2 h-[1px]"
          style={{
            background: isLight
              ? 'rgba(155, 85, 118, 0.25)'
              : 'rgba(255, 224, 240, 0.28)',
          }}
        />
        {fairyBulbs.map((bulb) => (
          <span
            key={bulb.id}
            className="relative flex flex-col items-center animate-neon-bulb"
            style={{
              '--bulb-delay': bulb.delay,
              '--bulb-dur': bulb.dur,
            }}
          >
            <span
              className="w-[1px]"
              style={{
                height: `${bulb.drop}px`,
                background: isLight ? 'rgba(140, 72, 105, 0.35)' : 'rgba(255, 220, 240, 0.38)',
              }}
            />
            <span
              className="h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3"
              style={{
                backgroundColor: bulb.color,
                boxShadow: isLight
                  ? `0 0 8px 2px ${bulb.glow}`
                  : `0 0 12px 4px ${bulb.glow}, 0 0 24px 7px ${bulb.glow}`,
              }}
            />
          </span>
        ))}
      </div>

      {/* Multi-color soft neon ambient orbs */}
      <div
        className="absolute -top-24 -left-24 h-72 w-72 sm:h-[28rem] sm:w-[28rem] rounded-full blur-3xl animate-neon-drift-a"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(255,111,181,0.28) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(255,111,181,0.3) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 h-72 w-72 sm:h-[30rem] sm:w-[30rem] rounded-full blur-3xl animate-neon-drift-b"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(103,232,249,0.24) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(103,232,249,0.22) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 sm:h-[26rem] sm:w-[26rem] rounded-full blur-3xl animate-pulse-glow"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(192,132,252,0.24) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(192,132,252,0.26) 0%, transparent 70%)',
        }}
      />

      {/* Twinkling colorful stars */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: isLight ? s.color : '#fff6fb',
            boxShadow: isLight
              ? `0 0 6px ${s.color}`
              : `0 0 10px 2px ${s.color}`,
            opacity: isLight ? 0.55 : 0.85,
            '--twinkle-dur': s.dur,
            '--twinkle-delay': s.delay,
          }}
        />
      ))}

      {/* Gentle drifting neon-tinted hearts & petals */}
      {floaters.map((f) => (
        <span
          key={f.id}
          className="absolute bottom-0 animate-drift-up"
          style={{
            left: f.left,
            '--drift-dur': celebration ? '8s' : f.dur,
            '--drift-delay': f.delay,
            color: f.neon,
            opacity: isLight ? 0.3 : 0.38,
            filter: isLight ? 'none' : `drop-shadow(0 0 6px ${f.neon})`,
          }}
        >
          {f.isHeart ? (
            <HeartSvg className="block" style={{ width: f.size, height: f.size }} />
          ) : (
            <PetalIcon className="block" style={{ width: f.size, height: f.size }} />
          )}
        </span>
      ))}

      {/* Desktop colorful cursor sparkles */}
      {cursorSparkles.map((sp) => (
        <span
          key={sp.id}
          className="fixed h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-700 ease-out"
          style={{
            left: sp.x,
            top: sp.y,
            background: `radial-gradient(circle, #ffffff 0%, ${sp.color} 60%, transparent 90%)`,
            boxShadow: `0 0 12px ${sp.color}`,
          }}
        />
      ))}
    </div>
  );
}
