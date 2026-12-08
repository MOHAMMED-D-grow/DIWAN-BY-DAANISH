import React from 'react';
import {
  Flame,
  Shield,
  Crown,
  Users,
  Compass,
  ExternalLink,
  Scroll,
} from 'lucide-react';
import {
  ManuscriptDivider,
  CornerFiligree,
  WaxSeal,
} from './OrnamentalSVGs';
import { LITERARY_LAUNCH_FRAMEWORK } from '../data/aeverwick';

interface ChroniclesViewProps {
  onNavigateSection: (section: any) => void;
  darkMode: boolean;
  lightIntensity: number;
}

export const ChroniclesView: React.FC<ChroniclesViewProps> = ({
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
      aria-label="The Chronicles — A Curse in 1575: The Leal Effect"
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-10"
      style={{ filter: `brightness(${lightIntensity}%)` }}
    >
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Scroll className="w-3.5 h-3.5" />
          <span>Literary Projects & Narrative Introductions · Anno 1575</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#EAD4A6] tracking-wide font-bold">
          THE CHRONICLES
        </h1>
        <p className="font-serif italic text-base sm:text-lg text-[#C2AB8A] leading-relaxed">
          Enter the central narratives of DIWAN BY DAANISH—tragedies of quiet honour, besieged sovereignty, and unconfessed devotion upon the storm-swept cliffs of Æverwick.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* Primary Flagship Chronicle Card */}
      <article
        className={`relative rounded-sm border-2 border-[#7A5B37] shadow-2xl p-6 sm:p-10 md:p-12 ${surfaceClass}`}
      >
        <CornerFiligree className={`pointer-events-none absolute top-3 left-3 w-10 h-10 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute top-3 right-3 w-10 h-10 rotate-90 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute bottom-3 left-3 w-10 h-10 -rotate-90 ${mutedInk} opacity-45`} />
        <CornerFiligree className={`pointer-events-none absolute bottom-3 right-3 w-10 h-10 rotate-180 ${mutedInk} opacity-45`} />

        <div className="space-y-6 max-w-4xl mx-auto">
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b ${borderClass}`}>
            <div className="space-y-1">
              <span className={`text-xs font-display tracking-[0.25em] uppercase ${mutedInk}`}>
                CHRONICLE I · FLAGSHIP WORK
              </span>
              <h2 className={`font-display text-2xl sm:text-3xl font-bold ${primaryInk}`}>
                A CURSE IN 1575 – THE LEAL EFFECT
              </h2>
              <p className={`font-serif italic text-sm sm:text-base ${secondaryInk}`}>
                The Knight & The Princess — A Chronicle of Æverwick
              </p>
            </div>
            <WaxSeal initials="L · E" variant="crimson" size="md" />
          </div>

          <div className={`space-y-4 font-serif text-base sm:text-lg leading-[1.85] ${primaryInk}`}>
            <p className="first-letter:float-left first-letter:font-display first-letter:text-4xl sm:first-letter:text-5xl first-letter:font-semibold first-letter:pr-3 first-letter:leading-none first-letter:text-[#6B1D26] dark:first-letter:text-[#D4AF6A]">
              In October 1575, the sovereign island kingdom of Æverwick loses its elderly monarch, King Edmund III, leaving his twenty-two-year-old daughter Princess Celestine Thornrose as lawful heiress amid disputed succession rolls, external English maritime ambition, and fractured loyalty inside the Council of Nine.
            </p>
            <p className={secondaryInk}>
              Within the granite halls of Blackthorn Keep stands Sir D. Everhart, Captain of the Inner Ward and Knight of the Blackthorn Oath. Bound by sacred vow to ask nothing and confess nothing, he bears an unyielding, unspoken devotion for the princess whose world moves high above his vigil—even as the inscrutable twenty-five-year-old Chancellor Vaelric Voss manoeuvres within the Chancery vaults for the endurance of the Throne itself.
            </p>
            <p className={secondaryInk}>
              What begins as a crisis of succession culminates in the night of November 12, 1575—a conflagration in the Royal Chancery, foreign sails in Greyhaven’s fog, and a devotion so fierce that loyalty itself turns tragic. That paradox—fidelity outlasting survival—is what the chronicle names <span className="italic font-semibold">The Leal Effect</span>.
            </p>
          </div>

          {/* Premise, Atmosphere & Themes Grid */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t ${borderClass}`}>
            <div className={`p-4 border ${borderClass} space-y-1.5`}>
              <span className={`text-[10px] font-display uppercase tracking-widest ${mutedInk}`}>
                Historical Atmosphere
              </span>
              <p className={`font-serif text-xs sm:text-sm leading-relaxed ${secondaryInk}`}>
                Tudor-era Channel fog, candlelit stone keeps, crimson wax seals, contested charters, and the quiet tension of a court waiting for winter storms.
              </p>
            </div>
            <div className={`p-4 border ${borderClass} space-y-1.5`}>
              <span className={`text-[10px] font-display uppercase tracking-widest ${mutedInk}`}>
                Central Themes
              </span>
              <p className={`font-serif text-xs sm:text-sm leading-relaxed ${secondaryInk}`}>
                Unspoken love under chivalric restraint, duty versus self-preservation, political erasure, and the weight of truth carried in solitude.
              </p>
            </div>
            <div className={`p-4 border ${borderClass} space-y-1.5`}>
              <span className={`text-[10px] font-display uppercase tracking-widest ${mutedInk}`}>
                Narrative Form
              </span>
              <p className={`font-serif text-xs sm:text-sm leading-relaxed ${secondaryInk}`}>
                Preserved across historical records, character chronicles, and selected literary lines unveiled on @diwanbydaanish while the full mystery remains veiled.
              </p>
            </div>
          </div>

          <div className={`p-4 border-l-4 border-[#5C1D24] bg-current/5 text-sm font-serif italic ${primaryInk}`}>
            “What the tide conceals, time shall inherit. He who loved the crown in silence stood until the flame met the sea.”
          </div>
        </div>
      </article>

      {/* The Two Narrative Threads: The Knight & The Princess */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#120C09]/95 border border-[#CBD5E1]/35 rounded-sm p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#CBD5E1]/20 pb-3">
            <div>
              <span className="text-[10px] font-display uppercase tracking-[0.22em] text-[#CBD5E1]">
                Thread I · The Knight’s Perspective
              </span>
              <h3 className="font-display text-xl text-[#EAD4A6] mt-0.5">
                The Confessions of Sir D. Everhart
              </h3>
            </div>
            <Shield className="w-5 h-5 text-[#CBD5E1]" />
          </div>
          <p className="font-serif text-sm text-[#D4C3A9] leading-relaxed">
            A soldier’s solitary vigil beneath tallow light. Never meant for public gaze, Everhart’s confessions trace the collision between knightly obedience and a forbidden human heart—kept silent so that his princess might walk unburdened inside her fragile court.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigateSection('characters')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#EAD4A6]" />
              <span>Knight Dossier</span>
            </button>
          </div>
        </div>

        <div className="bg-[#120C09]/95 border border-[#C5A059]/45 rounded-sm p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
            <div>
              <span className="text-[10px] font-display uppercase tracking-[0.22em] text-[#C5A059]">
                Thread II · The Sovereign’s Perspective
              </span>
              <h3 className="font-display text-xl text-[#EAD4A6] mt-0.5">
                The Tale of Princess Celestine Thornrose
              </h3>
            </div>
            <Crown className="w-5 h-5 text-[#C5A059]" />
          </div>
          <p className="font-serif text-sm text-[#D4C3A9] leading-relaxed">
            Trained in Latin, maritime statecraft, and diplomacy, Princess Celestine inherits a crown surrounded by wolves within her own hall. Unaware of the full depth of her captain’s secret vigil, her struggle tests what endurance demands when allies vanish into smoke.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigateSection('the-fall')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1C1410] hover:bg-[#2A1D16] text-[#EAD4A6] border border-[#C5A059]/50 text-xs font-display uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5 text-[#F87171]" />
              <span>The Fall (1575)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('leal-effect')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#EAD4A6]" />
              <span>The Leal Effect</span>
            </button>
          </div>
        </div>
      </div>

      {/* Instagram Bridge Banner */}
      <div className="parchment-dark rounded-sm border border-[#C5A059]/50 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="text-[10px] font-display uppercase tracking-[0.25em] text-[#C5A059]">
            Poetic Excerpts & New Publications
          </span>
          <h3 className="font-display text-xl sm:text-2xl text-[#EAD4A6]">
            Follow @diwanbydaanish on Instagram
          </h3>
          <p className="font-serif italic text-sm text-[#C2AB8A] max-w-2xl">
            Complete poems are not published inside this archive. Follow @diwanbydaanish for selected poetic lines, illuminated excerpts, and chronicle updates.
          </p>
        </div>
        <a
          href={LITERARY_LAUNCH_FRAMEWORK.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-widest font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <span>Visit @diwanbydaanish</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#EAD4A6]" />
        </a>
      </div>
    </section>
  );
};
