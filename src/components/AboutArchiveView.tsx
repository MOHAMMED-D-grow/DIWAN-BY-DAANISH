import React from 'react';
import {
  BookOpen,
  Feather,
  Compass,
  Shield,
  Users,
  ExternalLink,
  Scroll,
  ChevronRight,
} from 'lucide-react';
import {
  ManuscriptDivider,
  CornerFiligree,
  WaxSeal,
  CalligraphicSignature,
} from './OrnamentalSVGs';
import { RoyalEmblem } from './RoyalEmblem';
import { LITERARY_LAUNCH_FRAMEWORK } from '../data/aeverwick';

interface AboutArchiveViewProps {
  onNavigateSection: (section: any) => void;
  darkMode: boolean;
  lightIntensity: number;
}

export const AboutArchiveView: React.FC<AboutArchiveViewProps> = ({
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
      aria-label="About the Archive — Diwan by Daanish"
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-10"
      style={{ filter: `brightness(${lightIntensity}%)` }}
    >
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Scroll className="w-3.5 h-3.5" />
          <span>Literary Identity & Purpose · Anno Domini 1575</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#EAD4A6] tracking-wide font-bold">
          ABOUT THE ARCHIVE
        </h1>
        <p className="font-serif italic text-base sm:text-lg text-[#C2AB8A] leading-relaxed">
          “A quiet sanctuary where unspoken fidelity, sixteenth-century legend, and literary craft converge.”
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* Main Illuminated Archival Charter */}
      <div
        className={`relative rounded-sm border-2 border-[#7A5B37] shadow-2xl p-6 sm:p-10 md:p-14 ${surfaceClass}`}
      >
        <CornerFiligree className={`pointer-events-none absolute top-3 left-3 w-10 h-10 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute top-3 right-3 w-10 h-10 rotate-90 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute bottom-3 left-3 w-10 h-10 -rotate-90 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute bottom-3 right-3 w-10 h-10 rotate-180 ${mutedInk} opacity-45`} />

        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-current/15">
            <div className="text-center sm:text-left space-y-1">
              <span className={`text-xs font-display tracking-[0.25em] uppercase ${mutedInk}`}>
                PROLOGUE TO THE COLLECTION
              </span>
              <h2 className={`font-display text-2xl sm:text-3xl font-semibold ${primaryInk}`}>
                What DIWAN BY DAANISH Represents
              </h2>
            </div>
            <WaxSeal initials="1575" variant="crimson" size="md" />
          </div>

          <div className={`space-y-5 font-serif text-base sm:text-lg leading-[1.85] ${primaryInk}`}>
            <p className="first-letter:float-left first-letter:font-display first-letter:text-4xl sm:first-letter:text-5xl first-letter:font-semibold first-letter:pr-3 first-letter:leading-none first-letter:text-[#6B1D26] dark:first-letter:text-[#D4AF6A]">
              DIWAN BY DAANISH is a living literary archive and alternate-history universe conceived by poet and chronicler Mohammed Daanish Khan M N. Rather than housing isolated lines in a fleeting feed alone, this archive preserves the world behind the ink—the sovereign island realm of Æverwick, the fatal autumn of 1575, the House of Thornrose, and the unspoken tragedy binding Sir D. Everhart to Princess Celestine Thornrose.
            </p>
            <p className={secondaryInk}>
              The name <span className="italic font-semibold">Diwan</span> echoes the classical tradition of collected literary chambers: a threshold where devotion, melancholy, political intrigue, and medieval memory are catalogued as enduring artifacts. Every character dossier, map coordinate, and Chancery decree within these walls exists to illuminate the emotional gravity of the world before a single stanza is spoken aloud.
            </p>
            <p className={secondaryInk}>
              While selected poetic expressions, lines, and literary dispatches are unveiled on{' '}
              <a
                href={LITERARY_LAUNCH_FRAMEWORK.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:opacity-80"
              >
                @diwanbydaanish
              </a>
              , this archive serves as the permanent home for those who wish to step inside the candlelight of 1575—to understand the kingdom, walk beside its figures, and trace the philosophical heart of <span className="italic">The Leal Effect</span>.
            </p>
          </div>

          {/* Three Pillars of the Archive */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-5 pt-6 border-t ${borderClass}`}>
            <div className={`p-5 border ${borderClass} space-y-2`}>
              <div className="flex items-center gap-2">
                <Feather className="w-4 h-4 text-[#C5A059]" />
                <h3 className={`font-display text-sm uppercase tracking-wider font-semibold ${primaryInk}`}>
                  Literary Philosophy
                </h3>
              </div>
              <p className={`font-serif text-sm leading-relaxed ${secondaryInk}`}>
                Emotion gains permanence when anchored in place and memory. We treat longing, honour, and restraint not as fleeting moods, but as historical monuments worthy of vellum and seal.
              </p>
            </div>

            <div className={`p-5 border ${borderClass} space-y-2`}>
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#C5A059]" />
                <h3 className={`font-display text-sm uppercase tracking-wider font-semibold ${primaryInk}`}>
                  Storytelling Approach
                </h3>
              </div>
              <p className={`font-serif text-sm leading-relaxed ${secondaryInk}`}>
                Narrative unfolds like an archival excavation—told through surviving decrees, hydrographic charts, contradictory chronicles, and quiet human confessions never meant to reach court.
              </p>
            </div>

            <div className={`p-5 border ${borderClass} space-y-2`}>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#C5A059]" />
                <h3 className={`font-display text-sm uppercase tracking-wider font-semibold ${primaryInk}`}>
                  Inspiration & Lineage
                </h3>
              </div>
              <p className={`font-serif text-sm leading-relaxed ${secondaryInk}`}>
                Inspired by classical poetic diwans, Tudor maritime mystery, and chivalric tragedy, asking one central question: what becomes of a soul whose loyalty outlives every reward?
              </p>
            </div>
          </div>

          <div className={`pt-6 border-t ${borderClass} flex flex-wrap items-center justify-between gap-4`}>
            <div className="flex items-center gap-4">
              <RoyalEmblem size="sm" showMotto={false} variant="seal" />
              <div className={`text-xs font-serif italic ${secondaryInk}`}>
                “Whoever finds this book in after-years—turn gently every dry and brittle leaf.”
              </div>
            </div>
            <CalligraphicSignature name="Daanish" className={primaryInk} />
          </div>
        </div>
      </div>

      {/* Guided Exploration Bridges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          type="button"
          onClick={() => onNavigateSection('chronicles')}
          className="text-left p-5 bg-[#120C09]/95 border border-[#C5A059]/40 hover:border-[#C5A059] rounded-sm transition-all cursor-pointer group space-y-2"
        >
          <div className="flex items-center justify-between">
            <BookOpen className="w-4 h-4 text-[#E5C287]" />
            <ChevronRight className="w-4 h-4 text-[#8F775A] group-hover:text-[#C5A059] group-hover:translate-x-0.5 transition-all" />
          </div>
          <h3 className="font-display text-sm uppercase tracking-wider text-[#EAD4A6] font-semibold">
            Enter The Chronicles
          </h3>
          <p className="font-serif text-xs text-[#B89F7D] leading-relaxed">
            Explore the narrative premise and themes of A Curse in 1575 – The Leal Effect.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateSection('characters')}
          className="text-left p-5 bg-[#120C09]/95 border border-[#C5A059]/40 hover:border-[#C5A059] rounded-sm transition-all cursor-pointer group space-y-2"
        >
          <div className="flex items-center justify-between">
            <Users className="w-4 h-4 text-[#CBD5E1]" />
            <ChevronRight className="w-4 h-4 text-[#8F775A] group-hover:text-[#C5A059] group-hover:translate-x-0.5 transition-all" />
          </div>
          <h3 className="font-display text-sm uppercase tracking-wider text-[#EAD4A6] font-semibold">
            Inspect Character Archive
          </h3>
          <p className="font-serif text-xs text-[#B89F7D] leading-relaxed">
            Meet Sir D. Everhart, Princess Celestine Thornrose, and Chancellor Vaelric Voss.
          </p>
        </button>

        <a
          href={LITERARY_LAUNCH_FRAMEWORK.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-left p-5 bg-[#2A1114]/95 border border-[#C5A059]/60 hover:border-[#EAD4A6] rounded-sm transition-all group space-y-2 block"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xs tracking-widest uppercase text-[#EAD4A6]">
              @diwanbydaanish
            </span>
            <ExternalLink className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 transition-transform" />
          </div>
          <h3 className="font-display text-sm uppercase tracking-wider text-[#F5E6CC] font-semibold">
            Read Poetic Excerpts on Instagram
          </h3>
          <p className="font-serif text-xs text-[#D8C3A5] leading-relaxed">
            Follow our official Instagram chamber for selected lines, verse fragments, and releases.
          </p>
        </a>
      </div>
    </section>
  );
};
