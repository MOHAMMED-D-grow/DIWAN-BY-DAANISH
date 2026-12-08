import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Scroll,
  X,
} from 'lucide-react';
import { ROYAL_ARCHIVES } from '../data/aeverwick';
import { ManuscriptDivider, CornerFiligree } from './OrnamentalSVGs';

interface RoyalArchiveViewProps {
  onSelectArtifact?: (artifactId: string) => void;
  initialArtifactId?: string;
}

export const RoyalArchiveView: React.FC<RoyalArchiveViewProps> = ({
  initialArtifactId,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeArtifactId, setActiveArtifactId] = useState<string>(
    initialArtifactId || 'arch-a001'
  );

  useEffect(() => {
    if (initialArtifactId) {
      setActiveArtifactId(initialArtifactId);
    }
  }, [initialArtifactId]);

  const categories = ['all', 'Charter', 'Epistle', 'Chronicle', 'Map', 'Ledger', 'Decree', 'Seal'];

  const filteredArtifacts = useMemo(() => {
    return ROYAL_ARCHIVES.filter((art) => {
      const matchesCategory =
        selectedCategory === 'all' || art.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        art.catalogNumber.toLowerCase().includes(q) ||
        art.title.toLowerCase().includes(q) ||
        art.author.toLowerCase().includes(q) ||
        art.transcribedExcerpt.toLowerCase().includes(q) ||
        art.historicalContext.toLowerCase().includes(q) ||
        art.roleInMystery.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const activeArtifact =
    ROYAL_ARCHIVES.find((a) => a.id === activeArtifactId) || ROYAL_ARCHIVES[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Scroll className="w-3.5 h-3.5" />
          <span>The Chancery of Blackthorn Keep · Archival Repository</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-[#EAD4A6] tracking-wide">
          THE ROYAL ARCHIVE OF ÆVERWICK
        </h2>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] max-w-2xl mx-auto leading-relaxed">
          Catalogued fictional historical artifacts, charters, intercepted epistles, customs ledgers, and charred rolls preserving the lost record of the Thornrose dynasty.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>


      {/* Search and Category Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-[#C5A059]/25 mb-6">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A88B63]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by catalog number (A-001, B-075), keyword, or author..."
            className="w-full bg-[#140D0A] border border-[#6B4E2E]/60 rounded-xs pl-9 pr-8 py-2 text-xs text-[#EAD4A6] placeholder-[#8F775A] focus:outline-none focus:border-[#C5A059]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8F775A] hover:text-[#EAD4A6]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-[11px] font-display uppercase tracking-wider rounded-xs border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#4A151B] text-[#F5E6CC] border-[#C5A059]'
                  : 'bg-[#18110D] text-[#B89F7D] border-[#6B4E2E]/40 hover:border-[#C5A059]/60'
              }`}
            >
              {cat === 'all' ? 'All Records' : `${cat}s`}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Column Layout: Left Catalog Grid, Right Document Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ====================================================================
            LEFT: CATALOGUE LIST (Col 1-5)
           ==================================================================== */}
        <div className="lg:col-span-5 space-y-3 max-h-[750px] overflow-y-auto pr-1">
          <span className="text-[11px] font-display uppercase tracking-widest text-[#9E8566] block pb-1">
            Displaying {filteredArtifacts.length} Fictional Artifacts
          </span>

          {filteredArtifacts.length === 0 ? (
            <div className="p-8 text-center bg-[#140D0A] border border-[#6B4E2E]/40 text-[#8F775A] font-serif italic text-sm">
              No matching archival records found for "{searchQuery}".
            </div>
          ) : (
            filteredArtifacts.map((art) => {
              const isSelected = art.id === activeArtifactId;
              return (
                <div
                  key={art.id}
                  onClick={() => setActiveArtifactId(art.id)}
                  className={`p-3.5 rounded-sm border transition-all duration-200 cursor-pointer text-left relative ${
                    isSelected
                      ? 'bg-[#2A1612] border-[#C5A059] shadow-lg text-[#F5E6CC]'
                      : 'bg-[#140D0A] border-[#6B4E2E]/40 hover:border-[#C5A059]/60 text-[#C2AB8A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-[#0A0604] border border-[#C5A059]/40 text-[#E5C287]">
                      {art.catalogNumber}
                    </span>
                    <span className="text-[10px] font-display uppercase tracking-wider text-[#A88B63]">
                      {art.fictionalDate}
                    </span>
                  </div>

                  <h4 className="font-display text-sm font-semibold text-[#EAD4A6] leading-snug">
                    {art.title}
                  </h4>

                  <p className="font-serif italic text-xs text-[#B89F7D] mt-1 line-clamp-2">
                    {art.transcribedExcerpt}
                  </p>

                  <div className="mt-2 pt-2 border-t border-[#6B4E2E]/30 flex items-center justify-between text-[10px] text-[#8F775A]">
                    <span>Category: <strong className="text-[#C5A059]">{art.category}</strong></span>
                    <span className="truncate max-w-[140px]">{art.author}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* ====================================================================
            RIGHT: FULL ARCHIVAL DOCUMENT INSPECTOR (Col 6-12)
           ==================================================================== */}
        <div className="lg:col-span-7 parchment-light rounded-sm border-2 border-[#7A5B37] p-6 sm:p-8 shadow-2xl relative">
          <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-10 h-10 text-[#7A5B37]/45 rotate-90" />
          <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-10 h-10 text-[#7A5B37]/45 -rotate-90" />

          {/* Top Dossier Head */}
          <div className="border-b border-[#7A5B37]/40 pb-4 mb-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#1F150E] text-[#EAD4A6] border border-[#7A5B37]">
                {activeArtifact.catalogNumber}
              </span>
              <span className="text-xs font-display uppercase tracking-wider text-[#5C4328]">
                {activeArtifact.category} · {activeArtifact.fictionalDate}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F150E] mt-2">
              {activeArtifact.title}
            </h3>

            <p className="font-serif text-xs text-[#523A24] mt-0.5">
              Attributed to: <strong className="text-[#1F150E]">{activeArtifact.author}</strong>
            </p>
          </div>

          {/* Physical Material & Appearance */}
          <div className="p-3 bg-[#E4D5BC] border border-[#7A5B37]/40 rounded-xs mb-4 text-xs space-y-1">
            <span className="font-display uppercase tracking-widest text-[10px] text-[#5C4328] font-semibold block">
              Physical Description & Material
            </span>
            <p className="font-serif text-[#2D1E13] leading-relaxed">
              {activeArtifact.physicalAppearance}
            </p>
          </div>

          {/* Transcribed Parchment Excerpt */}
          <div className="p-4 bg-[#F5ECE0] border-l-4 border-[#5C1D24] shadow-inner mb-4 space-y-2">
            <span className="font-display uppercase tracking-widest text-[10px] text-[#5C1D24] font-semibold block">
              Transcribed Text / Excerpt
            </span>
            <p className="font-serif italic text-sm text-[#1F150E] leading-relaxed">
              {activeArtifact.transcribedExcerpt}
            </p>
            {activeArtifact.translationOrNotes && (
              <p className="font-serif text-xs text-[#523A24] pt-1 border-t border-[#7A5B37]/20">
                {activeArtifact.translationOrNotes}
              </p>
            )}
          </div>

          {/* Historical Context */}
          <div className="space-y-1 text-xs text-[#2A1D13] mb-3">
            <span className="font-display font-semibold text-[11px] text-[#5C1D24] uppercase tracking-wider block">
              Historical Context
            </span>
            <p className="font-serif leading-relaxed">{activeArtifact.historicalContext}</p>
          </div>

          {/* Evidence It Supports */}
          <div className="space-y-1 text-xs text-[#2A1D13] mb-3 pt-2 border-t border-[#7A5B37]/25">
            <span className="font-display font-semibold text-[11px] text-[#5C1D24] uppercase tracking-wider block">
              Evidence Documented
            </span>
            <p className="font-serif leading-relaxed text-[#1F150E] bg-[#EAE0CD] p-2 border border-[#7A5B37]/25">
              {activeArtifact.evidenceSummary}
            </p>
          </div>

          {/* Contradictions & Alternative Interpretations */}
          <div className="space-y-1 text-xs text-[#2A1D13] mb-3 pt-2 border-t border-[#7A5B37]/25">
            <span className="font-display font-semibold text-[11px] text-[#5C1D24] uppercase tracking-wider block">
              Contradictions & Counter-Interpretations
            </span>
            <p className="font-serif leading-relaxed text-[#4A3322]">
              {activeArtifact.contradictions}
            </p>
          </div>

          {/* Role in Central 1575 Mystery */}
          <div className="space-y-1 text-xs text-[#2A1D13] mb-4 pt-2 border-t border-[#7A5B37]/25">
            <span className="font-display font-semibold text-[11px] text-[#5C1D24] uppercase tracking-wider block">
              Role in the 1575 Succession Mystery
            </span>
            <p className="font-serif leading-relaxed text-[#1F150E]">
              {activeArtifact.roleInMystery}
            </p>
          </div>

          {/* Cross-References & Fictional Disclaimer */}
          <div className="pt-3 border-t border-[#7A5B37]/35 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-display uppercase tracking-wider text-[#5C4328]">
                Cross-References:
              </span>
              {activeArtifact.crossReferences.map((refId) => {
                const targetArt = ROYAL_ARCHIVES.find((a) => a.id === refId);
                return (
                  <button
                    key={refId}
                    type="button"
                    onClick={() => setActiveArtifactId(refId)}
                    className="px-2 py-0.5 bg-[#E2D2B8] hover:bg-[#D4C3A9] text-[#1F150E] border border-[#7A5B37]/40 text-[10px] font-mono cursor-pointer transition-colors"
                  >
                    {targetArt ? targetArt.catalogNumber : refId}
                  </button>
                );
              })}
            </div>

            <span className="text-[10px] font-serif italic text-[#785C34]">
              {activeArtifact.isFictionalDisclaimer}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
