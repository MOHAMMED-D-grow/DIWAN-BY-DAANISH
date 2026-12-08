import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ChevronRight,
  ChevronLeft,
  BookOpen,
  FastForward,
} from 'lucide-react';
import { CHARACTERS, CharacterProfile } from '../data/characters';
import {
  ChapterWoodcut,
  CornerFiligree,
  ManuscriptDivider,
  WaxSeal,
} from './OrnamentalSVGs';
import { PageTurnWrapper, TurnDirection } from './PageTurnWrapper';
import { CodexAudioBar } from './CodexAudioBar';

interface CharacterIntroSequenceProps {
  onComplete: () => void;
  onSkip: () => void;
}

const PORTRAIT_STORAGE_PREFIX = 'diwan_custom_portrait_v2_';

const DUST_MOTES = [
  { id: 1, left: '12%', top: '20%', size: 2.5, duration: 9.5, delay: 0 },
  { id: 2, left: '26%', top: '72%', size: 2, duration: 11, delay: 1.2 },
  { id: 3, left: '48%', top: '15%', size: 2.8, duration: 10.2, delay: 0.6 },
  { id: 4, left: '68%', top: '78%', size: 2, duration: 11.8, delay: 1.8 },
  { id: 5, left: '82%', top: '28%', size: 2.4, duration: 8.8, delay: 0.9 },
  { id: 6, left: '88%', top: '64%', size: 2, duration: 10.5, delay: 0.3 },
];

/**
 * Fallback 1575 Etched Engraving if a custom portrait URL fails to load
 */
const PortraitFallbackSVG: React.FC<{ character: CharacterProfile }> = ({
  character,
}) => (
  <div className="w-full h-full bg-[#150E0B] flex flex-col items-center justify-center p-6 text-center border border-[#C5A059]/30">
    <ChapterWoodcut
      type={character.ornamentType}
      className="w-24 h-24 text-[#C5A059] mb-4"
    />
    <p className="font-display text-sm tracking-[0.2em] uppercase text-[#EAD4A6]">
      {character.name}
    </p>
    <p className="font-serif italic text-xs text-[#B89F7D] mt-1">
      {character.role}
    </p>
  </div>
);

export const CharacterIntroSequence: React.FC<CharacterIntroSequenceProps> = ({
  onComplete,
  onSkip,
}) => {
  // 0 = Sir D. Everhart (The Knight), 1 = Princess Celestine Thornrose (The Princess)
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<TurnDirection>('next');
  const [isTurningToArchive, setIsTurningToArchive] = useState<boolean>(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [customPortraits] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const ch of CHARACTERS) {
      try {
        const saved = window.localStorage.getItem(
          `${PORTRAIT_STORAGE_PREFIX}${ch.id}`
        );
        if (saved && !saved.startsWith('/src/assets/')) map[ch.id] = saved;
      } catch {
        // ignore storage errors
      }
    }
    return map;
  });

  const prefersReducedMotion = useReducedMotion();

  const currentCharacter = CHARACTERS[activeIndex] || CHARACTERS[0];
  const isFirstCharacter = activeIndex === 0;
  const isSecondCharacter = activeIndex === CHARACTERS.length - 1;

  const activePortraitSrc =
    customPortraits[currentCharacter.id] || currentCharacter.portraitUrl;

  const handleNextCharacter = () => {
    if (activeIndex < CHARACTERS.length - 1) {
      setDirection('next');
      setActiveIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevCharacter = () => {
    if (activeIndex > 0) {
      setDirection('prev');
      setActiveIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContinueToArchive = () => {
    if (isTurningToArchive) return;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }
    setDirection('next');
    setIsTurningToArchive(true);
    window.setTimeout(() => {
      onComplete();
    }, 560);
  };

  // Keyboard navigation support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && activeIndex < CHARACTERS.length - 1) {
        setDirection('next');
        setActiveIndex((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        setDirection('prev');
        setActiveIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  return (
    <div
      className="relative min-h-screen w-full wooden-desk-surface flex flex-col items-center justify-between px-3 sm:px-6 py-6 sm:py-10 overflow-x-hidden"
      aria-label="1575 Manuscript Character Introductions"
    >
      {/* Candlelight Atmospheric Radial Vignette */}
      <div
        className="pointer-events-none fixed inset-0 animate-candle z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(212, 152, 72, 0.15) 0%, rgba(120, 62, 24, 0.07) 42%, rgba(7, 5, 4, 0.94) 85%)',
        }}
        aria-hidden="true"
      />

      {/* Floating Dust Motes in Candlelight */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
          aria-hidden="true"
        >
          {DUST_MOTES.map((mote) => (
            <motion.span
              key={mote.id}
              className="absolute rounded-full bg-[#E5C287]/35"
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
              }}
              animate={{
                y: [0, -22, 0],
                x: [0, 7, -4, 0],
                opacity: [0.15, 0.5, 0.15],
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

      {/* ====================================================================
          TOP BAR: DRAMATIS PERSONAE STEPPER & SKIP INTRODUCTIONS BUTTON
         ==================================================================== */}
      <header className="relative z-20 w-full max-w-6xl flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#C5A059]/20">
        <div className="flex items-center gap-3 text-xs font-display tracking-[0.22em] uppercase text-[#C8B294]">
          <span>DRAMATIS PERSONAE · ANNO 1575</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#EAD4A6] tabular-nums">
            FOLIO {activeIndex + 1} OF {CHARACTERS.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <CodexAudioBar />
          <button
            type="button"
            onClick={onSkip}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-display tracking-[0.18em] uppercase text-[#D6C19E] hover:text-[#F4E6CC] border border-[#C5A059]/30 hover:border-[#C5A059]/70 bg-[#140D0A]/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059] whitespace-nowrap shrink-0"
          >
            <span>SKIP INTRODUCTIONS</span>
            <FastForward className="w-3.5 h-3.5 text-[#C5A059]" />
          </button>
        </div>
      </header>

      {/* ====================================================================
          MAIN PARCHMENT FOLIO STAGE (Character Portrait + Introduction)
         ==================================================================== */}
      <main className="relative z-10 my-auto py-6 w-full max-w-6xl perspective-2000">
        {/* Character Progress Switcher with Subtle Ornamental Divider */}
        <nav
          aria-label="Character Introduction Steps"
          className="flex items-center justify-center gap-3 sm:gap-5 mb-6 text-xs font-display tracking-[0.18em] uppercase"
        >
          <button
            type="button"
            onClick={() => {
              if (activeIndex !== 0) {
                setDirection('prev');
                setActiveIndex(0);
              }
            }}
            className={`px-3 py-1 transition-colors cursor-pointer whitespace-nowrap border-b ${
              isFirstCharacter
                ? 'text-[#EAD4A6] border-[#C5A059] font-semibold'
                : 'text-[#9E8566] border-transparent hover:text-[#D8C3A5]'
            }`}
          >
            I. SIR D. EVERHART
          </button>

          <ManuscriptDivider className="w-20 sm:w-28 h-4 text-[#C5A059]/65 shrink-0" />

          <button
            type="button"
            onClick={() => {
              if (activeIndex !== 1) {
                setDirection('next');
                setActiveIndex(1);
              }
            }}
            className={`px-3 py-1 transition-colors cursor-pointer whitespace-nowrap border-b ${
              isSecondCharacter
                ? 'text-[#EAD4A6] border-[#C5A059] font-semibold'
                : 'text-[#9E8566] border-transparent hover:text-[#D8C3A5]'
            }`}
          >
            II. PRINCESS CELESTINE THORNROSE
          </button>
        </nav>

        {/* Leather-Bound Open Folio Container */}
        <motion.div
          className="relative rounded-md p-2 sm:p-4 md:p-5 leather-binding border-2 border-[#6B4E2E]/80 shadow-2xl origin-left-spine"
          animate={
            isTurningToArchive
              ? {
                  rotateY: -78,
                  opacity: 0,
                  scale: 0.985,
                }
              : {
                  rotateY: 0,
                  opacity: 1,
                  scale: 1,
                }
          }
          transition={{
            duration: 0.54,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Subtle Candlelight Overlay */}
          <div
            className="pointer-events-none absolute inset-0 rounded-md z-20 animate-candle"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(255, 224, 168, 0.14) 0%, rgba(42, 24, 12, 0.18) 90%)',
            }}
            aria-hidden="true"
          />

          <div className="relative rounded-sm overflow-hidden">
            <PageTurnWrapper
              pageKey={currentCharacter.id}
              direction={direction}
            >
              <article className="relative parchment-light p-6 sm:p-10 md:p-14 border border-[#7A5B37]">
                {/* Four Brass/Ink Corner Filigree Ornaments */}
                <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-10 h-10 text-[#6E5233]/55" />
                <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-10 h-10 rotate-90 text-[#6E5233]/55" />
                <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 w-10 h-10 -rotate-90 text-[#6E5233]/55" />
                <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-10 h-10 rotate-180 text-[#6E5233]/55" />

                {/* Center Spine Crease Shadow on Desktop */}
                <div
                  className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-5/12 -translate-x-1/2 w-14 z-10 spine-gutter-light"
                  aria-hidden="true"
                />

                {/* Responsive Layout: Portrait above text on mobile, Portrait beside text on desktop */}
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* ==========================================================
                      LEFT COLUMN (Mobile Top): Large Character Portrait
                     ========================================================== */}
                  <div className="lg:col-span-5 flex flex-col items-center">
                    <div className="w-full max-w-sm rounded-sm p-2.5 sm:p-3 bg-[#17100C] border-2 border-[#6B4E2E] shadow-2xl">
                      <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#C5A059]/40 bg-[#120C09]">
                        {!imgErrors[currentCharacter.id] &&
                        activePortraitSrc ? (
                          <img
                            src={activePortraitSrc}
                            alt={currentCharacter.portraitAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImgErrors((prev) => ({
                                ...prev,
                                [currentCharacter.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <PortraitFallbackSVG character={currentCharacter} />
                        )}

                        {/* Subtle Candlelit Vignette Inside Portrait Frame */}
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            boxShadow: 'inset 0 0 36px rgba(10, 6, 4, 0.65)',
                          }}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* Caption */}
                    <div className="mt-3 flex flex-col items-center gap-2">
                      <p className="text-xs font-serif italic text-[#5C4328] text-center max-w-xs">
                        {currentCharacter.portraitCaption}
                      </p>
                    </div>
                  </div>

                  {/* ==========================================================
                      RIGHT COLUMN (Mobile Bottom): Character Name, Role & Story
                     ========================================================== */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6 text-center lg:text-left">
                    {/* Folio Header & Wax Seal */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-[#785937]/30">
                      <div className="space-y-1">
                        <span className="text-xs font-display tracking-[0.28em] uppercase text-[#75573B]">
                          {currentCharacter.numeral} · CODEX MDLXXV
                        </span>
                        <p className="font-display text-sm sm:text-base tracking-[0.22em] uppercase text-[#6B1D26] font-semibold">
                          {currentCharacter.role}
                        </p>
                      </div>

                      <WaxSeal
                        initials={currentCharacter.sealInitials}
                        variant={currentCharacter.sealColor}
                        size="md"
                      />
                    </div>

                    {/* Character Name */}
                    <div className="space-y-3">
                      <h1
                        className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.08em] text-[#1F150E] leading-tight"
                        style={{ textWrap: 'balance' }}
                      >
                        {currentCharacter.name}
                      </h1>

                      <div className="flex justify-center lg:justify-start">
                        <ManuscriptDivider className="w-44 h-6 text-[#75573B]" />
                      </div>
                    </div>

                    {/* Character Introduction Quote */}
                    <blockquote className="font-serif text-xl sm:text-2xl leading-[1.8] text-[#23170F] italic max-w-2xl mx-auto lg:mx-0">
                      “{currentCharacter.introduction}”
                    </blockquote>

                    {/* Archival Context Note */}
                    <p className="font-serif text-sm sm:text-base text-[#523A24] border-t border-[#785937]/25 pt-4">
                      {currentCharacter.archivalNote}
                    </p>

                    {/* Subtle Ornamental Divider Between Characters & Navigation Controls */}
                    <div className="pt-4 space-y-6">
                      <div className="flex items-center justify-center lg:justify-start gap-3">
                        <ManuscriptDivider className="w-48 h-6 text-[#6B1D26]/70" />
                      </div>

                      {/* Step 1 -> Step 2 OR Step 2 -> Continue to the Manuscript */}
                      {isFirstCharacter ? (
                        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4">
                          <p className="text-xs font-serif italic text-[#6E5233]">
                            Turn the leaf to behold the second figure of the 1575 chronicle…
                          </p>

                          <button
                            type="button"
                            onClick={handleNextCharacter}
                            className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] shadow-lg transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1F150E] whitespace-nowrap shrink-0"
                          >
                            <span className="font-display text-xs sm:text-sm tracking-[0.18em] uppercase font-semibold">
                              NEXT: PRINCESS CELESTINE THORNROSE
                            </span>
                            <ChevronRight className="w-4 h-4 text-[#D9B671] transition-transform duration-200 group-hover:translate-x-1" />
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-5">
                          {/* Subtle Recap of Both Introductions Before Entering the Poems */}
                          <div className="p-4 border border-[#785937]/35 bg-[#E5D7BE]/55 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="space-y-0.5">
                              <p className="text-[11px] font-display tracking-[0.2em] uppercase text-[#5C1D24] font-semibold">
                                The Leal Effect · Anno 1575
                              </p>
                              <p className="font-serif italic text-sm text-[#2C1E14]">
                                Sir D. Everhart’s unspoken devotion meets the distant, unaware grace of Princess Celestine Thornrose.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={handlePrevCharacter}
                              className="inline-flex items-center gap-1 text-xs font-display tracking-wider uppercase text-[#523A24] hover:text-[#1F150E] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                              <span>Sir D. Everhart</span>
                            </button>
                          </div>

                          {/* Primary Final CTA: ENTER THE ARCHIVE */}
                          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4">
                            <button
                              type="button"
                              onClick={handleContinueToArchive}
                              disabled={isTurningToArchive}
                              className="group inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-4 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border-2 border-[#C5A059] shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1F150E] whitespace-nowrap shrink-0"
                            >
                              <BookOpen className="w-4 h-4 text-[#D9B671] transition-transform duration-200 group-hover:scale-110" />
                              <span className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold">
                                {isTurningToArchive
                                  ? 'ENTERING ARCHIVE…'
                                  : 'ENTER THE ARCHIVE'}
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </PageTurnWrapper>
          </div>
        </motion.div>
      </main>

      {/* ====================================================================
          BOTTOM FOOTER INSCRIPTION
         ==================================================================== */}
      <footer className="relative z-20 w-full max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 text-xs text-[#A89070]">
        <span className="font-display tracking-[0.2em] uppercase text-[11px]">
          A CURSE IN 1575 — THE LEAL EFFECT
        </span>
        <span className="italic font-serif text-[#8F775A]">
          Written by Daanish · Every verse leaves a trace of the soul.
        </span>
      </footer>
    </div>
  );
};
