import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RotateCcw, Sparkles, Star, X } from 'lucide-react';
import { birthdayContent } from '../../config/birthdayContent';
import { fireGrandCelebration } from '../../utils/confetti';
import { soundEngine } from '../../utils/soundEngine';

export function FinalSurpriseScene({ onReplay, onCelebrationChange }) {
  const [revealed, setRevealed] = useState(false);
  const [showSecret, setShowSecret] = useState(false);

  const {
    eyebrow,
    heading,
    subtitle,
    buttonText,
    celebrationHeading,
    celebrationLines,
    celebrationSignoffLabel,
    celebrationSignoffName,
    replayText,
    hiddenSecretLabel,
    hiddenSecretTitle,
    hiddenSecretMessage,
    hiddenSecretSignoff,
  } = birthdayContent.final;

  const handleReveal = () => {
    setRevealed(true);
    if (onCelebrationChange) onCelebrationChange(true);
    soundEngine.playSparkleBurst();
    fireGrandCelebration();
  };

  const handleOpenSecret = () => {
    soundEngine.playChime();
    setShowSecret(true);
  };

  return (
    <motion.section
      key="final-scene"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-28 text-center"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, rgba(124,48,88,0.68) 0%, rgba(36,12,30,0.95) 55%, #12050f 100%)',
      }}
    >
      {/* Dreamy starry night garden backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-28 mix-blend-screen"
        style={{ backgroundImage: `url(${birthdayContent.assets.gardenArt})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(32,10,26,0.28) 0%, rgba(16,5,14,0.88) 85%)',
        }}
        aria-hidden="true"
      />

      {/* Rising celebratory hearts & sparkles */}
      <AnimatePresence>
        {revealed && (
          <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{
                  x: `${5 + ((i * 13) % 90)}vw`,
                  y: '105vh',
                  scale: 0.6 + (i % 3) * 0.35,
                  opacity: 0,
                }}
                animate={{
                  y: '-12vh',
                  opacity: [0, 0.9, 0.85, 0],
                  rotate: i % 2 === 0 ? 18 : -18,
                }}
                transition={{
                  duration: 6 + (i % 4) * 1.4,
                  delay: (i % 6) * 0.35,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="absolute"
              >
                {i % 2 === 0 ? (
                  <Heart className="h-6 w-6 fill-rose-300/80 text-rose-100 drop-shadow-[0_0_12px_rgba(244,168,192,0.85)]" />
                ) : (
                  <Sparkles className="h-6 w-6 text-amber-200 drop-shadow-[0_0_12px_rgba(255,226,173,0.9)]" />
                )}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-20 mx-auto w-full max-w-xl">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="final-teaser"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -14 }}
              transition={{ duration: 0.55 }}
              className="glass-dark rounded-[2rem] p-8 sm:p-11"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/25 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.22em] text-rose-100">
                <Heart className="h-3.5 w-3.5 fill-rose-300 text-rose-200" />
                {eyebrow}
              </span>

              <h2 className="font-display mt-5 text-4xl font-semibold text-gradient-rosegold sm:text-5xl md:text-6xl">
                {heading}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-rose-100/85 sm:text-lg">
                {subtitle}
              </p>

              <button
                type="button"
                onClick={handleReveal}
                className="btn-magic mt-8 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm sm:text-base"
              >
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>{buttonText}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="final-celebration"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="glass-dark rounded-[2rem] p-8 sm:p-12"
            >
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-amber-200/40 bg-gradient-to-br from-rose-300/35 to-purple-300/25 shadow-[0_0_40px_rgba(244,168,192,0.5)]"
              >
                <Heart className="h-8 w-8 fill-rose-200 text-rose-100" />
              </motion.div>

              <h2 className="font-display text-4xl font-semibold leading-[1.35] text-gradient-rosegold sm:text-5xl">
                {celebrationHeading}
              </h2>

              <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-rose-100/85 sm:text-base">
                {celebrationLines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-rose-200/20 pt-5">
                <p className="text-xs uppercase tracking-[0.22em] text-rose-100/65">
                  {celebrationSignoffLabel}
                </p>
                <p className="font-script mt-1 text-4xl text-gradient-rosegold sm:text-5xl">
                  {celebrationSignoffName}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onReplay}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-200/30 bg-white/10 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-rose-100 backdrop-blur-md transition hover:bg-white/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{replayText}</span>
                </button>
              </div>

              {/* Hidden Surprise Star Button */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleOpenSecret}
                  className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] text-amber-200/70 transition hover:text-amber-200"
                >
                  <Star className="h-3.5 w-3.5 fill-amber-200/40 text-amber-200 animate-twinkle" />
                  <span className="underline decoration-amber-200/30 underline-offset-4 group-hover:decoration-amber-200">
                    {hiddenSecretLabel}
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Signature */}
        <footer className="mt-8 text-xs tracking-wide text-rose-100/58">
          <span className="inline-flex items-center gap-1.5">
            {birthdayContent.sender.signature}
            <Heart className="h-3 w-3 fill-rose-300/80 text-rose-200" />
          </span>
        </footer>
      </div>

      {/* Hidden Secret Message Modal */}
      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSecret(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-amber-200/35 bg-gradient-to-br from-[#3f1830] via-[#2b0f21] to-[#1f0c1d] p-8 text-center text-rose-50 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowSecret(false)}
                aria-label="गुप्त संदेश बंद करो"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-rose-100 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <Star className="mx-auto mb-3 h-8 w-8 fill-amber-200/80 text-amber-100" />
              <h3 className="font-display text-3xl font-semibold text-gradient-rosegold">
                {hiddenSecretTitle}
              </h3>
              <p className="mt-4 font-display text-lg leading-relaxed text-rose-100/90 italic">
                “{hiddenSecretMessage}”
              </p>
              <p className="font-script mt-5 text-2xl text-amber-200/95">
                {hiddenSecretSignoff}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
