import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import { birthdayContent } from '../../config/birthdayContent';
import { soundEngine } from '../../utils/soundEngine';

export function LetterScene({ onNext }) {
  const [isOpen, setIsOpen] = useState(false);
  const {
    eyebrow,
    heading,
    prompt,
    openButton,
    closeButton,
    salutation,
    paragraphs,
    closing,
    signoff,
    ctaText,
  } = birthdayContent.letter;

  const toggleEnvelope = () => {
    if (!isOpen) {
      soundEngine.playChime();
    } else {
      soundEngine.playSoftClick();
    }
    setIsOpen((prev) => !prev);
  };

  return (
    <motion.section
      key="letter-scene"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-28 text-[#3c1629]"
      style={{
        background:
          'linear-gradient(155deg, #fdf3f6 0%, #f7e6f4 52%, #f4ebf9 100%)',
      }}
    >
      {/* Soft blended uploaded envelope artwork backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-22"
        style={{ backgroundImage: `url(${birthdayContent.assets.envelopeArt})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,250,245,0.72) 0%, rgba(250,235,244,0.88) 78%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#be8664]/30 bg-white/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#7a3152] shadow-sm backdrop-blur-sm">
          <Mail className="h-3.5 w-3.5 text-rose-400" />
          {eyebrow}
        </span>

        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-gradient-burgundy sm:text-5xl">
          {heading}
        </h2>
        <p className="mt-2 text-sm text-[#6d3851]/80 sm:text-base">
          {isOpen ? 'तुम्हारे खास दिन के लिए लिखा एक प्यारा संदेश' : prompt}
        </p>

        {/* Interactive Envelope + Letter Reveal */}
        <div className="relative mx-auto mt-10 flex min-h-[340px] w-full max-w-xl flex-col items-center justify-center sm:min-h-[380px]">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -14 }}
                transition={{ duration: 0.5 }}
                className="envelope-perspective flex w-full flex-col items-center"
              >
                <button
                  type="button"
                  onClick={toggleEnvelope}
                  aria-label="Open Pranav's birthday letter"
                  className="group relative h-56 w-full max-w-[340px] sm:h-64 sm:max-w-[390px] rounded-2xl focus:outline-none transition-transform duration-500 hover:-translate-y-2"
                >
                  {/* Ambient shadow glow */}
                  <div className="absolute -inset-3 rounded-3xl bg-rose-300/35 blur-2xl opacity-70 transition-opacity group-hover:opacity-100" />

                  {/* Envelope body */}
                  <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#d6b29a]/55 bg-gradient-to-br from-[#fffaf5] via-[#faeef2] to-[#f4e4f2] shadow-[0_24px_55px_rgba(75,27,50,0.18)]">
                    {/* Inner pink liner hint */}
                    <div
                      className="absolute inset-x-0 top-0 h-1/2 opacity-80"
                      style={{
                        clipPath: 'polygon(0 0, 100% 0, 50% 92%)',
                        background:
                          'linear-gradient(180deg, #f3a6bf 0%, #e484a7 100%)',
                      }}
                    />

                    {/* Bottom flap fold lines */}
                    <div
                      className="absolute inset-0"
                      style={{
                        clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                        background:
                          'linear-gradient(180deg, #f8e9ef 0%, #fffaf5 100%)',
                        borderTop: '1px solid rgba(190,134,100,0.2)',
                      }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        clipPath: 'polygon(0 0, 50% 52%, 0 100%)',
                        background:
                          'linear-gradient(120deg, #fdf3f6 0%, #f5e2ec 100%)',
                      }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)',
                        background:
                          'linear-gradient(240deg, #fdf3f6 0%, #f3dfeb 100%)',
                      }}
                    />

                    {/* Top flap */}
                    <motion.div
                      className="envelope-flap absolute inset-x-0 top-0 h-[56%] shadow-md"
                      style={{
                        clipPath: 'polygon(0 0, 100% 0, 50% 96%)',
                        background:
                          'linear-gradient(180deg, #fff6f2 0%, #f6dce6 100%)',
                      }}
                      whileHover={{ rotateX: 16 }}
                      transition={{ duration: 0.4 }}
                    />

                    {/* Rose-gold wax seal */}
                    <motion.div
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute left-1/2 top-[48%] z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#f7dcc7] shadow-[0_8px_22px_rgba(122,40,70,0.38)]"
                      style={{
                        background:
                          'radial-gradient(circle at 35% 30%, #f3b5c4 0%, #b54d74 58%, #7b2748 100%)',
                      }}
                    >
                      <Heart className="h-5 w-5 fill-[#fff3eb] text-[#fff3eb]" />
                      <span className="font-script -mt-0.5 text-[11px] text-[#fff3eb]">
                        {birthdayContent.recipient.initial}
                      </span>
                    </motion.div>

                    {/* To label */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
                      <span className="font-script text-xl text-[#7a3152]">
                        {birthdayContent.recipient.name} के लिए
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={toggleEnvelope}
                  className="btn-magic mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm"
                >
                  <MailOpen className="h-4 w-4" />
                  <span>{openButton}</span>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 40, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full overflow-hidden rounded-3xl border border-[#d6b29a]/55 bg-[#fffcf8] p-7 text-left shadow-[0_28px_70px_rgba(75,27,50,0.18)] sm:p-10"
              >
                {/* Delicate top gold accent rule */}
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{
                    background:
                      'linear-gradient(90deg, #f4a8c0 0%, #d4a183 50%, #cfb3f7 100%)',
                  }}
                />
                <Sparkles className="pointer-events-none absolute top-5 right-5 h-5 w-5 text-[#c58f65]/55" />

                <p className="font-display text-2xl font-semibold text-[#5a1f3a] sm:text-3xl">
                  {salutation}
                </p>

                <div className="mt-5 space-y-4 font-display text-lg leading-relaxed text-[#4f263a] sm:text-xl">
                  {paragraphs.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.16, duration: 0.6 }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.72 }}
                  className="mt-7 flex flex-col items-end border-t border-rose-100 pt-5 text-right"
                >
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9b6c7f]">
                    {closing}
                  </span>
                  <span className="font-script mt-1 text-3xl text-[#6e2445] sm:text-4xl">
                    {signoff}
                  </span>
                </motion.div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={toggleEnvelope}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#be8664]/35 bg-rose-50/70 px-4 py-2 text-xs font-medium text-[#6e2a4a] transition hover:bg-rose-100/80"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{closeButton}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onNext}
                    className="btn-magic inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm"
                  >
                    <span>{ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
