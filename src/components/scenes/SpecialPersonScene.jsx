import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flower2, Heart, RotateCcw, Sparkles, Star, Sun } from 'lucide-react';
import { birthdayContent } from '../../config/birthdayContent';
import { soundEngine } from '../../utils/soundEngine';

const ICONS = [Sun, Heart, Sparkles, Star, Flower2, Sparkles];

const ACCENTS = {
  rose: 'from-[#fde2ea] via-[#fff5f7] to-[#f7d8e4]',
  lavender: 'from-[#eee6ff] via-[#faf7ff] to-[#e4d4fc]',
  gold: 'from-[#faeee1] via-[#fffaf5] to-[#f2dfd0]',
  blush: 'from-[#fde8ef] via-[#fff6f8] to-[#f2e2fc]',
  plum: 'from-[#f4e6f2] via-[#fcf6fb] to-[#ead9ee]',
  champagne: 'from-[#f9efe5] via-[#fffbf7] to-[#f6e3e8]',
};

export function SpecialPersonScene({ onNext }) {
  const [flippedIds, setFlippedIds] = useState([]);

  const toggleCard = (id) => {
    soundEngine.playSoftClick();
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { eyebrow, heading, subtitle, cards, ctaText } = birthdayContent.specialPerson;

  return (
    <motion.section
      key="special-scene"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 pt-20 pb-28 text-[#3c1629]"
      style={{
        background:
          'radial-gradient(circle at 14% 18%, rgba(244,189,206,0.52) 0%, transparent 45%), radial-gradient(circle at 86% 80%, rgba(216,192,250,0.48) 0%, transparent 48%), linear-gradient(160deg, #fff9f5 0%, #fceef3 52%, #f3ecfc 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#be8664]/30 bg-white/70 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#7a3152] shadow-sm backdrop-blur-sm">
          <Heart className="h-3.5 w-3.5 fill-rose-300 text-rose-400" />
          {eyebrow}
        </span>

        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-gradient-burgundy sm:text-5xl">
          {heading}
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm text-[#6d3851]/80 sm:text-base">
          {subtitle}
        </p>

        {/* Opened counter */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/65 px-3.5 py-1 text-xs font-medium text-[#6f3350] border border-[#be8664]/20">
          <Sparkles className="h-3.5 w-3.5 text-[#c58f65]" />
          <span>
            {cards.length} में से {flippedIds.length} नोट्स खोले गए
          </span>
        </div>

        {/* Interactive Flip Cards Grid */}
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {cards.map((card, index) => {
            const isFlipped = flippedIds.includes(card.id);
            const Icon = ICONS[index % ICONS.length];
            const gradient = ACCENTS[card.accent] || ACCENTS.rose;

            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.6 }}
                onClick={() => toggleCard(card.id)}
                className="flip-perspective group h-60 w-full text-left focus:outline-none sm:h-64"
                aria-label={`${card.title}. Tap to ${isFlipped ? 'flip back' : 'read note'}.`}
              >
                <div className={`flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
                  {/* Front */}
                  <div
                    className={`flip-face flex flex-col justify-between rounded-3xl border border-[#be8664]/25 bg-gradient-to-br ${gradient} p-6 shadow-[0_14px_34px_rgba(75,27,50,0.09)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_rgba(75,27,50,0.14)]`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/80 text-[#9c4267] shadow-sm border border-rose-100">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8d5a6d]/75">
                        0{index + 1}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#4b1b32]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5c2c44]/85">
                        {card.short}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-medium text-[#9e6248]">
                      <span>देखने के लिए टैप करो</span>
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flip-face flip-back flex flex-col justify-between rounded-3xl border border-rose-200/35 bg-gradient-to-br from-[#4f1d36] via-[#3c1529] to-[#2e142d] p-6 text-rose-50 shadow-[0_18px_42px_rgba(45,14,32,0.28)]">
                    <div className="flex items-center justify-between">
                      <Heart className="h-4 w-4 fill-rose-300 text-rose-200" />
                      <RotateCcw className="h-3.5 w-3.5 text-rose-200/70" />
                    </div>
                    <p className="font-display text-xl leading-relaxed text-rose-50/95 italic">
                      “{card.back}”
                    </p>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-amber-200/80">
                      {card.title}
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onNext}
            className="btn-magic inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base"
          >
            <span>{ctaText}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
