import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Camera, Heart, Sparkles, X } from 'lucide-react';
import { birthdayContent } from '../../config/birthdayContent';
import { soundEngine } from '../../utils/soundEngine';

export function LittleThingsScene({ onNext }) {
  const [selectedMoment, setSelectedMoment] = useState(null);
  const { eyebrow, heading, subtitle, moments, ctaText } = birthdayContent.littleThings;

  const openMoment = (moment) => {
    soundEngine.playSoftClick();
    setSelectedMoment(moment);
  };

  return (
    <motion.section
      key="moments-scene"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 pt-20 pb-28 text-rose-50"
      style={{
        background:
          'radial-gradient(circle at 75% 20%, rgba(230,215,252,0.28) 0%, transparent 45%), radial-gradient(circle at 20% 78%, rgba(244,168,192,0.26) 0%, transparent 48%), linear-gradient(155deg, #27122a 0%, #3d1b35 50%, #241022 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/25 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-rose-100 backdrop-blur-md">
          <Camera className="h-3.5 w-3.5 text-amber-200" />
          {eyebrow}
        </span>

        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-gradient-rosegold sm:text-5xl">
          {heading}
        </h2>
        <p className="mx-auto mt-2.5 max-w-lg text-sm text-rose-100/78 sm:text-base">
          {subtitle}
        </p>

        {/* Polaroid / Keepsake Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {moments.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => openMoment(item)}
              initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -3 : 3 }}
              animate={{ opacity: 1, y: 0, rotate: parseFloat(item.rotation) || 0 }}
              whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
              transition={{ delay: 0.1 + idx * 0.08, duration: 0.55 }}
              className="group relative flex flex-col rounded-2xl bg-[#fffaf5] p-3 pb-5 text-left text-[#3c1629] shadow-[0_22px_50px_rgba(8,2,8,0.45)] focus:outline-none"
            >
              {/* Soft rose-gold tape accent */}
              <span
                className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-2 rounded-sm opacity-75 shadow-sm"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(247,183,200,0.65), rgba(232,194,170,0.75))',
                }}
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-rose-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-[#2c1021]/68 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-rose-100 backdrop-blur-md">
                  {item.tag}
                </span>
              </div>

              <div className="mt-3.5 px-1">
                <h3 className="font-display text-xl font-semibold text-[#4b1b32]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6b3a50]/85">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-6 text-xs text-rose-100/55">
          Tap any keepsake frame to peek inside
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={onNext}
            className="btn-magic inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base"
          >
            <span>{ctaText}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Interactive Keepsake Modal */}
      <AnimatePresence>
        {selectedMoment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMoment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#fffaf5] text-[#3c1629] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedMoment(null)}
                aria-label="Close keepsake"
                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition hover:bg-black/65"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={selectedMoment.image}
                  alt={selectedMoment.title}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(45,14,32,0.55) 0%, transparent 50%)',
                  }}
                />
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#6e2a4a]">
                  <Sparkles className="h-3 w-3 text-[#c58f65]" />
                  {selectedMoment.tag}
                </span>
              </div>

              <div className="p-6 text-left">
                <h3 className="font-display text-3xl font-semibold text-[#4b1b32]">
                  {selectedMoment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c2c44]">
                  {selectedMoment.caption}
                </p>
                <div className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-200/70 bg-rose-50/75 p-3.5 text-xs leading-relaxed text-[#723b54]">
                  <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-rose-300 text-rose-400" />
                  <span>{selectedMoment.note}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
