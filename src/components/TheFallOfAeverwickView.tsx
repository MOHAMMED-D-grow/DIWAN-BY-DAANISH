import React, { useState } from 'react';
import {
  Flame,
  ChevronDown,
  Vote,
} from 'lucide-react';
import { FALL_THEORIES } from '../data/aeverwick';
import { ManuscriptDivider, CornerFiligree } from './OrnamentalSVGs';

interface TheFallOfAeverwickViewProps {
  onNavigateToArchive?: (archiveId: string) => void;
}

export const TheFallOfAeverwickView: React.FC<TheFallOfAeverwickViewProps> = () => {
  const [selectedTheoryId, setSelectedTheoryId] = useState<string>('political-erasure');
  const [showTimeline, setShowTimeline] = useState<boolean>(false);
  const [userVotes, setUserVotes] = useState<Record<string, number>>({
    'political-erasure': 1840,
    'forged-succession': 1420,
    'household-betrayal': 890,
    'leal-curse': 1160,
  });
  const [hasVoted, setHasVoted] = useState<boolean>(false);

  const selectedTheory =
    FALL_THEORIES.find((t) => t.id === selectedTheoryId) || FALL_THEORIES[0];

  const handleVote = (id: string) => {
    if (hasVoted) return;
    setUserVotes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
    setHasVoted(true);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      {/* Header with 130-word Compelling Lore Introduction */}
      <div className="text-center space-y-3 mb-6 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#22100E] border border-[#C5A059]/40 text-[#EAD4A6] text-[11px] font-display uppercase tracking-widest">
          <Flame className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>The Cataclysm of November 12, 1575</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-[#EAD4A6] tracking-wide">
          THE FALL OF ÆVERWICK
        </h2>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] leading-relaxed">
          In the autumn of 1575, four centuries of proud island neutrality vanished into smoke and sea-spray. Following the death of King Edmund III on October 14, the realm fractured over rival succession testaments and disputed rolls. When Sir D. Everhart and the inner guard clashed with the Chancery and Council of Nine under the formidable, 25-year-old Chancellor Vaelric Voss, an irreconcilable standoff gripped Blackthorn Keep. On November 12, a catastrophic fire swept through the Chancery vaults, consuming four hundred years of archives. Did the realm succumb to foreign statecraft, internal ambition, or the legendary curse of Lealwood? The definitive truth remains veiled.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />

        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowTimeline(!showTimeline)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#140D0A] hover:bg-[#1E140F] text-[#EAD4A6] border border-[#C5A059]/40 hover:border-[#C5A059] text-xs font-display tracking-wider uppercase transition-colors cursor-pointer"
          >
            <span>{showTimeline ? 'Hide 30-Day Siege Chronology' : 'Explore Further: Chronology of the 30-Day Fall'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 ${
                showTimeline ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* The 30 Days of October-November 1575 Timeline Infographic (Expandable) */}
      {showTimeline && (
        <div className="mb-6 p-5 rounded-sm border border-[#6B4E2E]/60 bg-[#140D0A]/95 shadow-xl animate-fade-in">
          <h3 className="font-display text-xs uppercase tracking-widest text-[#C5A059] mb-3 text-center sm:text-left">
            The Anatomy of a Catastrophe (October 14 – November 12, 1575)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-[#1D130F] border-l-2 border-[#C5A059]">
              <span className="font-mono text-[#E5C287] text-[11px] block">OCT 14</span>
              <strong className="text-[#EAD4A6] block mt-0.5">Death of King Edmund III</strong>
              <p className="font-serif text-[#A88B63] text-[11px] mt-1">
                Dies at age 94. Dictates true will to Everhart designating Princess Celestine sole monarch.
              </p>
            </div>
            <div className="p-3 bg-[#1D130F] border-l-2 border-[#5C1D24]">
              <span className="font-mono text-[#E5C287] text-[11px] block">OCT 17</span>
              <strong className="text-[#EAD4A6] block mt-0.5">The Succession Impasse</strong>
              <p className="font-serif text-[#A88B63] text-[11px] mt-1">
                Chancellor Vaelric Voss and the Council of Nine assemble over disputed rolls, triggering an armed deadlock.
              </p>
            </div>
            <div className="p-3 bg-[#1D130F] border-l-2 border-[#CBD5E1]">
              <span className="font-mono text-[#E5C287] text-[11px] block">OCT 28</span>
              <strong className="text-[#EAD4A6] block mt-0.5">The Everhart Defiance</strong>
              <p className="font-serif text-[#A88B63] text-[11px] mt-1">
                Sir D. Everhart delivers Letter B-075 formally accusing the Council of high treason and forgery.
              </p>
            </div>
            <div className="p-3 bg-[#1D130F] border-l-2 border-[#FCA5A5]">
              <span className="font-mono text-[#E5C287] text-[11px] block">NOV 12</span>
              <strong className="text-[#EAD4A6] block mt-0.5">The Chancery Fire</strong>
              <p className="font-serif text-[#A88B63] text-[11px] mt-1">
                Blaze consumes archives. English barques land at Greyhaven. Everhart holds the Water Gate.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main 2-Column: Left 4 Theory Cards, Right In-Depth Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Theory Selectors (Col 1-5) */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-[11px] font-display uppercase tracking-widest text-[#9E8566] block">
            Four Competing Hypotheses:
          </span>

          {FALL_THEORIES.map((theory) => {
            const isSelected = theory.id === selectedTheoryId;
            const votes = userVotes[theory.id] || 0;

            return (
              <div
                key={theory.id}
                onClick={() => setSelectedTheoryId(theory.id)}
                className={`p-4 rounded-sm border transition-all duration-200 cursor-pointer text-left relative ${
                  isSelected
                    ? 'bg-[#2A1612] border-[#C5A059] shadow-xl text-[#F5E6CC]'
                    : 'bg-[#140D0A] border-[#6B4E2E]/40 hover:border-[#C5A059]/60 text-[#C2AB8A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-display uppercase tracking-widest text-[#C5A059]">
                    {theory.category}
                  </span>
                  <span className="text-xs font-mono text-[#E5C287]">
                    {theory.plausibilityScore}% Plausibility
                  </span>
                </div>

                <h4 className="font-display text-sm font-semibold text-[#EAD4A6]">
                  {theory.title}
                </h4>

                <p className="font-serif text-xs text-[#B89F7D] mt-1 line-clamp-2">
                  {theory.summary}
                </p>

                <div className="mt-2.5 pt-2 border-t border-[#6B4E2E]/30 flex items-center justify-between text-[11px] text-[#A88B63]">
                  <span>Proponents: <strong>{theory.proponent}</strong></span>
                  <span className="flex items-center gap-1 font-mono text-[#C5A059]">
                    <Vote className="w-3 h-3" />
                    <span>{votes} Inquest Votes</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right In-Depth Theory Dossier (Col 6-12) */}
        <div className="lg:col-span-7 parchment-dark rounded-sm border-2 border-[#C5A059]/50 p-6 sm:p-8 shadow-2xl relative">
          <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-8 h-8 text-[#C5A059]/40 rotate-90" />
          <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-8 h-8 text-[#C5A059]/40 -rotate-90" />

          <div className="space-y-4">
            {/* Header */}
            <div className="border-b border-[#C5A059]/25 pb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-display uppercase tracking-[0.2em] text-[#C5A059]">
                  Historical Dossier · {selectedTheory.category}
                </span>
                <span className="px-2.5 py-0.5 bg-[#4A151B] text-[#F5E6CC] text-xs font-mono border border-[#C5A059]">
                  Score: {selectedTheory.plausibilityScore} / 100
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-[#EAD4A6] mt-1">
                {selectedTheory.title}
              </h3>
              <p className="font-serif italic text-xs text-[#CDB896]">
                Advanced primarily by: {selectedTheory.proponent}
              </p>
            </div>

            {/* Theory Narrative */}
            <div className="space-y-1.5 text-xs sm:text-sm text-[#D8C7A8] leading-relaxed">
              <span className="font-display font-semibold text-xs text-[#C5A059] uppercase tracking-wider block">
                The Argument
              </span>
              <p className="font-serif leading-relaxed">
                {selectedTheory.summary}
              </p>
            </div>

            {/* Supporting Evidence List */}
            <div className="space-y-2 pt-2 border-t border-[#6B4E2E]/40 text-xs">
              <span className="font-display font-semibold text-xs text-[#C5A059] uppercase tracking-wider block">
                Supporting Archival Evidence
              </span>
              <ul className="space-y-1.5 text-[#D4C3A9] font-serif list-disc list-inside">
                {selectedTheory.supportingEvidence.map((ev, idx) => (
                  <li key={idx} className="leading-snug">
                    <strong className="text-[#EAD4A6]">{ev}</strong>
                  </li>
                ))}
              </ul>
            </div>

            {/* Counter-Arguments */}
            <div className="space-y-2 pt-2 border-t border-[#6B4E2E]/40 text-xs">
              <span className="font-display font-semibold text-xs text-[#FCA5A5] uppercase tracking-wider block">
                Critical Flaws & Counter-Evidence
              </span>
              <ul className="space-y-1.5 text-[#C2AB8A] font-serif list-disc list-inside">
                {selectedTheory.counterArguments.map((c, idx) => (
                  <li key={idx} className="leading-snug">{c}</li>
                ))}
              </ul>
            </div>

            {/* Philosophical Meaning in the Literary Universe */}
            <div className="p-3 bg-[#1C120E] border-l-2 border-[#C5A059] text-xs space-y-1">
              <span className="font-display uppercase tracking-widest text-[10px] text-[#C5A059] block">
                Philosophical Core in Diwan by Daanish:
              </span>
              <p className="font-serif italic text-[#E5C287]">
                {selectedTheory.philosophicalConnection}
              </p>
            </div>

            {/* Vote / Support Button */}
            <div className="pt-4 border-t border-[#C5A059]/30 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleVote(selectedTheory.id)}
                disabled={hasVoted}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-display uppercase tracking-widest transition-colors cursor-pointer border ${
                  hasVoted
                    ? 'bg-[#18110D] text-[#A88B63] border-[#6B4E2E]/50 cursor-default'
                    : 'bg-[#5C1D24] hover:bg-[#78232D] text-[#F5E6CC] border-[#C5A059]'
                }`}
              >
                <Vote className="w-3.5 h-3.5 text-[#EAD4A6]" />
                <span>{hasVoted ? 'Your Inquest Deduction Is Recorded' : 'Cast Vote for This Hypothesis'}</span>
              </button>

              <span className="text-xs text-[#A88B63] font-serif italic">
                {userVotes[selectedTheory.id]} readers concur with this deduction
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
