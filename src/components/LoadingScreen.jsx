import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayContent } from '../config/birthdayContent';

export function LoadingScreen({ progress = 0 }) {
  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #4a1e37 0%, #2b0e20 48%, #160610 100%)',
      }}
    >
      {/* Ambient soft aura */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full opacity-40 blur-3xl animate-pulse-glow"
        style={{
          background:
            'radial-gradient(circle, rgba(244,168,192,0.55) 0%, rgba(207,179,247,0.28) 55%, transparent 100%)',
        }}
      />

      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative mb-8 flex h-20 w-20 items-center justify-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-rose-200/30 border-t-amber-200/80"
        />
        <motion.div
          animate={{ scale: [1, 1.14, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-200/25 via-purple-200/20 to-amber-200/20 backdrop-blur-md border border-white/20 shadow-[0_0_32px_rgba(244,168,192,0.35)]"
        >
          <Heart className="h-6 w-6 fill-rose-200/90 text-rose-100" />
        </motion.div>
        <Sparkles className="absolute -top-2 -right-1 h-4 w-4 text-amber-200 animate-twinkle" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.65 }}
        className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-gradient-rosegold"
      >
        {birthdayContent.meta.loadingText}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.78 }}
        transition={{ delay: 0.45, duration: 0.65 }}
        className="mt-3 max-w-sm text-sm sm:text-base text-rose-100/75"
      >
        {birthdayContent.meta.loadingSubtext}
      </motion.p>

      {/* Progress shimmer bar */}
      <div className="mt-8 h-1.5 w-56 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              'linear-gradient(90deg, #f4a8c0 0%, #e6d7fc 50%, #e8c2aa 100%)',
          }}
          initial={{ width: '6%' }}
          animate={{ width: `${Math.min(100, Math.max(8, progress))}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}
