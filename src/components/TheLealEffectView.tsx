import React from 'react';
import { Feather } from 'lucide-react';
import { THE_LEAL_EFFECT_DOCTRINE } from '../data/aeverwick';
import { ManuscriptDivider, CornerFiligree, WaxSeal } from './OrnamentalSVGs';

export const TheLealEffectView: React.FC = () => {
  const doctrine = THE_LEAL_EFFECT_DOCTRINE;

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center space-y-2 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Feather className="w-3.5 h-3.5" />
          <span>The Philosophical Doctrine of Diwan by Daanish</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-[#EAD4A6] tracking-wide">
          THE LEAL EFFECT
        </h2>
        <p className="font-serif italic text-sm sm:text-lg text-[#C2AB8A] max-w-2xl mx-auto leading-relaxed">
          “Absolute loyalty can become the very mechanism of a person's, a love's, or an empire's downfall.”
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* Central Illuminated Parchment Codex */}
      <div className="parchment-light rounded-sm border-2 border-[#7A5B37] p-6 sm:p-10 shadow-2xl relative space-y-8 text-[#1F150E]">
        <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-10 h-10 text-[#7A5B37]/50" />
        <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-10 h-10 text-[#7A5B37]/50 rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-10 h-10 text-[#7A5B37]/50 -rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 w-10 h-10 text-[#7A5B37]/50 rotate-180" />

        {/* Definition & Etymology Inset */}
        <div className="max-w-3xl mx-auto text-center space-y-3 pb-6 border-b border-[#7A5B37]/35">
          <WaxSeal initials="L · E" variant="crimson" size="sm" className="mx-auto" />
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-wide text-[#5C1D24] uppercase">
            Canon Definition
          </h3>
          <p className="font-serif text-base sm:text-lg italic text-[#2D1E13] leading-relaxed">
            {doctrine.definition}
          </p>
          <p className="font-serif text-xs text-[#523A24] max-w-xl mx-auto">
            {doctrine.etymology}
          </p>
        </div>

        {/* The 4 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctrine.pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#EAE0CD] border border-[#7A5B37]/40 rounded-xs space-y-2 relative"
            >
              <h4 className="font-display text-sm uppercase tracking-wider text-[#5C1D24] font-bold">
                {pillar.title}
              </h4>
              <p className="font-serif text-xs sm:text-sm text-[#2F2116] leading-relaxed">
                {pillar.content}
              </p>
            </div>
          ))}
        </div>

        {/* The Curse Inscription */}
        <div className="p-5 bg-[#1F150E] text-[#EAD4A6] rounded-xs border border-[#7A5B37] text-center space-y-2">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-[#C5A059]">
            The Inscription of the Water Gate
          </p>
          <p className="font-serif italic text-base text-[#F5E6CC] max-w-xl mx-auto">
            “He who loved the crown in silence died so the crown might flee. The iron held, the vow was kept, and the tide received the fee.”
          </p>
          <p className="text-[10px] font-mono text-[#A88B63] uppercase">
            From the Confessions of Sir D. Everhart (1575)
          </p>
        </div>
      </div>
    </div>
  );
};
