import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BookOpen,
  FastForward,
  Check,
  Compass,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  ChapterWoodcut,
  CornerFiligree,
  ManuscriptDivider,
  WaxSeal,
} from './OrnamentalSVGs';
import { CodexAudioBar } from './CodexAudioBar';

interface OpeningCoverProps {
  onOpenComplete: () => void;
  onSkipAll?: () => void;
  skipIntroSaved: boolean;
  onToggleSkipPreference: (skip: boolean) => void;
}

const DUST_PARTICLES = [
  { id: 1, left: '14%', top: '22%', size: 2.5, duration: 9, delay: 0 },
  { id: 2, left: '28%', top: '68%', size: 2, duration: 11, delay: 1.5 },
  { id: 3, left: '46%', top: '18%', size: 3, duration: 10, delay: 0.8 },
  { id: 4, left: '64%', top: '76%', size: 2, duration: 12, delay: 2.1 },
  { id: 5, left: '78%', top: '30%', size: 2.5, duration: 8.5, delay: 1.1 },
  { id: 6, left: '84%', top: '62%', size: 2, duration: 10.5, delay: 0.4 },
  { id: 7, left: '22%', top: '44%', size: 1.8, duration: 9.5, delay: 2.7 },
  { id: 8, left: '71%', top: '48%', size: 2.2, duration: 11.2, delay: 1.9 },
];

export const OpeningCover: React.FC<OpeningCoverProps> = ({
  onOpenComplete,
  onSkipAll,
  skipIntroSaved,
  onToggleSkipPreference,
}) => {
  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [isTravelling, setIsTravelling] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleOpenBook = () => {
    if (isTravelling) return;
    if (prefersReducedMotion) {
      onOpenComplete();
      return;
    }
    setIsTravelling(true);
    window.setTimeout(() => {
      onOpenComplete();
    }, 450);
  };

  const handleCloseBook = () => {
    if (!isCoverOpen || isTravelling) return;
    setIsCoverOpen(false);
  };

  const handleTravelTo1575 = () => {
    if (isTravelling) return;
    if (prefersReducedMotion) {
      onOpenComplete();
      return;
    }
    // Turn the prologue page across the spine into the character intros
    setIsTravelling(true);
    window.setTimeout(() => {
      onOpenComplete();
    }, 650);
  };

  const flipDuration = prefersReducedMotion ? 0.01 : 0.8;

  return (
    <div className="relative min-h-screen w-full wooden-desk-surface flex flex-col items-center justify-between px-3 sm:px-6 py-6 sm:py-8 overflow-x-hidden select-none">
      {/* Medieval Library Candlelight Vignette */}
      <div
        className="pointer-events-none fixed inset-0 animate-candle z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(212, 152, 72, 0.16) 0%, rgba(120, 62, 24, 0.08) 38%, rgba(6, 4, 3, 0.94) 82%)',
        }}
        aria-hidden="true"
      />

      {/* Ambient Candle Glow */}
      <div
        className="pointer-events-none fixed -top-24 -left-24 w-96 h-96 rounded-full opacity-35 blur-3xl animate-candle z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(235, 168, 75, 0.45), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Floating Dust Particles */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
          aria-hidden="true"
        >
          {DUST_PARTICLES.map((mote) => (
            <motion.span
              key={mote.id}
              className="absolute rounded-full bg-[#E5C287]/40"
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
              }}
              animate={{
                y: [0, -24, 0],
                x: [0, 8, -4, 0],
                opacity: [0.15, 0.55, 0.15],
              }}
              transition={{
                duration: mote.duration,
                repeat: Infinity,
                delay: mote.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Top Desk Utility Bar */}
      <header className="relative z-20 w-full max-w-5xl flex flex-wrap items-center justify-between gap-3 text-xs tracking-widest uppercase text-[#B89F7D]/85 pb-2">
        <span className="font-display whitespace-nowrap shrink-0 text-[11px] sm:text-xs">
          ARCHIVAL CODEX · ANNO DOMINI 1575
        </span>
        <div className="flex items-center gap-3">
          <CodexAudioBar />
          <button
            type="button"
            onClick={onSkipAll || onOpenComplete}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#D6C19E] hover:text-[#F4E6CC] border border-[#C5A059]/30 hover:border-[#C5A059]/70 bg-[#140D0A]/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059] whitespace-nowrap shrink-0"
          >
            <span>Skip Intro</span>
            <FastForward className="w-3.5 h-3.5 text-[#C5A059]" />
          </button>
        </div>
      </header>

      {/* ====================================================================
          MANUSCRIPT STAGE
          - When closed: Centered single-volume leather-bound codex.
          - When open: Opened two-page book spread with:
            Left Page = Inside cover / Ex-Libris pastedown with "Close Cover"
            Right Page = Folio I parchment with "Travel to 1575"
         ==================================================================== */}
      <main className="relative z-10 my-auto py-4 flex items-center justify-center w-full max-w-5xl perspective-2000">
        {!isCoverOpen ? (
          /* ================================================================
              STAGE 1: CLOSED LEATHER TOME (CENTERED)
             ================================================================ */
          <motion.div
            key="closed-cover"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: flipDuration, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[420px] min-h-[540px] sm:min-h-[600px] leather-binding rounded-r-md rounded-l-sm border-2 border-[#6B4E2E]/85 p-5 sm:p-8 flex flex-col justify-between shadow-2xl"
          >
            {/* Stacked Parchment Fore-Edge on Right */}
            <div
              className="pointer-events-none absolute top-3 bottom-3 -right-3 w-3 rounded-r-sm"
              style={{
                background:
                  'repeating-linear-gradient(90deg, #D8C7A8 0px, #B89F78 1px, #E5D6BC 2px, #9E825C 3px)',
                boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)',
              }}
              aria-hidden="true"
            />

            {/* Raised Spine Ribs on Left Edge */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-6 sm:w-7 bg-gradient-to-r from-[#090403] via-[#261310] to-transparent border-r border-[#5E4124]/40 flex flex-col justify-evenly py-10"
              aria-hidden="true"
            >
              {[1, 2, 3, 4, 5].map((rib) => (
                <div
                  key={rib}
                  className="w-full h-2 bg-gradient-to-b from-[#6B4E2E]/50 via-[#120807] to-[#080303] shadow-sm"
                />
              ))}
            </div>

            {/* Corner Filigrees */}
            <CornerFiligree className="pointer-events-none absolute top-3 left-7 sm:left-8 w-10 h-10 text-[#C5A059]" />
            <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-10 h-10 text-[#C5A059] rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 left-7 sm:left-8 w-10 h-10 text-[#C5A059] -rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-10 h-10 text-[#C5A059] rotate-180" />

            {/* Inner Gold-Tooled Double Border Frame */}
            <div className="ml-3 sm:ml-4 flex-1 border border-[#C5A059]/45 p-4 sm:p-6 flex flex-col items-center justify-between text-center relative">
              <div className="pointer-events-none absolute inset-1.5 border border-[#C5A059]/20" />

              {/* Top Codex Inscription */}
              <div className="relative z-10 space-y-1.5 pt-1">
                <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#C5A059]/85 font-display">
                  DIWAN BY DAANISH
                </p>
                <div className="w-24 h-px bg-[#C5A059]/40 mx-auto" />
              </div>

              {/* Main Embossed Title */}
              <div className="relative z-10 my-auto py-2 space-y-4">
                <WaxSeal initials="1575" variant="crimson" size="md" />

                <h1
                  className="font-display text-lg sm:text-2xl font-semibold tracking-[0.12em] text-[#EAD4A6] leading-snug"
                  style={{
                    textWrap: 'balance',
                    textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)',
                  }}
                >
                  A CURSE IN 1575 - THE LEAL EFFECT
                </h1>

                <ManuscriptDivider className="w-36 sm:w-44 h-5 mx-auto text-[#C5A059]" />

                <p
                  className="font-serif italic text-sm sm:text-base text-[#D8C3A5] leading-relaxed max-w-xs sm:max-w-sm mx-auto px-1"
                  style={{ textWrap: 'balance' }}
                >
                  “Thus began the Confessions of Sir D. Everhart and the Tale of Princess Celestine Thornrose.”
                </p>

                <p className="font-display text-xs sm:text-sm tracking-[0.22em] uppercase text-[#C5A059]">
                  Written by Daanish
                </p>
              </div>

              {/* Action Button: OPEN THE MANUSCRIPT */}
              <div className="relative z-10 w-full pt-2 flex flex-col items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleOpenBook}
                  disabled={isTravelling}
                  className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059] whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4 text-[#D9B671] transition-transform duration-200 group-hover:scale-110" />
                  <span className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold">
                    {isTravelling ? 'OPENING THE ARCHIVE…' : 'OPEN THE ARCHIVE'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================================================================
              STAGE 2: OPEN TWO-PAGE SPREAD
              Left Page = Inside cover / Ex-Libris pastedown (with Close option)
              Right Page = First parchment flyleaf with "Travel to 1575"
             ================================================================ */
          <motion.div
            key="opened-spread"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: flipDuration, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl rounded-md p-2 sm:p-4 md:p-5 leather-binding border-2 border-[#6B4E2E]/85 shadow-2xl"
          >
            {/* Stacked Parchment Fore-Edge on Right */}
            <div
              className="hidden md:block pointer-events-none absolute top-3 bottom-3 -right-3 w-3 rounded-r-sm"
              style={{
                background:
                  'repeating-linear-gradient(90deg, #D8C7A8 0px, #B89F78 1px, #E5D6BC 2px, #9E825C 3px)',
                boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)',
              }}
              aria-hidden="true"
            />

            {/* Two-Column Open Volume Grid with Center Spine Gutter */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
              {/* Center Spine Crease / Binding Shadow on Desktop */}
              <div
                className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-12 z-20 spine-gutter-light"
                aria-hidden="true"
              />

              {/* ------------------------------------------------------------
                  LEFT PAGE: INSIDE COVER / EX-LIBRIS PASTEDOWN
                 ------------------------------------------------------------ */}
              <div className="relative w-full min-h-[500px] sm:min-h-[560px] parchment-light rounded-l-sm md:rounded-r-none rounded-r-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center border border-[#7A5B37] shadow-inner">
                {/* Right Edge Gutter Shadow on Left Page */}
                <div
                  className="hidden md:block pointer-events-none absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[#22140B]/35 via-[#3A2314]/12 to-transparent"
                  aria-hidden="true"
                />

                {/* Four Corner Filigree Accents */}
                <CornerFiligree className="pointer-events-none absolute top-2.5 left-2.5 w-8 h-8 text-[#6E5233]/60" />
                <CornerFiligree className="pointer-events-none absolute top-2.5 right-2.5 w-8 h-8 text-[#6E5233]/60 rotate-90" />
                <CornerFiligree className="pointer-events-none absolute bottom-2.5 left-2.5 w-8 h-8 text-[#6E5233]/60 -rotate-90" />
                <CornerFiligree className="pointer-events-none absolute bottom-2.5 right-2.5 w-8 h-8 text-[#6E5233]/60 rotate-180" />

                <div className="pt-1 space-y-1">
                  <p className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.26em] text-[#5C4328]">
                    Ex Libris · Ravenshollow Keep
                  </p>
                  <div className="w-20 h-px bg-[#755433]/40 mx-auto" />
                </div>

                {/* Archival Bookplate Emblem & Inscription */}
                <div className="my-auto py-3 px-4 border border-[#7A5B37]/40 bg-[#E6D8C0]/50 space-y-3 max-w-xs">
                  <ChapterWoodcut
                    type="rose"
                    className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-[#5C1D24]"
                  />
                  <p className="font-display text-xs tracking-[0.22em] uppercase text-[#1F150E] font-semibold">
                    A CURSE IN 1575
                  </p>
                  <p className="font-display text-[11px] tracking-[0.18em] uppercase text-[#5C1D24]">
                    THE LEAL EFFECT
                  </p>
                  <div className="w-16 h-px bg-[#755433]/40 mx-auto" />
                  <p className="font-serif italic text-xs sm:text-sm text-[#3D2B1C] leading-relaxed">
                    “Thus began the Confessions of Sir D. Everhart and the Tale of Princess Celestine Thornrose.”
                  </p>
                  <p className="font-display text-[10px] tracking-[0.2em] uppercase text-[#523A24] pt-1">
                    Written by Daanish
                  </p>
                </div>

                {/* Option to Close Cover Again */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleCloseBook}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-display tracking-widest uppercase text-[#523A24] hover:text-[#1F150E] border border-[#7A5B37]/40 hover:border-[#523A24] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Close Cover</span>
                  </button>
                </div>
              </div>

              {/* ------------------------------------------------------------
                  RIGHT PAGE: FIRST PARCHMENT FLYLEAF (With "Travel to 1575")
                  Animates a 3D leaf turn when "Travel to 1575" is clicked!
                 ------------------------------------------------------------ */}
              <motion.div
                animate={
                  isTravelling
                    ? {
                        rotateY: -110,
                        opacity: 0,
                        scale: 0.96,
                      }
                    : {
                        rotateY: 0,
                        opacity: 1,
                        scale: 1,
                      }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                }}
                className="relative w-full min-h-[500px] sm:min-h-[560px] parchment-light rounded-r-sm md:rounded-l-none rounded-l-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center border border-[#7A5B37] shadow-inner z-10"
              >
                {/* Center Spine Gutter Shadow Along Left Edge of Right Page */}
                <div
                  className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[#22140B]/35 via-[#3A2314]/12 to-transparent"
                  aria-hidden="true"
                />

                {/* Four Corner Filigree Accents */}
                <CornerFiligree className="pointer-events-none absolute top-2.5 left-2.5 w-8 h-8 text-[#6E5233]/60" />
                <CornerFiligree className="pointer-events-none absolute top-2.5 right-2.5 w-8 h-8 text-[#6E5233]/60 rotate-90" />
                <CornerFiligree className="pointer-events-none absolute bottom-2.5 left-2.5 w-8 h-8 text-[#6E5233]/60 -rotate-90" />
                <CornerFiligree className="pointer-events-none absolute bottom-2.5 right-2.5 w-8 h-8 text-[#6E5233]/60 rotate-180" />

                <div className="pt-1 space-y-1">
                  <p className="text-[10px] sm:text-[11px] font-display uppercase tracking-[0.26em] text-[#5C4328]">
                    Folio I · Prologue
                  </p>
                  <div className="w-20 h-px bg-[#755433]/40 mx-auto" />
                </div>

                <div className="my-auto py-2 space-y-4 max-w-xs sm:max-w-sm">
                  <WaxSeal initials="D · E" variant="crimson" size="sm" />

                  <div className="space-y-1">
                    <p className="font-display text-xs tracking-[0.24em] text-[#5C1D24] uppercase font-semibold">
                      Diwan by Daanish
                    </p>
                    <h2
                      className="font-display text-lg sm:text-2xl font-semibold tracking-wider text-[#1F150E]"
                      style={{ textWrap: 'balance' }}
                    >
                      THE THRESHOLD OF 1575
                    </h2>
                  </div>

                  <ManuscriptDivider className="w-36 sm:w-40 h-5 mx-auto text-[#755433]" />

                  <p className="font-serif italic text-sm sm:text-base text-[#2C1E14] leading-relaxed">
                    “Whoever finds this book in after-years—turn gently every dry and brittle leaf; for what appears to you as faded smears was once a living testament of grief.”
                  </p>

                  <p className="font-serif text-xs sm:text-sm text-[#523A24] leading-relaxed">
                    The clasps are unsealed. Step across the centuries into the confessions of Sir D. Everhart and Princess Celestine Thornrose.
                  </p>
                </div>

                {/* Primary Action Button: Travel to 1575 */}
                <div className="w-full pt-2 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTravelTo1575}
                    disabled={isTravelling}
                    className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4A151B] whitespace-nowrap shrink-0"
                  >
                    <Compass className="w-4 h-4 text-[#D9B671] transition-transform duration-300 group-hover:rotate-45" />
                    <span className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold">
                      {isTravelling ? 'TURNING FOLIO…' : 'Travel to 1575'}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#D9B671]" />
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Bottom Preference Control */}
      <footer className="relative z-20 w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 text-xs text-[#A89070]">
        <button
          type="button"
          onClick={() => onToggleSkipPreference(!skipIntroSaved)}
          className="inline-flex items-center gap-2 text-xs text-[#B89F7D] hover:text-[#EAD4A6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059]"
          role="checkbox"
          aria-checked={skipIntroSaved}
        >
          <span
            className={`w-4 h-4 flex items-center justify-center border ${
              skipIntroSaved
                ? 'bg-[#5C1D24] border-[#C5A059] text-[#F5E6CC]'
                : 'border-[#755838] bg-[#140D0A]'
            }`}
          >
            {skipIntroSaved && <Check className="w-3 h-3" />}
          </span>
          <span>Open directly to the archive on future visits</span>
        </button>

        <span className="italic font-serif text-[#8F775A]">
          Every verse leaves a trace of the soul.
        </span>
      </footer>
    </div>
  );
};
