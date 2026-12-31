import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Heart, Sparkles } from 'lucide-react';
import { birthdayContent } from '../../config/birthdayContent';
import { fireGentleCelebration } from '../../utils/confetti';

export function HeroScene({ onNext }) {
  useEffect(() => {
    const t = window.setTimeout(() => {
      fireGentleCelebration();
    }, 350);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <motion.section
      key="hero-scene"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 pt-16 pb-24"
      style={{
        background:
          'radial-gradient(circle at 22% 18%, rgba(244,168,192,0.34) 0%, transparent 45%), radial-gradient(circle at 82% 24%, rgba(207,179,247,0.34) 0%, transparent 48%), linear-gradient(165deg, #2b0f22 0%, #4b1d36 48%, #281024 100%)',
      }}
    >
      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Elegant Typography */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-200/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-rose-100 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-200" />
            <span>{birthdayContent.hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-semibold leading-[1.06] tracking-tight text-gradient-rosegold sm:text-6xl md:text-7xl"
          >
            {birthdayContent.hero.heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-rose-100/85 sm:text-lg lg:mx-0"
          >
            {birthdayContent.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.65 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <button
              type="button"
              onClick={onNext}
              className="btn-magic inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base"
            >
              <span>{birthdayContent.hero.ctaText}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Subtle scroll / next indicator */}
          <motion.button
            type="button"
            onClick={onNext}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-8 hidden items-center gap-2 text-xs tracking-widest uppercase text-rose-100/65 hover:text-rose-100 lg:inline-flex"
          >
            <span>{birthdayContent.hero.scrollHint}</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </motion.button>
        </div>

        {/* Right: Arched Centerpiece featuring the Floral Cake Art */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5"
        >
          {/* Halo Glow */}
          <div
            className="pointer-events-none absolute -inset-5 rounded-[46%_46%_28%_28%] opacity-55 blur-2xl animate-pulse-glow"
            style={{
              background:
                'radial-gradient(circle, rgba(247,183,200,0.6) 0%, rgba(207,179,247,0.35) 55%, transparent 100%)',
            }}
          />

          <div className="relative overflow-hidden rounded-t-[999px] rounded-b-3xl border border-rose-200/35 bg-[#280e1f]/60 p-2.5 shadow-[0_30px_70px_rgba(8,2,8,0.55)] backdrop-blur-md">
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl aspect-[4/5]">
              <img
                src={birthdayContent.assets.cakeArt}
                alt="Dreamy pastel floral birthday cake with glowing candles"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(35,10,24,0.58) 0%, transparent 40%)',
                }}
              />
            </div>

            {/* Subtle floating caption badge */}
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/25 bg-[#2c1021]/72 px-4 py-1.5 text-xs text-rose-100 backdrop-blur-md whitespace-nowrap">
              <Heart className="h-3 w-3 fill-rose-300 text-rose-200" />
              <span className="font-script text-sm text-rose-100">
                Celebrating {birthdayContent.recipient.name}
              </span>
            </div>
          </div>

          {/* Orbiting accent sparkles */}
          <Sparkles className="pointer-events-none absolute -top-3 -right-2 h-6 w-6 text-amber-200/90 animate-twinkle" />
          <Heart className="pointer-events-none absolute -left-3 top-1/3 h-5 w-5 fill-rose-300/80 text-rose-200 animate-float-slow" />
        </motion.div>
      </div>
    </motion.section>
  );
}
