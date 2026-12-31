import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Flame, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { birthdayContent } from '../../config/birthdayContent';
import { fireGrandCelebration } from '../../utils/confetti';
import { soundEngine } from '../../utils/soundEngine';

const CANDLE_COUNT = 5;

export function CakeWishScene({ onNext }) {
  // true = lit, false = blown out
  const [litCandles, setLitCandles] = useState(Array(CANDLE_COUNT).fill(true));
  const [smokeKeys, setSmokeKeys] = useState(Array(CANDLE_COUNT).fill(0));
  const [isBlowing, setIsBlowing] = useState(false);

  const allOut = litCandles.every((isLit) => !isLit);
  const {
    eyebrow,
    heading,
    subtitle,
    buttonText,
    relightText,
    candlesHint,
    wishedHeading,
    wishedSubtitle,
    ctaText,
  } = birthdayContent.cake;

  const extinguishSingle = (index) => {
    setLitCandles((prev) => {
      if (!prev[index]) return prev;
      const next = [...prev];
      next[index] = false;
      soundEngine.playCandleBlow();
      setSmokeKeys((keys) => {
        const nextKeys = [...keys];
        nextKeys[index] = keys[index] + 1;
        return nextKeys;
      });

      if (next.every((v) => !v)) {
        window.setTimeout(() => {
          soundEngine.playSparkleBurst();
          fireGrandCelebration();
        }, 280);
      }
      return next;
    });
  };

  const handleMakeWish = () => {
    if (allOut || isBlowing) return;
    setIsBlowing(true);
    soundEngine.playCandleBlow();

    litCandles.forEach((isLit, idx) => {
      if (!isLit) return;
      window.setTimeout(() => {
        setLitCandles((prev) => {
          const next = [...prev];
          next[idx] = false;
          return next;
        });
        setSmokeKeys((keys) => {
          const nextKeys = [...keys];
          nextKeys[idx] = keys[idx] + 1;
          return nextKeys;
        });
      }, idx * 140);
    });

    window.setTimeout(() => {
      setIsBlowing(false);
      soundEngine.playSparkleBurst();
      fireGrandCelebration();
    }, CANDLE_COUNT * 140 + 260);
  };

  const handleRelight = () => {
    soundEngine.playChime();
    setLitCandles(Array(CANDLE_COUNT).fill(true));
  };

  return (
    <motion.section
      key="cake-scene"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-28 text-center"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(235,148,176,0.28) 0%, rgba(72,26,52,0.88) 46%, #1b0815 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-amber-100 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          {eyebrow}
        </span>

        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-gradient-rosegold sm:text-5xl">
          {allOut ? wishedHeading : heading}
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm text-rose-100/82 sm:text-base">
          {allOut ? wishedSubtitle : subtitle}
        </p>

        {/* Interactive Layered CSS Birthday Cake */}
        <div className="relative mx-auto mt-10 flex h-80 w-full max-w-sm flex-col items-center justify-end sm:h-88">
          {/* Warm ambient candlelight aura */}
          <motion.div
            animate={{
              opacity: allOut ? 0.16 : [0.55, 0.85, 0.55],
              scale: allOut ? 0.85 : [0.96, 1.08, 0.96],
            }}
            transition={{
              duration: allOut ? 1.2 : 2.8,
              repeat: allOut ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute top-4 h-56 w-56 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,214,140,0.72) 0%, rgba(244,168,192,0.35) 55%, transparent 100%)',
            }}
          />

          {/* Cake Container */}
          <div className="relative flex flex-col items-center">
            {/* Candles Row */}
            <div className="relative z-20 mb-[-6px] flex items-end gap-5 sm:gap-6">
              {litCandles.map((isLit, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => extinguishSingle(idx)}
                  aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                  className="group relative flex flex-col items-center focus:outline-none"
                >
                  {/* Smoke wisps when blown out */}
                  <AnimatePresence>
                    {!isLit && smokeKeys[idx] > 0 && (
                      <span
                        key={smokeKeys[idx]}
                        className="pointer-events-none absolute -top-2 left-1/2"
                      >
                        <span
                          className="smoke-puff"
                          style={{ '--smoke-drift': `${idx % 2 === 0 ? 12 : -12}px`, '--smoke-delay': '0s' }}
                        />
                        <span
                          className="smoke-puff"
                          style={{ '--smoke-drift': `${idx % 2 === 0 ? -8 : 10}px`, '--smoke-delay': '0.18s', '--smoke-dur': '2.1s' }}
                        />
                      </span>
                    )}
                  </AnimatePresence>

                  {/* Animated realistic flame */}
                  <AnimatePresence>
                    {isLit && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.2 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.1, y: -10 }}
                        transition={{ duration: 0.28 }}
                        className="candle-flame"
                        style={{ animationDelay: `${idx * 0.22}s` }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Wick */}
                  <span className="h-2.5 w-0.5 rounded-full bg-[#3a2126]" />

                  {/* Striped candle body */}
                  <span
                    className={`w-3 rounded-t-sm rounded-b-xs border border-white/40 shadow-md transition-transform group-hover:scale-105 ${
                      idx % 2 === 0 ? 'h-14' : 'h-12'
                    }`}
                    style={{
                      background:
                        'repeating-linear-gradient(135deg, #fff5f0 0px, #fff5f0 5px, #f2a7bf 5px, #f2a7bf 10px)',
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Top Cake Tier */}
            <div className="relative z-10 h-20 w-44 rounded-t-2xl border border-white/40 bg-gradient-to-b from-[#f9dce6] via-[#f1c4d7] to-[#dfb5e3] shadow-[inset_0_4px_12px_rgba(255,255,255,0.65),0_10px_22px_rgba(24,6,18,0.3)] sm:h-22 sm:w-52">
              {/* Pastel icing drip scallops */}
              <div className="absolute inset-x-0 top-0 flex justify-around">
                {[18, 28, 16, 30, 20, 26, 15].map((h, i) => (
                  <span
                    key={i}
                    className="w-5 rounded-b-full bg-gradient-to-b from-[#fffaf5] to-[#fde5ee] shadow-sm"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
              {/* Rose-gold pearls */}
              <div className="absolute inset-x-3 bottom-2 flex justify-between">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#fff0e1] via-[#e8c2aa] to-[#b57a5b] shadow-sm"
                  />
                ))}
              </div>
            </div>

            {/* Bottom Cake Tier */}
            <div className="relative -mt-1 h-24 w-64 rounded-t-2xl rounded-b-lg border border-white/35 bg-gradient-to-b from-[#e6d1f7] via-[#f2c4d7] to-[#d99fb8] shadow-[inset_0_4px_14px_rgba(255,255,255,0.5),0_18px_36px_rgba(16,4,12,0.45)] sm:h-28 sm:w-76">
              {/* Icing drips */}
              <div className="absolute inset-x-0 top-0 flex justify-around">
                {[22, 34, 18, 36, 26, 32, 20, 30, 18].map((h, i) => (
                  <span
                    key={i}
                    className="w-5.5 rounded-b-full bg-gradient-to-b from-[#fffaf5] to-[#fbe4ee] shadow-sm"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>

              {/* Center floral rosette accent */}
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 pt-2">
                <span className="h-4 w-4 rounded-full bg-[#f9cbd9] shadow-inner border border-white/60" />
                <span className="h-6 w-6 rounded-full bg-[#fff3ec] shadow-md border border-rose-200/80" />
                <span className="h-4 w-4 rounded-full bg-[#e6d7fc] shadow-inner border border-white/60" />
              </div>

              {/* Bottom rose-gold bead trim */}
              <div className="absolute inset-x-2 -bottom-1.5 flex justify-between">
                {Array.from({ length: 11 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-3 w-3 rounded-full bg-gradient-to-br from-[#fff2e6] via-[#e8c2aa] to-[#b27456] shadow"
                  />
                ))}
              </div>
            </div>

            {/* Ceramic Cake Pedestal */}
            <div className="relative z-0 -mt-1 flex flex-col items-center">
              <div className="h-4 w-72 rounded-full bg-gradient-to-b from-[#fff8f4] via-[#eedad4] to-[#c9a6a0] shadow-[0_12px_25px_rgba(0,0,0,0.45)] sm:w-84" />
              <div className="h-7 w-16 bg-gradient-to-r from-[#cbb0ab] via-[#fff5f0] to-[#bfa09b] shadow-inner" />
              <div className="h-3 w-32 rounded-full bg-gradient-to-b from-[#eedad4] to-[#b6928d] shadow-[0_12px_28px_rgba(0,0,0,0.6)]" />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-9 flex flex-col items-center gap-3.5">
          {!allOut ? (
            <>
              <button
                type="button"
                onClick={handleMakeWish}
                disabled={isBlowing}
                className="btn-magic inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base"
              >
                <Wind className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>{isBlowing ? 'दुआ माँग रहे हैं...' : buttonText}</span>
              </button>
              <span className="inline-flex items-center gap-1.5 text-xs text-rose-100/58">
                <Flame className="h-3.5 w-3.5 text-amber-200/80" />
                {candlesHint}
              </span>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRelight}
                className="inline-flex items-center gap-2 rounded-full border border-rose-200/30 bg-white/10 px-5 py-3 text-sm text-rose-100 backdrop-blur-md transition hover:bg-white/20"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{relightText}</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="btn-magic inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
