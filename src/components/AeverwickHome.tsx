import React, { useState } from 'react';
import {
  Crown,
  Users,
  Scroll,
  Shield,
  Anchor,
  Church,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Flame,
  ArrowRight,
  Compass,
  Clock,
  FileQuestion,
  Feather,
  Image as ImageIcon,
  ExternalLink,
} from 'lucide-react';
import { KINGDOM_IDENTITY, LITERARY_LAUNCH_FRAMEWORK } from '../data/aeverwick';
import { RoyalEmblem } from './RoyalEmblem';
import { ManuscriptDivider, CornerFiligree, WaxSeal } from './OrnamentalSVGs';

interface AeverwickHomeProps {
  onNavigateSection?: (section: any) => void;
}

export const AeverwickHome: React.FC<AeverwickHomeProps> = ({
  onNavigateSection,
}) => {
  const [showInstitutions, setShowInstitutions] = useState(false);

  const institutionIcons: Record<string, React.ReactNode> = {
    'The Crown': <Crown className="w-5 h-5 text-[#EAD4A6]" />,
    'The Council of Nine': <Users className="w-5 h-5 text-[#CBD5E1]" />,
    'The Royal Chancery': <Scroll className="w-5 h-5 text-[#C5A059]" />,
    'The Merchant Guild of Greyhaven': <Anchor className="w-5 h-5 text-[#7DD3FC]" />,
    'The Abbey of Lealwood': <Church className="w-5 h-5 text-[#86EFAC]" />,
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-16">
      {/* ====================================================================
          HERO SECTION: LITERARY ARCHIVE & KINGDOM INTRODUCTION
         ==================================================================== */}
      <section className="relative text-center space-y-6 pt-2 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest shadow-md">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-[#EAD4A6] shrink-0"
            aria-hidden="true"
          >
            <path
              d="M3 5.5C3 4.67 3.67 4 4.5 4H10C11.1 4 12 4.9 12 6V19.5C11.2 18.8 10.1 18.5 9 18.5H4.5C3.67 18.5 3 17.83 3 17V5.5Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M21 5.5C21 4.67 20.33 4 19.5 4H14C12.9 4 12 4.9 12 6V19.5C12.8 18.8 13.9 18.5 15 18.5H19.5C20.33 18.5 21 17.83 21 17V5.5Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 8.5H9.5M6.5 11.5H9.5M14.5 8.5H17.5M14.5 11.5H17.5"
              stroke="#C5A059"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="18.5" r="2.2" fill="#5C1D24" stroke="#C5A059" strokeWidth="1" />
          </svg>
          <span>Anno Domini 1189 – 1575 · The Literary Archive of DIWAN BY DAANISH</span>
        </div>

        {/* The Official Royal Emblem of Æverwick */}
        <RoyalEmblem size="hero" showMotto={false} variant="shield" className="my-2" />

        <div className="space-y-2 max-w-3xl mx-auto">
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[0.14em] text-[#EAD4A6] leading-tight">
            THE LOST KINGDOM OF ÆVERWICK
          </h1>
          <p className="font-display text-xs sm:text-base tracking-[0.25em] uppercase text-[#C5A059]">
            A Curse in 1575 · Diwan by Daanish
          </p>
          <div className="w-32 h-px bg-[#C5A059]/50 mx-auto my-3" />
          <blockquote className="font-serif italic text-lg sm:text-2xl text-[#F5E6CC] max-w-2xl mx-auto leading-relaxed">
            “What the tide conceals, time shall inherit.”
          </blockquote>
          <p className="text-xs font-serif italic text-[#A88B63] tracking-widest">
            Quod aestus occultat, tempus hereditabit.
          </p>
        </div>

        {/* Compelling Literary Archive & Universe Introduction */}
        <p className="font-serif text-sm sm:text-base text-[#D4C3A9] max-w-3xl mx-auto leading-relaxed px-2">
          Welcome to the literary archive of DIWAN BY DAANISH. Grounded in the maritime atmosphere of sixteenth-century Britain, Æverwick was a sovereign island realm south of Dorset whose four centuries of independence vanished in the succession crisis of October 1575. Step inside this threshold to discover the fictional universe, its historical chronicles, the untold vigil of Sir D. Everhart and Princess Celestine Thornrose, and the creative vision behind the ink.
        </p>

        {/* PRIMARY ARCHIVAL NAVIGATION ACTION BAR */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigateSection && onNavigateSection('chronicles')}
            className="group inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] shadow-xl text-xs sm:text-sm font-display uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#E5C287] transition-transform duration-200 group-hover:scale-110" />
            <span>Enter The Chronicles (1575)</span>
            <ArrowRight className="w-4 h-4 text-[#C5A059] transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection && onNavigateSection('about')}
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 bg-[#140D0A] hover:bg-[#1F140F] text-[#EAD4A6] hover:text-[#FFF3D6] border border-[#C5A059]/50 hover:border-[#C5A059] text-xs sm:text-sm font-display uppercase tracking-widest transition-colors cursor-pointer"
          >
            <Scroll className="w-4 h-4 text-[#C5A059]" />
            <span>About the Archive</span>
          </button>
        </div>
      </section>

      {/* ====================================================================
          FEATURED CHRONICLE & EPIGRAPH TEASER CARD
         ==================================================================== */}
      <section className="parchment-light rounded-sm border-2 border-[#7A5B37] p-6 sm:p-8 shadow-2xl relative text-[#1F150E] max-w-4xl mx-auto">
        <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-8 h-8 text-[#7A5B37]/60" />
        <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-8 h-8 text-[#7A5B37]/60 rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-8 h-8 text-[#7A5B37]/60 -rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 w-8 h-8 text-[#7A5B37]/60 rotate-180" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 text-[10px] font-display uppercase tracking-[0.25em] text-[#5C1D24] font-semibold">
              <WaxSeal initials="1575" variant="crimson" size="sm" />
              <span>Featured Chronicle · The Knight & The Princess</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1F150E]">
              A Curse in 1575 – The Leal Effect
            </h2>

            <blockquote className="font-serif italic text-sm sm:text-base text-[#3A2416] leading-relaxed border-l-2 border-[#7A5B37]/40 pl-3">
              “Thus began the Confessions of Sir D. Everhart and the Tale of Princess Celestine Thornrose — a quiet vigil of honour, unspoken devotion, and a kingdom caught between memory and flame.”
            </blockquote>

            <p className="font-serif text-xs text-[#5C4328]">
              Discover the story, premise, and characters inside the archive — and follow @diwanbydaanish on Instagram for selected poetic excerpts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={() => onNavigateSection && onNavigateSection('chronicles')}
              className="px-5 py-2.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#7A5B37] text-xs font-display uppercase tracking-widest font-semibold transition-colors cursor-pointer text-center"
            >
              Read Story Premise
            </button>
            <a
              href={LITERARY_LAUNCH_FRAMEWORK.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#E6D7BD] hover:bg-[#DBC9AC] text-[#1F150E] border border-[#7A5B37]/60 text-xs font-display uppercase tracking-widest transition-colors text-center"
            >
              <span>@diwanbydaanish</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          THE THREE REALMS: EXPANDABLE ARCHIVAL DIRECTORY
         ==================================================================== */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-display uppercase tracking-[0.25em] text-[#C5A059]">
            Archival Directory
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#EAD4A6]">
            EXPLORE THE LITERARY UNIVERSE
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#A88B63] max-w-xl mx-auto leading-relaxed">
            Three interconnected chambers preserving the literary vision, sovereign history, and atmospheric imagery of DIWAN BY DAANISH.
          </p>
          <ManuscriptDivider className="w-40 h-4 mx-auto text-[#C5A059]/60" />
        </div>

        {/* 3 Interactive Realm Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CATEGORY 1: DISCOVER THE ARCHIVE */}
          <div className="bg-[#120C09]/95 border border-[#C5A059]/40 rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-xl hover:border-[#C5A059]/80 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-[#1C130E] border border-[#C5A059]/40 rounded-xs">
                    <BookOpen className="w-4 h-4 text-[#E5C287]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#9E8566] block">
                      Chamber I
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#EAD4A6] tracking-wider uppercase">
                      DISCOVER
                    </h3>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-[#4A151B] text-[#F5E6CC] border border-[#C5A059]/40 rounded-xs">
                  Identity & Story
                </span>
              </div>

              <p className="font-serif text-xs text-[#D4C3A9] leading-relaxed">
                Step inside the purpose and voice of DIWAN BY DAANISH. Explore our literary philosophy, read the historical premise of A Curse in 1575 – The Leal Effect, and enter Behind the Quill to discover the inspirations, solitude, and craft guiding Daanish’s writing.
              </p>

              {/* Section links */}
              <div className="space-y-1.5 pt-1">
                {[
                  { id: 'about', label: 'About the Archive', icon: <Scroll className="w-3.5 h-3.5 text-[#E5C287]" /> },
                  { id: 'chronicles', label: 'The Chronicles', icon: <BookOpen className="w-3.5 h-3.5 text-[#D9B671]" /> },
                  { id: 'poet', label: 'Behind the Quill', icon: <Feather className="w-3.5 h-3.5 text-[#C5A059]" /> },
                  { id: 'instagram', label: '@diwanbydaanish Portal', icon: <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigateSection && onNavigateSection(item.id)}
                    className="w-full text-left p-2 bg-[#1A120E] hover:bg-[#251A14] border border-[#6B4E2E]/30 hover:border-[#C5A059]/60 rounded-xs transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2 text-xs font-display tracking-wider text-[#EAD4A6] group-hover:text-[#FFF3D6]">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#8F775A] group-hover:text-[#C5A059] group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateSection && onNavigateSection('chronicles')}
              className="w-full py-2.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-widest font-semibold transition-colors cursor-pointer text-center"
            >
              Explore The Chronicles
            </button>
          </div>

          {/* CATEGORY 2: THE LITERARY UNIVERSE */}
          <div className="bg-[#120C09]/95 border border-[#C5A059]/40 rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-xl hover:border-[#C5A059]/80 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-[#1C130E] border border-[#C5A059]/40 rounded-xs">
                    <Compass className="w-4 h-4 text-[#7DD3FC]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#9E8566] block">
                      Chamber II
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#EAD4A6] tracking-wider uppercase">
                      THE REALM
                    </h3>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-[#1F140F] text-[#EAD4A6] border border-[#C5A059]/40 rounded-xs">
                  Worldbuilding
                </span>
              </div>

              <p className="font-serif text-xs text-[#D4C3A9] leading-relaxed">
                Discover the lost island kingdom of Æverwick. Grounded in sixteenth-century maritime geography south of Dorset, its cliffs cradled four centuries of Thornrose sovereignty. Explore the interactive map, inspect the dossiers of Everhart, Celestine, and Chancellor Voss, and uncover The Leal Effect.
              </p>

              {/* Section links */}
              <div className="space-y-1.5 pt-1">
                {[
                  { id: 'realm', label: 'The Realm Map', icon: <Compass className="w-3.5 h-3.5 text-[#7DD3FC]" /> },
                  { id: 'characters', label: 'Character Archive', icon: <Users className="w-3.5 h-3.5 text-[#CBD5E1]" /> },
                  { id: 'bloodline', label: 'House of Thornrose', icon: <Crown className="w-3.5 h-3.5 text-[#EAD4A6]" /> },
                  { id: 'leal-effect', label: 'The Leal Effect', icon: <Shield className="w-3.5 h-3.5 text-[#E5C287]" /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigateSection && onNavigateSection(item.id)}
                    className="w-full text-left p-2 bg-[#1A120E] hover:bg-[#251A14] border border-[#6B4E2E]/30 hover:border-[#C5A059]/60 rounded-xs transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2 text-xs font-display tracking-wider text-[#EAD4A6] group-hover:text-[#FFF3D6]">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#8F775A] group-hover:text-[#C5A059] group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateSection && onNavigateSection('characters')}
              className="w-full py-2.5 bg-[#1C140F] hover:bg-[#2A1D16] text-[#EAD4A6] hover:text-[#FFF3D6] border border-[#C5A059]/50 hover:border-[#C5A059] text-xs font-display uppercase tracking-widest font-semibold transition-colors cursor-pointer text-center"
            >
              Inspect Character Archive
            </button>
          </div>

          {/* CATEGORY 3: THE HIDDEN ARCHIVE & GALLERY */}
          <div className="bg-[#120C09]/95 border border-[#C5A059]/40 rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-xl hover:border-[#C5A059]/80 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-[#1C130E] border border-[#C5A059]/40 rounded-xs">
                    <Scroll className="w-4 h-4 text-[#C5A059]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#9E8566] block">
                      Chamber III
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#EAD4A6] tracking-wider uppercase">
                      THE HIDDEN ARCHIVE
                    </h3>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-[#1F140F] text-[#EAD4A6] border border-[#C5A059]/40 rounded-xs">
                  Gallery & Lore
                </span>
              </div>

              <p className="font-serif text-xs text-[#D4C3A9] leading-relaxed">
                Inspect the visual plates, portraits, historical decrees, and unsolved inquiries of Æverwick. From the foundational 1189 charter to watermarked hydrographic maps and Chancery rolls, these records preserve four centuries of shrouded history.
              </p>

              {/* Section links */}
              <div className="space-y-1.5 pt-1">
                {[
                  { id: 'gallery', label: 'Archival Gallery', icon: <ImageIcon className="w-3.5 h-3.5 text-[#E5C287]" /> },
                  { id: 'the-fall', label: 'The Fall (1575)', icon: <Flame className="w-3.5 h-3.5 text-[#F87171]" /> },
                  { id: 'timeline', label: 'Historical Timeline', icon: <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> },
                  { id: 'unresolved', label: 'Archival Mysteries', icon: <FileQuestion className="w-3.5 h-3.5 text-[#CBD5E1]" /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigateSection && onNavigateSection(item.id)}
                    className="w-full text-left p-2 bg-[#1A120E] hover:bg-[#251A14] border border-[#6B4E2E]/30 hover:border-[#C5A059]/60 rounded-xs transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2 text-xs font-display tracking-wider text-[#EAD4A6] group-hover:text-[#FFF3D6]">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#8F775A] group-hover:text-[#C5A059] group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateSection && onNavigateSection('gallery')}
              className="w-full py-2.5 bg-[#1C140F] hover:bg-[#2A1D16] text-[#EAD4A6] hover:text-[#FFF3D6] border border-[#C5A059]/50 hover:border-[#C5A059] text-xs font-display uppercase tracking-widest font-semibold transition-colors cursor-pointer text-center"
            >
              Open Archival Gallery
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================================
          THE FIVE PILLARS / INSTITUTIONS (With Progressive Disclosure)
         ==================================================================== */}
      <section className="parchment-dark p-6 sm:p-10 rounded-sm border-2 border-[#C5A059]/40 shadow-2xl space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-display uppercase tracking-[0.25em] text-[#C5A059]">
            The Political Architecture
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#EAD4A6]">
            INSTITUTIONS OF THE REALM
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#A88B63] max-w-xl mx-auto leading-relaxed">
            The sovereign framework that governed four hundred years of maritime neutrality in the Western English Channel.
          </p>
          <ManuscriptDivider className="w-40 h-4 mx-auto text-[#C5A059]/60" />
        </div>

        {/* Compelling Lore Summary */}
        <p className="font-serif text-xs sm:text-sm text-[#CDB896] max-w-3xl mx-auto text-center leading-relaxed">
          The stability of Æverwick rested upon a delicate equilibrium between the sovereign Crown of Thornrose, the judicial oversight of the Council of Nine, the maritime wealth of Greyhaven’s Merchant Guild, and the scholarly sanctity of the Abbey of Lealwood. Bound by the Blackthorn Charter of 1189, these five pillars sustained island independence through the Hundred Years' War and the Wars of the Roses until 1575.
        </p>

        {/* Explore Further Toggle Button */}
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowInstitutions(!showInstitutions)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A120E] hover:bg-[#251A14] text-[#EAD4A6] border border-[#C5A059]/40 hover:border-[#C5A059] text-xs font-display tracking-widest uppercase transition-colors cursor-pointer"
          >
            <span>{showInstitutions ? 'Hide Institutional Dossiers' : 'Explore Further: The Five Pillars'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 ${
                showInstitutions ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Expandable Grid of Pillars */}
        {showInstitutions && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4 animate-fade-in">
            {KINGDOM_IDENTITY.institutions.map((inst, idx) => (
              <div
                key={idx}
                className="p-5 bg-[#140D0A]/90 border border-[#6B4E2E]/60 rounded-xs space-y-3 relative group hover:border-[#C5A059]/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#1F140F] border border-[#C5A059]/30 rounded-xs">
                    {institutionIcons[inst.name] || <Shield className="w-5 h-5 text-[#C5A059]" />}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#9E8566] block">
                      Pillar 0{idx + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#EAD4A6]">
                      {inst.name}
                    </h3>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-serif italic text-[#C5A059] block mb-1">
                    {inst.role}
                  </span>
                  <p className="font-serif text-xs text-[#CDB896] leading-relaxed">
                    {inst.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ====================================================================
          INSTAGRAM PORTAL & ARCHIVAL INVITATION
         ==================================================================== */}
      <section className="parchment-light rounded-sm border-2 border-[#7A5B37] p-6 sm:p-10 shadow-2xl relative text-[#1F150E]">
        <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-10 h-10 text-[#7A5B37]/50" />
        <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-10 h-10 text-[#7A5B37]/50 rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-10 h-10 text-[#7A5B37]/50 -rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 w-10 h-10 text-[#7A5B37]/50 rotate-180" />

        <div className="max-w-3xl mx-auto text-center space-y-4">
          <WaxSeal initials="1575" variant="crimson" size="sm" className="mx-auto" />
          <p className="text-[11px] font-display uppercase tracking-[0.28em] text-[#5C1D24] font-semibold">
            Diwan by Daanish · Official Instagram Portal
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#1F150E]">
            FOLLOW @diwanbydaanish ON INSTAGRAM
          </h2>
          <ManuscriptDivider className="w-40 h-5 mx-auto text-[#7A5B37]" />
          <blockquote className="font-serif italic text-base sm:text-lg text-[#2D1E13] leading-relaxed">
            “Whoever finds this book in after-years—turn gently every dry and brittle leaf; for what appears to you as faded smears was once a living testament of grief.”
          </blockquote>
          <p className="font-serif text-xs sm:text-sm text-[#4A3322] max-w-xl mx-auto leading-relaxed">
            This archive introduces the world of Æverwick, its characters, and its chronicles. For poetic excerpts, selected lines, literary updates, and new publications, follow <strong className="text-[#5C1D24]">@diwanbydaanish</strong>.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LITERARY_LAUNCH_FRAMEWORK.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#7A5B37] text-xs font-display uppercase tracking-widest font-semibold transition-colors"
            >
              <span>Follow @diwanbydaanish</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onNavigateSection && onNavigateSection('gallery')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#E6D7BD] hover:bg-[#DBC9AC] text-[#1F150E] border border-[#7A5B37]/60 text-xs font-display uppercase tracking-widest transition-colors cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Open Gallery</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
