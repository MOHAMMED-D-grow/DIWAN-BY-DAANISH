import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  MapPin,
  ChevronDown,
  ChevronUp,
  FileText,
  Crown,
  Flame,
} from 'lucide-react';
import { HISTORICAL_TIMELINE } from '../data/aeverwick';
import { ManuscriptDivider } from './OrnamentalSVGs';

interface HistoricalTimelineViewProps {
  onNavigateToArchive?: (archiveId: string) => void;
  onNavigateToMonarch?: (monarchId: string) => void;
}

export const HistoricalTimelineView: React.FC<HistoricalTimelineViewProps> = ({
  onNavigateToArchive,
  onNavigateToMonarch,
}) => {
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const eras = [
    'all',
    'Foundation',
    'High Medieval',
    'Dynastic Wars',
    'The Tudor Era',
    'The 1575 Crisis',
    'Erasure & Modern',
  ];

  const filteredEvents =
    selectedEra === 'all'
      ? HISTORICAL_TIMELINE
      : HISTORICAL_TIMELINE.filter((e) => e.era === selectedEra);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Clock className="w-3.5 h-3.5" />
          <span>Chronology of the Lost Realm · 1189 to Present</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-[#EAD4A6] tracking-wide">
          HISTORICAL TIMELINE OF ÆVERWICK
        </h2>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] max-w-2xl mx-auto leading-relaxed">
          From the Michaelmas coronation of Aldric I in 1189 to the tragic Chancery fire of 1575 and the modern poetic reconstruction by Diwan by Daanish.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* Era Filter Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 text-xs">
        {eras.map((era) => (
          <button
            key={era}
            type="button"
            onClick={() => setSelectedEra(era)}
            className={`px-3 py-1.5 text-[11px] font-display uppercase tracking-wider rounded-xs border transition-colors cursor-pointer ${
              selectedEra === era
                ? 'bg-[#4A151B] text-[#F5E6CC] border-[#C5A059] shadow-sm'
                : 'bg-[#140D0A] text-[#B89F7D] border-[#6B4E2E]/40 hover:border-[#C5A059]/60'
            }`}
          >
            {era === 'all' ? 'Entire Chronology' : era}
          </button>
        ))}
      </div>

      {/* Vertical Spine Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-3 sm:before:left-5 before:w-0.5 before:bg-[#C5A059]/30">
        {filteredEvents.map((evt, idx) => {
          const isExpanded = expandedIndex === idx;
          const is1575 = evt.year === 1575;

          return (
            <div
              key={`${evt.year}-${idx}`}
              className={`relative p-5 rounded-sm border transition-all duration-200 ${
                is1575
                  ? 'bg-[#22100E] border-[#C5A059] shadow-xl'
                  : 'bg-[#140D0A] border-[#6B4E2E]/45 hover:border-[#C5A059]/60'
              }`}
            >
              {/* Timeline Pin on vertical axis */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  is1575
                    ? 'bg-[#C5A059] border-[#5C1D24] text-[#140D0A]'
                    : 'bg-[#18110D] border-[#C5A059]/60 text-[#C5A059]'
                }`}
              >
                {is1575 ? (
                  <Flame className="w-3 h-3 text-[#5C1D24]" />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                )}
              </div>

              {/* Header row: Year & Era Badge & Toggle */}
              <div
                onClick={() => toggleExpand(idx)}
                className="flex flex-wrap items-center justify-between gap-2 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm sm:text-base font-bold text-[#E5C287] px-2.5 py-0.5 bg-[#090504] border border-[#C5A059]/35">
                    {evt.year}
                  </span>
                  <span className="text-[10px] font-display uppercase tracking-widest px-2 py-0.5 bg-[#2A1612] text-[#EAD4A6] border border-[#6B4E2E]/40">
                    {evt.era}
                  </span>
                  <span className="text-xs text-[#A88B63] font-serif italic hidden md:inline">
                    {evt.dateString}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#B89F7D] flex items-center gap-1 font-serif">
                    <MapPin className="w-3 h-3 text-[#C5A059]" />
                    <span>{evt.location}</span>
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#C5A059]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#A88B63]" />
                  )}
                </div>
              </div>

              {/* Title */}
              <h3
                onClick={() => toggleExpand(idx)}
                className="font-display text-base sm:text-lg font-semibold text-[#EAD4A6] mt-2.5 cursor-pointer hover:text-[#FFF3D6] transition-colors"
              >
                {evt.title}
              </h3>

              {/* Short summary always visible */}
              <p className="font-serif text-xs sm:text-sm text-[#D8C7A8] mt-1.5 leading-relaxed">
                {evt.description}
              </p>

              {/* Expanded details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 pt-3 border-t border-[#6B4E2E]/35 space-y-3 overflow-hidden text-xs"
                  >
                    <div className="p-3 bg-[#1B120E] border-l-2 border-[#C5A059] space-y-1">
                      <span className="font-display text-[10px] uppercase tracking-widest text-[#C5A059] block">
                        Historical Significance:
                      </span>
                      <p className="font-serif italic text-[#EAD4A6]">
                        {evt.significance}
                      </p>
                    </div>

                    {/* Action buttons if artifact or monarch attached */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {evt.relatedArtifactId && (
                        <button
                          type="button"
                          onClick={() => onNavigateToArchive && onNavigateToArchive(evt.relatedArtifactId!)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2E1814] hover:bg-[#4A151B] text-[#EAD4A6] border border-[#C5A059]/40 text-[11px] font-display uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <FileText className="w-3 h-3 text-[#C5A059]" />
                          <span>View Artifact Document</span>
                        </button>
                      )}
                      {evt.relatedMonarchId && (
                        <button
                          type="button"
                          onClick={() => onNavigateToMonarch && onNavigateToMonarch(evt.relatedMonarchId!)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1A120E] hover:bg-[#2A1612] text-[#EAD4A6] border border-[#6B4E2E]/60 text-[11px] font-display uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <Crown className="w-3 h-3 text-[#C5A059]" />
                          <span>Inspect Sovereign Reign</span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
