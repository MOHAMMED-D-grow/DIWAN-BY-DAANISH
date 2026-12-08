import React, { useEffect, useState } from 'react';
import {
  Shield,
  Crown,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { MAIN_CHARACTERS } from '../data/aeverwick';
import { ManuscriptDivider, CornerFiligree, WaxSeal } from './OrnamentalSVGs';
import vossPortraitFallback from '../assets/images/chancellor_vaelric_voss.png';

interface CharactersViewProps {
  onNavigateToArchive?: (archiveId: string) => void;
  initialCharacterId?: string;
}

export const CharactersView: React.FC<CharactersViewProps> = ({
  onNavigateToArchive,
  initialCharacterId = 'sir-d-everhart',
}) => {
  const celestine = MAIN_CHARACTERS.celestine;
  const everhart = MAIN_CHARACTERS.everhart;
  const voss = MAIN_CHARACTERS.voss;

  const [showEverhartDetails, setShowEverhartDetails] = useState(false);
  const [showCelestineDetails, setShowCelestineDetails] = useState(false);
  const [showVossDetails, setShowVossDetails] = useState(false);
  const [showCouncilDetails, setShowCouncilDetails] = useState(false);

  useEffect(() => {
    if (initialCharacterId) {
      const targetId = initialCharacterId.includes('everhart')
        ? 'sir-d-everhart'
        : initialCharacterId.includes('celestine')
        ? 'princess-celestine'
        : initialCharacterId.includes('voss') || initialCharacterId.includes('chancellor')
        ? 'chancellor-voss'
        : initialCharacterId;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [initialCharacterId]);

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-8 space-y-12">
      {/* Header with Compelling 120-Word Lore Introduction */}
      <div className="text-center space-y-3 mb-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Crown className="w-3.5 h-3.5" />
          <span>Dramatis Personae · Anno Domini 1575</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-[#EAD4A6] tracking-wide">
          THE KNIGHT, THE PRINCESS & THE CHANCELLOR
        </h2>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] leading-relaxed">
          At the center of Æverwick’s 1575 tragedy stand three pivotal figures: Princess Celestine Thornrose, the solitary sovereign heiress defending an ancient island crown; Sir D. Everhart, captain of the inner guard whose knightly oath demanded complete silence over his unrequited love; and Chancellor Vaelric Voss, the formidable 25-year-old warrior-statesman whose allegiance is pledged to the Throne itself. Their intertwined destinies shape the chronicles, character dossiers, and historical mysteries preserved within this archive.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* ====================================================================
          PERSONA I: SIR D. EVERHART (THE KNIGHT)
         ==================================================================== */}
      <section id="sir-d-everhart" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait Column (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-sm border-2 border-[#CBD5E1]/60 p-3 bg-[#140F0D] shadow-2xl">
              <CornerFiligree className="pointer-events-none absolute top-1.5 left-1.5 w-8 h-8 text-[#CBD5E1]/50" />
              <CornerFiligree className="pointer-events-none absolute top-1.5 right-1.5 w-8 h-8 text-[#CBD5E1]/50 rotate-90" />
              <CornerFiligree className="pointer-events-none absolute bottom-1.5 left-1.5 w-8 h-8 text-[#CBD5E1]/50 -rotate-90" />
              <CornerFiligree className="pointer-events-none absolute bottom-1.5 right-1.5 w-8 h-8 text-[#CBD5E1]/50 rotate-180" />

              <div className="overflow-hidden border border-[#CBD5E1]/30 aspect-[3/4] relative bg-[#090504]">
                <img
                  src={everhart.portraitUrl}
                  alt={everhart.name}
                  className="w-full h-full object-cover object-top filter contrast-110"
                  onError={(e) => {
                    const fallback = `${import.meta.env.BASE_URL}images/knight_everhart_portrait.jpg`;
                    if (!e.currentTarget.dataset.fallbackApplied) {
                      e.currentTarget.dataset.fallbackApplied = 'true';
                      e.currentTarget.src = fallback;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0604] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="text-[10px] font-display uppercase tracking-[0.25em] text-[#CBD5E1] block">
                    Knight of the Blackthorn Oath
                  </span>
                  <p className="font-serif italic text-xs text-[#EAD4A6]">
                    “To ask nothing, to confess nothing, only to guard unto the end.”
                  </p>
                </div>
              </div>

              {/* Inscription & Seal */}
              <div className="mt-3 text-center space-y-1">
                <WaxSeal initials="D · E" variant="bronze" size="sm" className="mx-auto" />
                <p className="font-display text-sm tracking-wider uppercase text-[#EAD4A6] font-semibold">
                  Sir D. Everhart
                </p>
                <p className="font-serif text-xs text-[#B89F7D] italic">
                  Captain of the Inner Ward · Knight of the Oath · Born 1546
                </p>
              </div>
            </div>
          </div>

          {/* Biography & Attributes Column (Col 6-12) */}
          <div className="lg:col-span-7 space-y-5 parchment-dark p-6 sm:p-8 rounded-sm border border-[#CBD5E1]/40 shadow-xl">
            <div>
              <span className="text-xs font-display uppercase tracking-[0.2em] text-[#CBD5E1]">
                Dramatis Persona I · The Knight & Chronicler
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-[#EAD4A6] mt-0.5">
                Sir D. Everhart
              </h3>
              <p className="font-serif italic text-sm text-[#CDB896]">
                Sworn Defender of the Crown of Æverwick · Knight of the Blackthorn Oath
              </p>
            </div>

            {/* Core Overview (100–120 Words) */}
            <div className="space-y-4 text-xs sm:text-sm text-[#D8C7A8] leading-relaxed">
              <p className="font-serif">
                A veteran of maritime skirmishes against Channel raiders, Sir D. Everhart was inducted into the elite order of the Blackthorn Oath at age twenty. Chosen by King Edmund III for his incorruptible integrity, he was elevated to Captain of the Inner Ward. In secret, Everhart carried the unspoken weight of his devotion for Princess Celestine in solitary silence.
              </p>

              <div className="p-3 bg-[#18110D] border-l-2 border-[#CBD5E1] text-xs font-serif italic text-[#E5C287]">
                “A knight sworn to honour must bear his devotion in silence, asking neither return nor recognition. I will hold the keep until the tides take me.”
                <span className="block text-right text-[10px] text-[#A88B63] not-italic mt-1">— Letter B-075</span>
              </div>

              {/* Progressive Disclosure Button */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowEverhartDetails(!showEverhartDetails)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#140D0A] hover:bg-[#1E140F] text-[#CBD5E1] border border-[#CBD5E1]/30 hover:border-[#CBD5E1] text-xs font-display tracking-wider uppercase transition-colors cursor-pointer"
                >
                  <span>{showEverhartDetails ? 'Hide Dossier Details' : 'Explore Further: Armor, Treason & Fate'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#CBD5E1] transition-transform duration-200 ${
                      showEverhartDetails ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Expandable Deeper Lore */}
              {showEverhartDetails && (
                <div className="space-y-4 pt-2 border-t border-[#CBD5E1]/20 animate-fade-in">
                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#CBD5E1] mb-1">
                      Armor & Heraldic Device
                    </h4>
                    <p className="font-serif">
                      {everhart.appearance}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#CBD5E1] mb-1">
                      The Discovery of the Chancery Treason
                    </h4>
                    <p className="font-serif">
                      {everhart.characterArc}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#CBD5E1] mb-1">
                      Historical Fate & Legacy
                    </h4>
                    <p className="font-serif">
                      {everhart.historicalFate}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-[#C5A059]/25 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateToArchive && onNavigateToArchive('arch-b075')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#EAD4A6]" />
                  <span>Inspect Everhart Letter ARCHIVE B-075</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ManuscriptDivider className="w-56 h-5 mx-auto text-[#C5A059]/40" />

      {/* ====================================================================
          PERSONA II: PRINCESS CELESTINE THORNROSE
         ==================================================================== */}
      <section id="princess-celestine" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait Column (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-sm border-2 border-[#C5A059] p-3 bg-[#18110D] shadow-2xl">
              <CornerFiligree className="pointer-events-none absolute top-1.5 left-1.5 w-8 h-8 text-[#C5A059]/70" />
              <CornerFiligree className="pointer-events-none absolute top-1.5 right-1.5 w-8 h-8 text-[#C5A059]/70 rotate-90" />
              <CornerFiligree className="pointer-events-none absolute bottom-1.5 left-1.5 w-8 h-8 text-[#C5A059]/70 -rotate-90" />
              <CornerFiligree className="pointer-events-none absolute bottom-1.5 right-1.5 w-8 h-8 text-[#C5A059]/70 rotate-180" />

              <div className="overflow-hidden border border-[#C5A059]/40 aspect-[3/4] relative bg-[#090504]">
                <img
                  src={celestine.portraitUrl}
                  alt={celestine.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter contrast-105"
                  onError={(e) => {
                    const fallback = `${import.meta.env.BASE_URL}images/princess_celestine_portrait.jpg`;
                    if (!e.currentTarget.dataset.fallbackApplied) {
                      e.currentTarget.dataset.fallbackApplied = 'true';
                      e.currentTarget.src = fallback;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0604] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="text-[10px] font-display uppercase tracking-[0.25em] text-[#C5A059] block">
                    House of Thornrose
                  </span>
                  <p className="font-serif italic text-xs text-[#EAD4A6]">
                    “Untouched by the knight’s silent vow, surrounded by fading splendour.”
                  </p>
                </div>
              </div>

              {/* Inscription & Seal */}
              <div className="mt-3 text-center space-y-1">
                <WaxSeal initials="C · T" variant="crimson" size="sm" className="mx-auto" />
                <p className="font-display text-sm tracking-wider uppercase text-[#EAD4A6] font-semibold">
                  Princess Celestine Thornrose
                </p>
                <p className="font-serif text-xs text-[#B89F7D] italic">
                  Heiress Presumptive of Æverwick · Born 1553
                </p>
              </div>
            </div>
          </div>

          {/* Biography & Attributes Column (Col 6-12) */}
          <div className="lg:col-span-7 space-y-5 parchment-dark p-6 sm:p-8 rounded-sm border border-[#C5A059]/40 shadow-xl">
            <div>
              <span className="text-xs font-display uppercase tracking-[0.2em] text-[#C5A059]">
                Dramatis Persona II · The Contested Heiress
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-[#EAD4A6] mt-0.5">
                Princess Celestine Thornrose
              </h3>
              <p className="font-serif italic text-sm text-[#CDB896]">
                Sole daughter of King Edmund III · Lady of the Octagonal Solar
              </p>
            </div>

            {/* Core Overview (100–120 Words) */}
            <div className="space-y-4 text-xs sm:text-sm text-[#D8C7A8] leading-relaxed">
              <p className="font-serif">
                Reared within the isolated sea-cliffs of Blackthorn Keep, Princess Celestine was groomed from childhood to assume the sovereign mantle of Æverwick. Educated in French, Latin, hydrography, and maritime commerce, she held a keen political intellect that confounded the aging Council of Nine. When her father expired in October 1575, she found herself besieged not by invading foreign armada, but by the quiet treason of her own chancellors.
              </p>

              <div className="p-3 bg-[#1E1410] border-l-2 border-[#5C1D24] text-xs font-serif italic text-[#E5C287]">
                “I have watched the tide rise upon the Western Gate since my tenth year. My lords of the Council believe a woman’s hand cannot hold the rudder in a storm; they shall learn that a thorn strikes deeper than an iron bolt.”
              </div>

              {/* Progressive Disclosure Button */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowCelestineDetails(!showCelestineDetails)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#140D0A] hover:bg-[#1E140F] text-[#EAD4A6] border border-[#C5A059]/40 hover:border-[#C5A059] text-xs font-display tracking-wider uppercase transition-colors cursor-pointer"
                >
                  <span>{showCelestineDetails ? 'Hide Dossier Details' : 'Explore Further: Raiment, Statecraft & Fate'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 ${
                      showCelestineDetails ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Expandable Deeper Lore */}
              {showCelestineDetails && (
                <div className="space-y-4 pt-2 border-t border-[#C5A059]/20 animate-fade-in">
                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#C5A059] mb-1">
                      Court Appearance & Royal Raiment
                    </h4>
                    <p className="font-serif">
                      {celestine.appearance}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#C5A059] mb-1">
                      Personality & Statecraft
                    </h4>
                    <p className="font-serif">
                      {celestine.personality}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#C5A059] mb-1">
                      The Mystery of Her Fate
                    </h4>
                    <p className="font-serif">
                      {celestine.historicalFate}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-[#C5A059]/25 flex flex-wrap items-center justify-between gap-3">
                <span className="font-display text-[11px] text-[#C5A059] tracking-wider uppercase">
                  Heraldic Sigil: Silver Briar-Rose upon Crimson Velvet
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('the-leal-dynamic');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#EAD4A6] hover:underline cursor-pointer"
                >
                  <span>Explore Her Dynamic with Everhart</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ManuscriptDivider className="w-56 h-5 mx-auto text-[#C5A059]/40" />

      {/* ====================================================================
          PERSONA III: CHANCELLOR VAELRIC VOSS (THE CHANCELLOR)
         ==================================================================== */}
      <section id="chancellor-voss" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait Column (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-sm border-2 border-[#C5A059] p-3 bg-[#140D0A] shadow-2xl">
              <CornerFiligree className="pointer-events-none absolute top-1.5 left-1.5 w-8 h-8 text-[#C5A059]/70" />
              <CornerFiligree className="pointer-events-none absolute top-1.5 right-1.5 w-8 h-8 text-[#C5A059]/70 rotate-90" />
              <CornerFiligree className="pointer-events-none absolute bottom-1.5 left-1.5 w-8 h-8 text-[#C5A059]/70 -rotate-90" />
              <CornerFiligree className="pointer-events-none absolute bottom-1.5 right-1.5 w-8 h-8 text-[#C5A059]/70 rotate-180" />

              <div className="overflow-hidden border border-[#C5A059]/40 aspect-[3/4] relative bg-[#090504]">
                <img
                  src={voss.portraitUrl}
                  alt={voss.name}
                  className="w-full h-full object-cover object-top filter contrast-105"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallbackApplied) {
                      e.currentTarget.dataset.fallbackApplied = 'true';
                      e.currentTarget.src = vossPortraitFallback;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0604] via-transparent to-transparent opacity-75" />
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="text-[10px] font-display uppercase tracking-[0.25em] text-[#C5A059] block">
                    Keeper of the Chancery
                  </span>
                  <p className="font-serif italic text-xs text-[#EAD4A6]">
                    “Loyalty to the Throne itself, above all who would claim it.”
                  </p>
                </div>
              </div>

              {/* Inscription & Seal */}
              <div className="mt-3 text-center space-y-1">
                <WaxSeal initials="V · V" variant="bronze" size="sm" className="mx-auto" />
                <p className="font-display text-sm tracking-wider uppercase text-[#EAD4A6] font-semibold">
                  Chancellor Vaelric Voss
                </p>
                <p className="font-serif text-xs text-[#B89F7D] italic">
                  Chancellor of Æverwick · Age 25 · Master of Horsemanship & Archery
                </p>
              </div>
            </div>
          </div>

          {/* Biography & Attributes Column (Col 6-12) */}
          <div className="lg:col-span-7 space-y-5 parchment-dark p-6 sm:p-8 rounded-sm border border-[#C5A059]/40 shadow-xl">
            <div>
              <span className="text-xs font-display uppercase tracking-[0.2em] text-[#C5A059]">
                Dramatis Persona III · The Royal Chancellor & Statesman
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-[#EAD4A6] mt-0.5">
                Chancellor Vaelric Voss
              </h3>
              <p className="font-serif italic text-sm text-[#CDB896]">
                Chancellor of Æverwick · Decorated Warrior · Master of the Chancery
              </p>
            </div>

            {/* Core Overview */}
            <div className="space-y-4 text-xs sm:text-sm text-[#D8C7A8] leading-relaxed">
              <p className="font-serif">
                At only twenty-five years of age, Chancellor Vaelric Voss stands as one of the most formidable figures in Æverwick. Trained among the finest warriors of the realm, he distinguished himself early through peerless horsemanship and deadly archery. Through a close friend's connections, he also received rigorous military instruction from Arab warriors, absorbing Eastern tactical discipline and weaponcraft that set him apart from conventional court nobles.
              </p>

              <p className="font-serif">
                Vaelric entered the crucible of battle at seventeen fighting directly alongside King Edmund III. Through eight relentless years of warfare and service, he forged a reputation as a seasoned warrior and ruthlessly calculated statesman. Yet his loyalty belongs to the <strong className="text-[#EAD4A6] font-semibold">Throne itself, not necessarily the king who occupies it</strong>.
              </p>

              <div className="p-3 bg-[#18110D] border-l-2 border-[#C5A059] text-xs font-serif italic text-[#E5C287]">
                “The flesh of kings will wither and turn to dust, but the Silver Throne must endure forever. I serve the seat of power, not the hand that trembles upon it.”
                <span className="block text-right text-[10px] text-[#A88B63] not-italic mt-1">— Chancery Memorandum</span>
              </div>

              {/* Progressive Disclosure Button */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowVossDetails(!showVossDetails)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#140D0A] hover:bg-[#1E140F] text-[#EAD4A6] border border-[#C5A059]/40 hover:border-[#C5A059] text-xs font-display tracking-wider uppercase transition-colors cursor-pointer"
                >
                  <span>{showVossDetails ? 'Hide Dossier Details' : 'Explore Further: Ambition, Martial Disciplines & The Enigma'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 ${
                      showVossDetails ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Expandable Deeper Lore */}
              {showVossDetails && (
                <div className="space-y-4 pt-2 border-t border-[#C5A059]/20 animate-fade-in">
                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#C5A059] mb-1">
                      Known For & Martial Mastery
                    </h4>
                    <p className="font-serif">
                      {voss.knownFor}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#C5A059] mb-1">
                      Personality & The Secret Ambition
                    </h4>
                    <p className="font-serif">
                      {voss.personality}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#C5A059] mb-1">
                      Appearance & Chancellor's Bearing
                    </h4>
                    <p className="font-serif">
                      {voss.appearance}
                    </p>
                  </div>

                  <div className="p-3 bg-[#1A120E] border border-[#C5A059]/30 rounded-xs">
                    <h4 className="font-display uppercase tracking-wider text-xs text-[#C5A059] mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#EAD4A6]" />
                      <span>The 1575 Narrative Mystery</span>
                    </h4>
                    <p className="font-serif text-xs text-[#D8C7A8] italic leading-relaxed">
                      Did Chancellor Voss cause, prevent, or attempt to master the catastrophe that engulfed Æverwick? While history records his presence in the Chancery vaults on the night of the great fire, his ultimate allegiance, secret stratagems, and true role in the fate of the Crown remain deliberately unrevealed until the official release of the book.
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-[#C5A059]/25 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateToArchive && onNavigateToArchive('arch-a014')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1C140F] hover:bg-[#2A1D16] text-[#EAD4A6] hover:text-[#FFF3D6] border border-[#C5A059]/50 text-xs font-display uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Inspect Chancery Rolls & Decrees</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ManuscriptDivider className="w-56 h-5 mx-auto text-[#C5A059]/40" />

      {/* ====================================================================
          THE LEAL DYNAMIC (UNREQUITED LOVE & THE PHILOSOPHICAL BOND)
         ==================================================================== */}
      <section id="the-leal-dynamic" className="scroll-mt-24">
        <div className="parchment-dark p-6 sm:p-10 rounded-sm border-2 border-[#C5A059]/50 shadow-2xl space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-display uppercase tracking-[0.22em] text-[#C5A059]">
              The Core Romantic Paradox
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#EAD4A6]">
              UNREQUITED DEVOTION & THE BLACKTHORN OATH
            </h3>
            <p className="font-serif italic text-sm text-[#CDB896]">
              “She was the crown; he was the iron. One could not cross into the light of the other without destroying the order of the world.”
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* The Knight's Vigil */}
            <div className="bg-[#120C09]/90 border border-[#6B4E2E]/60 p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#CBD5E1]">
                <Shield className="w-4 h-4 text-[#CBD5E1]" />
                <h4 className="font-display text-sm uppercase tracking-wider text-[#EAD4A6]">
                  Sir D. Everhart's Unspoken Fealty
                </h4>
              </div>
              <p className="font-serif text-xs sm:text-sm text-[#D4C3A9] leading-relaxed">
                Everhart loved Celestine not with the vanity of courtly ambition, but with a reverence that accepted its own impossibility. He knew his knightly oath was to the Crown, and to confess a mortal love would place a personal stain upon the sacred trust given by Edmund III. He chose to swallow his confession, keeping solitary night vigils under her window without ever breaking his silence.
              </p>
            </div>

            {/* The Princess's Distance */}
            <div className="bg-[#120C09]/90 border border-[#6B4E2E]/60 p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#C5A059]">
                <Crown className="w-4 h-4 text-[#C5A059]" />
                <h4 className="font-display text-sm uppercase tracking-wider text-[#EAD4A6]">
                  Princess Celestine's Unawareness
                </h4>
              </div>
              <p className="font-serif text-xs sm:text-sm text-[#D4C3A9] leading-relaxed">
                Celestine did not reciprocate Everhart's love, because she was never permitted to know it. Reared in the cold, suspicious air of court diplomacy, she regarded Everhart as the finest soldier of her father’s realm—reliable, impassive, and incorruptible. Only when the Council betrayed her did she begin to sense that the shield between her and the English spears was held by something far deeper than chivalric duty.
              </p>
            </div>
          </div>

          {/* Literary Epigraph Connection */}
          <div className="p-4 bg-[#1E1410] border-l-4 border-[#C5A059] space-y-2 text-xs sm:text-sm">
            <span className="font-display uppercase tracking-widest text-xs text-[#C5A059] block">
              Archival Epigraph · The Leal Effect:
            </span>
            <p className="font-serif italic text-[#E5C287]">
              “The armor does not weep when struck by steel; it holds its shape until the knight is dead. So did he bear the love he could not feel return to him, in silence, unexpressed.”
            </p>
          </div>
        </div>
      </section>

      <ManuscriptDivider className="w-56 h-5 mx-auto text-[#C5A059]/40" />

      {/* ====================================================================
          THE COUNCIL OF NINE & SECONDARY FIGURES
         ==================================================================== */}
      <section id="the-council" className="scroll-mt-24 space-y-4">
        <div className="text-center space-y-1 mb-6">
          <span className="text-xs font-display uppercase tracking-[0.2em] text-[#C5A059]">
            The Ministerial Assembly & Scriptorium
          </span>
          <h3 className="font-display text-xl sm:text-2xl text-[#EAD4A6]">
            THE COUNCIL OF NINE & CHRONICLERS
          </h3>
          <p className="font-serif italic text-xs sm:text-sm text-[#A88B63] max-w-xl mx-auto">
            The governing peers, admirals, and scribes who witnessed the final days of the Thornrose dynasty.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowCouncilDetails(!showCouncilDetails)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A120E] hover:bg-[#251A14] text-[#EAD4A6] border border-[#C5A059]/40 text-xs font-display tracking-wider uppercase transition-colors cursor-pointer"
            >
              <span>{showCouncilDetails ? 'Hide Council Records' : 'Explore Further: Council & Scriptorium'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 ${
                  showCouncilDetails ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {showCouncilDetails && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in max-w-4xl mx-auto">
            {/* The Council of Nine Context */}
            <div className="parchment-dark p-6 rounded-sm border border-[#C5A059]/40 shadow-xl space-y-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-[#1F1713] text-[#EAD4A6] text-xs font-display border border-[#C5A059]/30">ASSEMBLY</span>
                <h3 className="font-display text-lg text-[#EAD4A6]">
                  The Council of Nine
                </h3>
              </div>
              <p className="text-xs font-serif italic text-[#A88B63]">The Noble, Maritime & Judicial Oligarchy</p>
              <p className="text-xs font-serif text-[#D4C3A9] leading-relaxed">
                Composed of four hereditary barons, three senior sea-captains, the Abbot of Lealwood, and the Lord Chancellor. When King Edmund III passed in 1575, the Council became the battleground for conflicting visions of the island's future.
              </p>
              <div className="pt-2 border-t border-[#6B4E2E]/30 text-[11px] font-serif text-[#C5A059]">
                Historical Status: Dissolved following the crisis of November 1575.
              </div>
            </div>

            {/* Abbot Jerome */}
            <div className="parchment-dark p-6 rounded-sm border border-[#C5A059]/40 shadow-xl space-y-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-[#1F1713] text-[#EAD4A6] text-xs font-display border border-[#C5A059]/30">CHRONICLER</span>
                <h3 className="font-display text-lg text-[#EAD4A6]">
                  {MAIN_CHARACTERS.jerome.name}
                </h3>
              </div>
              <p className="text-xs font-serif italic text-[#A88B63]">{MAIN_CHARACTERS.jerome.title}</p>
              <p className="text-xs font-serif text-[#D4C3A9] leading-relaxed">
                {MAIN_CHARACTERS.jerome.motivation}
              </p>
              <div className="pt-2 border-t border-[#6B4E2E]/30 text-[11px] font-serif text-[#C5A059]">
                Historical Fate: {MAIN_CHARACTERS.jerome.fate}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
