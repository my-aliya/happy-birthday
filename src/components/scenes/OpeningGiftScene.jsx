import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { birthdayContent } from '../../config/birthdayContent';
import { fireGiftBurst } from '../../utils/confetti';
import { soundEngine } from '../../utils/soundEngine';

export function OpeningGiftScene({ onComplete, onFirstInteract }) {
  const [phase, setPhase] = useState('idle'); // idle | unwrapping | burst
  const [tilt, setTilt] = useState({ x: -16, y: 24 });

  const handleOpen = () => {
    if (phase !== 'idle') return;
    if (onFirstInteract) onFirstInteract();
    soundEngine.playSparkleBurst();
    setPhase('unwrapping');

    window.setTimeout(() => {
      setPhase('burst');
      fireGiftBurst();
    }, 620);

    window.setTimeout(() => {
      onComplete();
    }, 1850);
  };

  const handlePointerMove = (e) => {
    if (phase !== 'idle') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -16 - py * 18,
      y: 24 + px * 26,
    });
  };

  const handlePointerLeave = () => {
    if (phase !== 'idle') return;
    setTilt({ x: -16, y: 24 });
  };

  const burstParticles = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const radius = 110 + (i % 3) * 48;
    return {
      id: i,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius - 55,
      scale: 0.7 + (i % 3) * 0.35,
      delay: (i % 5) * 0.04,
      isHeart: i % 2 === 0,
    };
  });

  return (
    <motion.section
      key="opening-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-14 text-center"
      style={{
        background:
          'radial-gradient(circle at 50% 32%, rgba(92,34,68,0.88) 0%, rgba(42,14,32,0.96) 52%, #150610 100%)',
      }}
    >
      {/* Subtle blended dreamy night garden aura */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20 mix-blend-screen"
        style={{ backgroundImage: `url(${birthdayContent.assets.gardenArt})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 18%, rgba(21,6,16,0.86) 82%)',
        }}
        aria-hidden="true"
      />

      {/* Eyebrow message */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: phase === 'burst' ? 0.25 : 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-lg"
      >
        <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-rose-200/25 bg-white/5 px-3.5 py-1 text-xs tracking-wider text-rose-200/90 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          {birthdayContent.recipient.name} के लिए
        </p>

        <h1 className="font-display mt-3 text-4xl font-semibold leading-[1.35] tracking-normal text-gradient-rosegold sm:text-5xl md:text-6xl">
          {birthdayContent.opening.greeting}{' '}
          <Heart className="mb-1 inline-block h-7 w-7 fill-rose-300/90 text-rose-200 align-middle sm:h-9 sm:w-9" />
        </h1>
        <p className="mt-2.5 text-base text-rose-100/82 sm:text-lg">
          {birthdayContent.opening.subtitle}
        </p>
      </motion.div>

      {/* Interactive 3D Gift Stage */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="gift-stage relative z-10 my-10 flex h-64 w-full max-w-md items-center justify-center sm:my-12 sm:h-72"
      >
        {/* Warm glow behind box */}
        <motion.div
          animate={
            phase === 'burst'
              ? { scale: [1, 2.3], opacity: [0.55, 0.95] }
              : { scale: [0.95, 1.08, 0.95], opacity: [0.42, 0.65, 0.42] }
          }
          transition={
            phase === 'burst'
              ? { duration: 0.9, ease: 'easeOut' }
              : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="pointer-events-none absolute h-52 w-52 rounded-full blur-3xl sm:h-64 sm:w-64"
          style={{
            background:
              'radial-gradient(circle, rgba(255,220,176,0.75) 0%, rgba(244,168,192,0.45) 45%, rgba(207,179,247,0.2) 72%, transparent 100%)',
          }}
        />

        {/* Burst particles on open */}
        <AnimatePresence>
          {phase === 'burst' && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {burstParticles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    scale: p.scale,
                    opacity: 0,
                    rotate: p.isHeart ? 18 : 140,
                  }}
                  transition={{ duration: 1.15, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute"
                >
                  {p.isHeart ? (
                    <Heart className="h-5 w-5 fill-rose-300 text-rose-100 drop-shadow-[0_0_8px_rgba(244,168,192,0.9)]" />
                  ) : (
                    <Sparkles className="h-5 w-5 text-amber-200 drop-shadow-[0_0_10px_rgba(255,226,173,0.95)]" />
                  )}
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Ground Shadow */}
        <motion.div
          animate={{
            scale: phase === 'idle' ? [1, 0.92, 1] : 0.85,
            opacity: phase === 'burst' ? 0.25 : 0.55,
          }}
          transition={{ duration: 4, repeat: phase === 'idle' ? Infinity : 0, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-4 h-7 w-44 rounded-full bg-black/70 blur-xl sm:w-52"
        />

        {/* Tappable 3D CSS Box */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="अपना जन्मदिन तोहफ़ा खोलो"
          animate={
            phase === 'idle'
              ? { y: [0, -10, 0] }
              : phase === 'unwrapping'
              ? { y: 4, scale: [1, 1.04, 0.98] }
              : { y: 12, scale: 1.02 }
          }
          transition={
            phase === 'idle'
              ? { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
          }
          className="group relative flex items-center justify-center focus:outline-none [--box-w:170px] [--box-h:140px] sm:[--box-w:210px] sm:[--box-h:170px]"
        >
          <div
            className="gift-box-3d"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            {/* Base faces */}
            <div className="gift-face gift-front">
              <motion.div
                className="ribbon-vertical"
                animate={phase !== 'idle' ? { scaleY: 0.1, opacity: 0, y: 20 } : { opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
            </div>
            <div className="gift-face gift-back">
              <motion.div
                className="ribbon-vertical"
                animate={phase !== 'idle' ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
            </div>
            <div className="gift-face gift-right">
              <motion.div
                className="ribbon-vertical"
                animate={phase !== 'idle' ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
            </div>
            <div className="gift-face gift-left">
              <motion.div
                className="ribbon-vertical"
                animate={phase !== 'idle' ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
            </div>
            <div className="gift-face gift-bottom" />
            <div className="gift-inner-glow" />

            {/* Light Beam shooting upward when opened */}
            <AnimatePresence>
              {phase === 'burst' && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0.1 }}
                  animate={{ opacity: [0, 0.95, 0.75], scaleY: 1 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="pointer-events-none absolute left-1/2 bottom-1/2 h-72 w-40 -translate-x-1/2 origin-bottom blur-xl"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(255,244,214,0.95) 0%, rgba(244,168,192,0.5) 45%, transparent 100%)',
                  }}
                />
              )}
            </AnimatePresence>

            {/* 3D Lifting Lid & Satin Bow */}
            <motion.div
              className="gift-lid"
              animate={
                phase === 'idle'
                  ? { y: 0, rotateX: 0, opacity: 1 }
                  : phase === 'unwrapping'
                  ? { y: -14, rotateX: 16, rotateZ: -4, opacity: 1 }
                  : { y: -145, rotateX: 108, rotateZ: -18, opacity: 0 }
              }
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="lid-top">
                <div className="lid-ribbon-x" />
                <div className="lid-ribbon-y" />
                {/* Sculpted Rose-Gold Bow */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative h-12 w-12">
                    <span
                      className="absolute -left-5 top-1 h-7 w-10 -rotate-24 rounded-[50%_50%_15%_50%] border border-amber-100/80 shadow-md"
                      style={{
                        background:
                          'linear-gradient(135deg, #f7d9c4 0%, #d49674 55%, #f4b6c8 100%)',
                      }}
                    />
                    <span
                      className="absolute -right-5 top-1 h-7 w-10 rotate-24 rounded-[50%_50%_50%_15%] border border-amber-100/80 shadow-md"
                      style={{
                        background:
                          'linear-gradient(135deg, #f7d9c4 0%, #d49674 55%, #f4b6c8 100%)',
                      }}
                    />
                    <span className="absolute left-1/2 top-2 h-5 w-5 -translate-x-1/2 rounded-full border border-white/80 bg-gradient-to-br from-amber-100 to-rose-300 shadow-lg" />
                  </div>
                </div>
              </div>
              <div className="lid-front" />
              <div className="lid-back" />
              <div className="lid-left" />
              <div className="lid-right" />
            </motion.div>
          </div>
        </motion.button>
      </div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: phase === 'idle' ? 1 : 0, y: 0 }}
        transition={{ delay: 0.35, duration: 0.65 }}
        className="relative z-10 flex flex-col items-center gap-3"
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={phase !== 'idle'}
          className="btn-magic inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base tracking-wide"
        >
          <Gift className="h-4 w-4 sm:h-5 sm:w-5" />
          <span>{birthdayContent.opening.buttonText}</span>
        </button>
        <p className="text-xs tracking-wide text-rose-100/55">
          {birthdayContent.opening.tapHint}
        </p>
      </motion.div>
    </motion.section>
  );
}
