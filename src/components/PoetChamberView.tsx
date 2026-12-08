import React, { useState, useEffect } from 'react';
import { ArrowLeft, ExternalLink, BookOpen } from 'lucide-react';
import { POET_PROFILE } from '../data/poet';
import {
  CalligraphicSignature,
  CornerFiligree,
  ManuscriptDivider,
  WaxSeal,
} from './OrnamentalSVGs';

interface PoetChamberViewProps {
  onReturnToManuscript: () => void;
  darkMode: boolean;
  lightIntensity: number;
}

const POET_PORTRAIT_STORAGE_KEY = 'diwan_poet_custom_portrait_v1';

export const PoetChamberView: React.FC<PoetChamberViewProps> = ({
  onReturnToManuscript,
  darkMode,
  lightIntensity,
}) => {
  const [customPortrait] = useState<string | null>(() => {
    try {
      return typeof window !== 'undefined'
        ? window.localStorage.getItem(POET_PORTRAIT_STORAGE_KEY)
        : null;
    } catch {
      return null;
    }
  });

  // Automatically synchronize the saved custom portrait to disk on local dev server
  useEffect(() => {
    if (import.meta.env.DEV && customPortrait && customPortrait.startsWith('data:image')) {
      fetch('/api/save-portrait', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: customPortrait }),
      }).catch((err) => {
        console.warn('Syncing portrait to disk:', err);
      });
    }
  }, [customPortrait]);

  const surfaceClass = darkMode ? 'parchment-dark' : 'parchment-light';
  const primaryInk = darkMode ? 'text-[#EDE0CC]' : 'text-[#1F150E]';
  const secondaryInk = darkMode ? 'text-[#B8A182]' : 'text-[#523A24]';
  const mutedInk = darkMode ? 'text-[#8C7558]' : 'text-[#75573B]';
  const borderClass = darkMode
    ? 'border-[#C5A059]/25'
    : 'border-[#785937]/30';

  const portraitSrc =
    customPortrait && !customPortrait.startsWith('/src/assets/')
      ? customPortrait
      : POET_PROFILE.portraitUrl;

  return (
    <section
      aria-label="Behind the Quill — The Man Behind the Ink"
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10"
      style={{ filter: `brightness(${lightIntensity}%)` }}
    >
      <div
        className={`relative rounded-sm border-2 border-[#6B4E2E]/70 shadow-2xl p-6 sm:p-10 md:p-14 ${surfaceClass}`}
      >
        <CornerFiligree
          className={`pointer-events-none absolute top-4 left-4 w-10 h-10 ${mutedInk} opacity-45`}
        />
        <CornerFiligree
          className={`pointer-events-none absolute top-4 right-4 w-10 h-10 rotate-90 ${mutedInk} opacity-45`}
        />
        <CornerFiligree
          className={`pointer-events-none absolute bottom-4 left-4 w-10 h-10 -rotate-90 ${mutedInk} opacity-45`}
        />
        <CornerFiligree
          className={`pointer-events-none absolute bottom-4 right-4 w-10 h-10 rotate-180 ${mutedInk} opacity-45`}
        />

        {/* Top Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 pb-6 border-b ${borderClass}`}
        >
          <button
            type="button"
            onClick={onReturnToManuscript}
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-display tracking-widest uppercase ${primaryInk} hover:underline cursor-pointer whitespace-nowrap shrink-0`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to The Chronicles</span>
          </button>

          <span
            className={`text-xs font-display tracking-[0.22em] uppercase ${mutedInk}`}
          >
            {POET_PROFILE.eraInscription}
          </span>
        </div>

        {/* Main Title Header */}
        <div className="text-center max-w-2xl mx-auto my-8 sm:my-10 space-y-3">
          <p
            className={`text-xs font-display tracking-[0.28em] uppercase ${mutedInk}`}
          >
            {POET_PROFILE.pageSubtitle}
          </p>
          <h1
            className={`font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-wider ${primaryInk}`}
            style={{ textWrap: 'balance' }}
          >
            {POET_PROFILE.pageTitle}
          </h1>
          <ManuscriptDivider className={`w-48 h-6 mx-auto ${mutedInk}`} />
        </div>

        {/* Asymmetric 2-Column Editorial Split: Author Portrait + Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start my-10">
          {/* Left Column (5 cols): Saved Author Portrait Frame in 4:3 landscape */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Museum-Grade Archival Frame proportioned to 1200x896 dimensions of the uploaded portrait */}
            <div className="w-full max-w-lg border-2 border-[#8A6337] dark:border-[#C5A059]/60 p-3.5 sm:p-4 bg-gradient-to-b from-[#18110D] via-[#120B08] to-[#0A0604] shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_20px_rgba(197,160,89,0.12)] ring-1 ring-[#C5A059]/30 rounded-sm transition-all duration-300 relative group">
              <div className="relative aspect-[1200/896] w-full overflow-hidden rounded-[1px] border border-[#C5A059]/50 bg-[#070403] shadow-inner">
                {/* Subtle illuminated corner filigrees inside the portrait matting */}
                <CornerFiligree className="pointer-events-none absolute top-1.5 left-1.5 w-4 h-4 text-[#C5A059]/80 z-20" />
                <CornerFiligree className="pointer-events-none absolute top-1.5 right-1.5 w-4 h-4 rotate-90 text-[#C5A059]/80 z-20" />
                <CornerFiligree className="pointer-events-none absolute bottom-1.5 left-1.5 w-4 h-4 -rotate-90 text-[#C5A059]/80 z-20" />
                <CornerFiligree className="pointer-events-none absolute bottom-1.5 right-1.5 w-4 h-4 rotate-180 text-[#C5A059]/80 z-20" />
                {/* Soft ambient vignette overlay */}
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(0,0,0,0.45)] z-10" />

                <img
                  src={portraitSrc}
                  alt={`Portrait of ${POET_PROFILE.penName} — Mohammed Daanish`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const fallback = `${import.meta.env.BASE_URL}images/portrait.jpeg`;
                    if (!e.currentTarget.dataset.fallbackApplied) {
                      e.currentTarget.dataset.fallbackApplied = 'true';
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="w-full h-full object-cover object-center contrast-[1.03] brightness-[0.99] transition-transform duration-700 group-hover:scale-[1.015]"
                />
              </div>

              {/* Inscribed Archival Frame Seal Mark */}
              <div className="mt-3 pt-2.5 border-t border-[#C5A059]/25 flex items-center justify-between text-[11px] font-serif text-[#D4AF6A]">
                <span className="tracking-widest uppercase text-[10px] opacity-90 font-display flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                  ARCHIVAL PORTRAIT · INSCRIBED IN INK
                </span>
                <span className="text-[10px] font-serif italic text-[#C5A059]/80">
                  Anno 1575
                </span>
              </div>
            </div>

            {/* Portrait Caption & Seal Inscription */}
            <div className="mt-3.5 text-center max-w-sm space-y-1">
              <p className={`text-sm font-serif font-medium tracking-wide ${primaryInk}`}>
                {POET_PROFILE.portraitCaption}
              </p>
              <p className={`text-xs font-serif italic ${mutedInk}`}>
                The author photographed in contemplative solitude — Diwan by Daanish
              </p>
            </div>
          </div>

          {/* Right Column (7 cols): Literary Biography & Handwritten Signature */}
          <div className="lg:col-span-7 space-y-6">
            <div className={`border-b pb-4 ${borderClass}`}>
              <p
                className={`text-xs font-display tracking-[0.22em] uppercase ${mutedInk}`}
              >
                CHRONICLER & POET
              </p>
              <h2
                className={`font-display text-2xl sm:text-3xl font-semibold mt-1 ${primaryInk}`}
              >
                {POET_PROFILE.penName}
              </h2>
              <p className={`font-serif italic text-base mt-1 ${secondaryInk}`}>
                {POET_PROFILE.manuscriptPersona}
              </p>
            </div>

            {/* Notice indicating the poet's chosen creed */}
            <div
              className={`p-3.5 border ${borderClass} text-xs font-serif italic ${secondaryInk}`}
            >
              {POET_PROFILE.biographyNote}
            </div>

            {/* Biography Paragraphs */}
            <div
              className={`space-y-4 font-serif text-lg leading-[1.85] ${primaryInk}`}
            >
              {POET_PROFILE.biographyParagraphs.map((para, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:font-display first-letter:text-4xl first-letter:font-semibold first-letter:pr-3 first-letter:leading-none first-letter:text-[#6B1D26] dark:first-letter:text-[#D4AF6A]'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Handwritten Signature & Wax Seal */}
            <div
              className={`pt-6 border-t ${borderClass} flex flex-wrap items-center justify-between gap-6`}
            >
              <div className="flex items-center gap-4">
                <WaxSeal initials="D" variant="crimson" size="sm" />
                <div>
                  <p
                    className={`text-xs font-display tracking-widest uppercase ${mutedInk}`}
                  >
                    Inscribed Under Seal
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                    <a
                      href={POET_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm font-serif italic hover:underline ${secondaryInk}`}
                    >
                      <span>@diwanbydaanish</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {POET_PROFILE.linkedinurl && (
                      <>
                        <span className={`text-xs ${mutedInk}`}>·</span>
                        <a
                          href={POET_PROFILE.linkedinurl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-sm font-serif italic hover:underline ${secondaryInk}`}
                        >
                          <span>LinkedIn</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <CalligraphicSignature
                name={POET_PROFILE.signatureText}
                className={primaryInk}
              />
            </div>
          </div>
        </div>

        {/* Writing Philosophy Section */}
        <div className={`mt-14 pt-10 border-t ${borderClass}`}>
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <h2
              className={`font-display text-2xl sm:text-3xl font-semibold tracking-wider ${primaryInk}`}
            >
              {POET_PROFILE.philosophyTitle}
            </h2>
            <p className={`font-serif italic text-xl ${secondaryInk}`}>
              {POET_PROFILE.philosophyQuote}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {POET_PROFILE.philosophyPillars.map((pillar) => (
              <div
                key={pillar.numeral}
                className={`border ${borderClass} p-6 space-y-2.5`}
              >
                <span
                  className={`text-xs font-display tracking-[0.25em] uppercase ${mutedInk}`}
                >
                  TENET {pillar.numeral}
                </span>
                <h3
                  className={`font-display text-lg font-semibold ${primaryInk}`}
                >
                  {pillar.title}
                </h3>
                <p
                  className={`font-serif text-base leading-relaxed ${secondaryInk}`}
                >
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onReturnToManuscript}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-display tracking-widest uppercase bg-[#5C1D24] hover:bg-[#73242D] text-[#F5E6CC] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>Explore The Chronicles</span>
            </button>
            <a
              href={POET_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-display tracking-widest uppercase border ${borderClass} ${primaryInk} hover:bg-current/5 transition-colors whitespace-nowrap`}
            >
              <span>Follow @diwanbydaanish</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
