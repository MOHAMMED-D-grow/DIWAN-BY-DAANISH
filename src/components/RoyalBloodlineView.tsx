import React, { useState } from 'react';
import {
  Crown,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';
import { MONARCHS_TIMELINE } from '../data/aeverwick';
import { ManuscriptDivider, CornerFiligree, ChapterWoodcut } from './OrnamentalSVGs';

interface RoyalBloodlineViewProps {
  onSelectMonarch?: (monarchId: string) => void;
  onNavigateToArchive?: (archiveId: string) => void;
  onNavigateToCharacter?: (characterId: string) => void;
}

export const RoyalBloodlineView: React.FC<RoyalBloodlineViewProps> = ({
  onNavigateToCharacter,
}) => {
  const [selectedMonarchId, setSelectedMonarchId] = useState<string>('edmund-iii');
  const [viewMode, setViewMode] = useState<'timeline' | 'genealogy' | 'crisis'>('genealogy');

  const selectedMonarch =
    MONARCHS_TIMELINE.find((m) => m.id === selectedMonarchId) ||
    MONARCHS_TIMELINE[MONARCHS_TIMELINE.length - 1];

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Crown className="w-3.5 h-3.5" />
          <span>The Crown of Æverwick · 1189–1575</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-[#EAD4A6] tracking-wide">
          THE ROYAL HOUSE OF THORNROSE
        </h2>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] max-w-2xl mx-auto leading-relaxed">
          Eight generations of sovereign rulers who held the western Channel against foreign empires, bound by the Blackthorn Oath and the Great Roll of Bloodline.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* View Switcher Tabs */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex flex-wrap justify-center gap-1 p-1 bg-[#120C09] border border-[#C5A059]/30 rounded-sm">
          <button
            type="button"
            onClick={() => setViewMode('genealogy')}
            className={`px-4 py-1.5 text-xs font-display tracking-widest uppercase transition-colors cursor-pointer ${
              viewMode === 'genealogy'
                ? 'bg-[#4A151B] text-[#F5E6CC] border border-[#C5A059]/60 shadow-sm'
                : 'text-[#B89F7D] hover:text-[#EAD4A6]'
            }`}
          >
            Dynastic Family Tree
          </button>
          <button
            type="button"
            onClick={() => setViewMode('timeline')}
            className={`px-4 py-1.5 text-xs font-display tracking-widest uppercase transition-colors cursor-pointer ${
              viewMode === 'timeline'
                ? 'bg-[#4A151B] text-[#F5E6CC] border border-[#C5A059]/60 shadow-sm'
                : 'text-[#B89F7D] hover:text-[#EAD4A6]'
            }`}
          >
            Chronological Reigns
          </button>
          <button
            type="button"
            onClick={() => setViewMode('crisis')}
            className={`px-4 py-1.5 text-xs font-display tracking-widest uppercase transition-colors cursor-pointer ${
              viewMode === 'crisis'
                ? 'bg-[#4A151B] text-[#F5E6CC] border border-[#C5A059]/60 shadow-sm'
                : 'text-[#B89F7D] hover:text-[#EAD4A6]'
            }`}
          >
            The 1575 Succession Crisis
          </button>
        </div>
      </div>

      {/* ====================================================================
          TAB 1: DYNASTIC FAMILY TREE & MONARCH CARD
         ==================================================================== */}
      {viewMode === 'genealogy' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Tree Columns (Col 1-7) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#C5A059]/20 text-xs text-[#B89F7D]">
              <span className="font-display tracking-wider uppercase">Unbroken Royal Lineage</span>
              <span>Click any monarch to inspect records</span>
            </div>

            <div className="space-y-3 relative before:absolute before:top-4 before:bottom-4 before:left-5 before:w-0.5 before:bg-[#C5A059]/30">
              {MONARCHS_TIMELINE.map((monarch, index) => {
                const isSelected = monarch.id === selectedMonarchId;
                const isFounder = index === 0;
                const isLast = index === MONARCHS_TIMELINE.length - 1;

                return (
                  <div
                    key={monarch.id}
                    onClick={() => setSelectedMonarchId(monarch.id)}
                    className={`relative ml-10 p-4 rounded-sm border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#2A1612] border-[#C5A059] shadow-xl text-[#F5E6CC]'
                        : 'bg-[#140D0A]/90 border-[#6B4E2E]/50 hover:border-[#C5A059]/60 text-[#C2AB8A]'
                    }`}
                  >
                    {/* Genealogical Node Pin on vertical line */}
                    <div
                      className={`absolute -left-10 top-5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#C5A059] border-[#5C1D24] text-[#140D0A]'
                          : 'bg-[#18110D] border-[#C5A059]/50 text-[#C5A059]'
                      }`}
                    >
                      <Crown className="w-2.5 h-2.5" />
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-display uppercase tracking-widest text-[#C5A059]">
                            Generation {index + 1} · {monarch.epithet}
                          </span>
                          {isFounder && (
                            <span className="px-1.5 py-0.5 bg-[#5C1D24] text-[#F5E6CC] text-[9px] uppercase font-display border border-[#C5A059]/40">
                              Founding Sovereign
                            </span>
                          )}
                          {isLast && (
                            <span className="px-1.5 py-0.5 bg-[#3B1216] text-[#FCA5A5] text-[9px] uppercase font-display border border-[#FCA5A5]/40">
                              The 1575 Monarch
                            </span>
                          )}
                        </div>
                        <h4 className="font-display text-base font-semibold text-[#EAD4A6]">
                          {monarch.name}
                        </h4>
                      </div>

                      <div className="text-right">
                        <span className="font-mono text-xs text-[#E5C287] block font-semibold">
                          {monarch.reignStart} – {monarch.reignEnd}
                        </span>
                        <span className="text-[11px] text-[#A88B63] italic font-serif">
                          Reign of {monarch.reignEnd - monarch.reignStart} years
                        </span>
                      </div>
                    </div>

                    <p className="text-xs font-serif text-[#D4C3A9] mt-2 line-clamp-2">
                      {monarch.biography}
                    </p>

                    <div className="mt-2.5 flex items-center gap-4 text-[11px] text-[#A88B63] pt-2 border-t border-[#6B4E2E]/30">
                      <span>Consort: <strong className="text-[#C5A059]">{monarch.consort}</strong></span>
                      <span>Issue: <strong className="text-[#D8C7A8]">{monarch.issue.join(', ')}</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Detailed Sovereign Dossier (Col 8-12) */}
          <div className="lg:col-span-5 parchment-light rounded-sm border-2 border-[#7A5B37] p-6 shadow-2xl relative">
            <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-8 h-8 text-[#7A5B37]/50 rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-8 h-8 text-[#7A5B37]/50 -rotate-90" />

            <div className="space-y-4">
              <div className="text-center pb-3 border-b border-[#7A5B37]/35">
                <p className="text-[10px] font-display uppercase tracking-[0.22em] text-[#5C4328]">
                  Imperial Archival Record · Roll A-014
                </p>
                <h3 className="font-display text-xl font-bold text-[#1F150E] mt-1">
                  {selectedMonarch.regnalTitle}
                </h3>
                <p className="font-mono text-xs font-bold text-[#5C1D24]">
                  {selectedMonarch.reignStart} – {selectedMonarch.reignEnd} A.D.
                </p>
              </div>

              {/* Royal Seal & Heraldry Device */}
              <div className="p-3 bg-[#E4D5BC] border border-[#7A5B37]/40 rounded-xs flex items-center gap-3">
                <ChapterWoodcut type="crown" className="w-12 h-12 text-[#5C1D24] shrink-0" />
                <div className="text-xs">
                  <span className="font-display uppercase tracking-wider text-[10px] text-[#5C4328] block">
                    Royal Signet & Device
                  </span>
                  <p className="font-serif italic text-[#2E1E12]">{selectedMonarch.signetDescription}</p>
                </div>
              </div>

              {/* Biography */}
              <div className="space-y-1.5 text-xs text-[#2A1D13] leading-relaxed">
                <span className="font-display font-semibold text-[11px] text-[#5C1D24] uppercase tracking-wider block">
                  Reign Chronicle
                </span>
                <p className="font-serif text-sm">{selectedMonarch.biography}</p>
              </div>

              {/* Succession Law Reforms */}
              <div className="space-y-1.5 pt-2 border-t border-[#7A5B37]/25 text-xs">
                <span className="font-display font-semibold text-[11px] text-[#5C1D24] uppercase tracking-wider block">
                  Succession Law & Royal Edicts
                </span>
                <p className="font-serif text-[#3D2B1C] italic bg-[#EAE0CD] p-2 border-l-2 border-[#5C1D24]">
                  {selectedMonarch.successionLawNotes}
                </p>
              </div>

              {/* Major Key Events */}
              <div className="space-y-1.5 pt-2 border-t border-[#7A5B37]/25 text-xs">
                <span className="font-display font-semibold text-[11px] text-[#5C1D24] uppercase tracking-wider block">
                  Major Historical Deeds
                </span>
                <ul className="space-y-1.5 list-disc list-inside text-[#3D2B1C] font-serif">
                  {selectedMonarch.keyEvents.map((evt, idx) => (
                    <li key={idx} className="leading-snug">{evt}</li>
                  ))}
                </ul>
              </div>

              {/* Heraldic Modification */}
              <div className="pt-2 border-t border-[#7A5B37]/25 text-xs text-[#523A24]">
                <span className="font-display uppercase tracking-wider text-[10px] text-[#5C4328] block">
                  Heraldic Distinction
                </span>
                <p className="font-serif italic">{selectedMonarch.heraldicNote}</p>
              </div>

              {/* Call to action if Edmund III */}
              {selectedMonarch.id === 'edmund-iii' && (
                <div className="pt-3 border-t border-[#7A5B37]/40 text-center">
                  <button
                    type="button"
                    onClick={() => setViewMode('crisis')}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-[#EAD4A6]" />
                    <span>Investigate the 1575 Succession Crisis</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TAB 2: CHRONOLOGICAL REIGNS TABLE
         ==================================================================== */}
      {viewMode === 'timeline' && (
        <div className="bg-[#140D0A] border border-[#6B4E2E]/60 rounded-sm p-4 sm:p-6 shadow-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b-2 border-[#C5A059]/40 text-[#C5A059] font-display uppercase tracking-wider text-[11px]">
                <th className="py-3 px-3">Sovereign</th>
                <th className="py-3 px-3">Reign</th>
                <th className="py-3 px-3">Duration</th>
                <th className="py-3 px-3">Consort</th>
                <th className="py-3 px-3">Primary Successor</th>
                <th className="py-3 px-3">Historic Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#6B4E2E]/30 text-[#D4C3A9]">
              {MONARCHS_TIMELINE.map((m) => (
                <tr
                  key={m.id}
                  onClick={() => {
                    setSelectedMonarchId(m.id);
                    setViewMode('genealogy');
                  }}
                  className="hover:bg-[#261510] transition-colors cursor-pointer"
                >
                  <td className="py-3 px-3 font-display font-semibold text-[#EAD4A6] whitespace-nowrap">
                    {m.name}
                    <span className="block text-[10px] text-[#A88B63] font-serif italic">
                      {m.epithet}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-[#E5C287] whitespace-nowrap">
                    {m.reignStart} – {m.reignEnd}
                  </td>
                  <td className="py-3 px-3 text-[#A88B63]">
                    {m.reignEnd - m.reignStart} years
                  </td>
                  <td className="py-3 px-3 font-serif italic">{m.consort}</td>
                  <td className="py-3 px-3 font-serif">{m.issue[0] || 'Contested'}</td>
                  <td className="py-3 px-3 font-serif max-w-xs truncate">{m.keyEvents[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ====================================================================
          TAB 3: THE 1575 SUCCESSION CRISIS
         ==================================================================== */}
      {viewMode === 'crisis' && (
        <div className="space-y-6">
          {/* Central Drama Card */}
          <div className="parchment-dark p-6 sm:p-8 rounded-sm border-2 border-[#C5A059]/50 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-[#5C1D24] text-[#F5E6CC] border border-[#C5A059]">
                <AlertTriangle className="w-5 h-5 text-[#EAD4A6]" />
              </span>
              <div>
                <span className="text-[10px] font-display uppercase tracking-[0.2em] text-[#C5A059]">
                  Historical Inquest
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-[#EAD4A6]">
                  THE SUCCESSION CRISIS OF OCTOBER–NOVEMBER 1575
                </h3>
              </div>
            </div>

            <p className="font-serif text-sm sm:text-base text-[#D8C7A8] leading-relaxed">
              When King Edmund III died on October 14, 1575, at the extraordinary age of ninety-four, he was survived solely by his 22-year-old daughter, <strong className="text-[#EAD4A6]">Princess Celestine Thornrose</strong>. In accordance with the 13th-century <em>Corpus Æverwici</em> enacted by Queen Maerwynn I, female primogeniture was the undisputed law of the land.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Celestine's Right */}
              <div className="bg-[#120C09]/90 border border-[#C5A059]/40 p-4 space-y-2">
                <h4 className="font-display text-xs uppercase tracking-wider text-[#A3E635] flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#A3E635]" />
                  <span>The Lawful Claim (Princess Celestine)</span>
                </h4>
                <ul className="text-xs font-serif text-[#CDB896] space-y-1.5 list-disc list-inside">
                  <li>Direct legitimate issue of King Edmund III.</li>
                  <li>Queen Maerwynn I precedent (1256) confirming female succession.</li>
                  <li>The True Deathbed Will of Edmund III (burned fragment ARCHIVE G-103) naming Celestine sole sovereign.</li>
                  <li>Sworn protection of Sir D. Everhart and the Knights of the Blackthorn Oath.</li>
                </ul>
              </div>

              {/* The Disputed Succession & Chancery Position */}
              <div className="bg-[#120C09]/90 border border-[#7A5B37] p-4 space-y-2">
                <h4 className="font-display text-xs uppercase tracking-wider text-[#EAD4A6] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-[#C5A059]" />
                  <span>The Chancery Stance & Succession Ambiguity</span>
                </h4>
                <ul className="text-xs font-serif text-[#CDB896] space-y-1.5 list-disc list-inside">
                  <li>Ancient precedents invoked regarding council confirmation during wartime threats.</li>
                  <li>Disputed lineage notations discovered on the Great Roll of Bloodline (ARCHIVE A-014).</li>
                  <li>Diplomatic pressure and covert overtures from Tudor England surrounding Channel harbors.</li>
                  <li>Chancellor Vaelric Voss’s enigmatic maneuvers: pledged to the Throne, yet keeping his ultimate allegiance and ambitions veiled.</li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#C5A059]/30 flex flex-wrap items-center justify-between gap-4">
              <span className="font-serif italic text-xs text-[#A88B63]">
                “A throne defended by absolute silence is a throne already half-surrendered.”
              </span>
              <button
                type="button"
                onClick={() => onNavigateToCharacter && onNavigateToCharacter('princess-celestine-thornrose')}
                className="inline-flex items-center gap-1.5 text-xs font-display tracking-widest text-[#EAD4A6] hover:text-[#FFF3D6] underline"
              >
                <span>Read Full Character Dossiers (Celestine & Everhart)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
