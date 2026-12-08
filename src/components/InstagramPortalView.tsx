import React from 'react';
import { ExternalLink, Feather, BookOpen, Scroll } from 'lucide-react';
import { LITERARY_LAUNCH_FRAMEWORK } from '../data/aeverwick';
import {
  ManuscriptDivider,
  CornerFiligree,
  WaxSeal,
  CalligraphicSignature,
} from './OrnamentalSVGs';

interface InstagramPortalViewProps {
  onNavigateSection: (section: any) => void;
  darkMode: boolean;
  lightIntensity: number;
}

export const InstagramPortalView: React.FC<InstagramPortalViewProps> = ({
  onNavigateSection,
  darkMode,
  lightIntensity,
}) => {
  const surfaceClass = darkMode ? 'parchment-dark' : 'parchment-light';
  const primaryInk = darkMode ? 'text-[#EDE0CC]' : 'text-[#1F150E]';
  const secondaryInk = darkMode ? 'text-[#B8A182]' : 'text-[#523A24]';
  const mutedInk = darkMode ? 'text-[#8C7558]' : 'text-[#75573B]';
  const borderClass = darkMode ? 'border-[#C5A059]/25' : 'border-[#785937]/30';

  return (
    <section
      aria-label="Instagram Portal — @diwanbydaanish"
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-10"
      style={{ filter: `brightness(${lightIntensity}%)` }}
    >
      {/* Main Instagram Heraldic Card */}
      <div
        className={`relative rounded-sm border-2 border-[#7A5B37] shadow-2xl p-6 sm:p-10 md:p-14 text-center ${surfaceClass}`}
      >
        <CornerFiligree className={`pointer-events-none absolute top-3 left-3 w-10 h-10 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute top-3 right-3 w-10 h-10 rotate-90 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute bottom-3 left-3 w-10 h-10 -rotate-90 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute bottom-3 right-3 w-10 h-10 rotate-180 ${mutedInk} opacity-45`} />

        <div className="max-w-2xl mx-auto space-y-5">
          <WaxSeal initials="D · D" variant="crimson" size="md" className="mx-auto" />

          <p className={`text-xs font-display tracking-[0.28em] uppercase ${mutedInk}`}>
            WHERE SELECTED LINES & POETIC EXCERPTS LIVE
          </p>

          <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider ${primaryInk}`}>
            @diwanbydaanish
          </h1>

          <ManuscriptDivider className={`w-48 h-5 mx-auto ${mutedInk}`} />

          <blockquote className={`font-serif italic text-lg sm:text-xl leading-relaxed ${primaryInk}`}>
            “This website introduces the realm, its characters, and the stories behind the ink. On Instagram, discover the poetic excerpts, selected lines, and new literary dispatches as they awaken.”
          </blockquote>

          <p className={`font-serif text-sm sm:text-base leading-relaxed ${secondaryInk}`}>
            Follow <span className="font-semibold">@diwanbydaanish</span> for curated poetic lines, atmospheric teasers from <span className="italic">A Curse in 1575 – The Leal Effect</span>, author reflections, and upcoming publication announcements.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href={LITERARY_LAUNCH_FRAMEWORK.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] shadow-xl text-xs sm:text-sm font-display uppercase tracking-widest font-semibold transition-colors"
            >
              <span>Follow @diwanbydaanish on Instagram</span>
              <ExternalLink className="w-4 h-4 text-[#EAD4A6]" />
            </a>

            <button
              type="button"
              onClick={() => onNavigateSection('chronicles')}
              className={`inline-flex items-center gap-2 px-5 py-3.5 border ${borderClass} text-xs font-display uppercase tracking-widest ${primaryInk} hover:bg-current/5 transition-colors cursor-pointer`}
            >
              <BookOpen className="w-4 h-4 text-[#C5A059]" />
              <span>Return to The Chronicles</span>
            </button>
          </div>

          <div className="pt-4 flex justify-center">
            <CalligraphicSignature name="Daanish" className={primaryInk} />
          </div>
        </div>
      </div>

      {/* Archival Dispatches Preview Grid */}
      <div className="space-y-5">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-display uppercase tracking-[0.25em] text-[#C5A059]">
            Featured Dispatches on Instagram
          </span>
          <h2 className="font-display text-2xl text-[#EAD4A6]">
            THEMES SHARED ON @diwanbydaanish
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LITERARY_LAUNCH_FRAMEWORK.revealPhases.map((phase) => (
            <article
              key={phase.phase}
              className="bg-[#120C09]/95 border border-[#C5A059]/40 rounded-sm p-6 space-y-3 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#C5A059]">
                  <span>DISPATCH 0{phase.phase}</span>
                  <span className="uppercase tracking-wider">{phase.theme}</span>
                </div>
                <h3 className="font-display text-lg text-[#EAD4A6] font-semibold">
                  {phase.title}
                </h3>
                <p className="font-serif italic text-xs sm:text-sm text-[#D4C3A9] leading-relaxed whitespace-pre-line">
                  {phase.caption}
                </p>
              </div>

              <div className="pt-3 border-t border-[#C5A059]/20 flex items-center justify-between">
                <span className="text-[11px] font-serif text-[#A88B63] flex items-center gap-1.5">
                  <Feather className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>@diwanbydaanish</span>
                </span>
                <a
                  href={LITERARY_LAUNCH_FRAMEWORK.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-display uppercase tracking-wider text-[#EAD4A6] hover:underline"
                >
                  <span>Read on Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Navigation Footer Bridge */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigateSection('about')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#140D0A] border border-[#C5A059]/40 text-xs font-display uppercase tracking-wider text-[#EAD4A6] hover:border-[#C5A059] cursor-pointer"
        >
          <Scroll className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>About the Archive</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('poet')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#140D0A] border border-[#C5A059]/40 text-xs font-display uppercase tracking-wider text-[#EAD4A6] hover:border-[#C5A059] cursor-pointer"
        >
          <Feather className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Behind the Quill</span>
        </button>
      </div>
    </section>
  );
};
