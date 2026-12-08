import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { REALM_REGIONS } from '../data/aeverwick';
import { ManuscriptDivider, CornerFiligree } from './OrnamentalSVGs';
import aeverwickMapImg from '../assets/images/aeverwick_map.jpg';

interface InteractiveRealmMapProps {
  onSelectRegion?: (regionId: string) => void;
  onNavigateToArtifact?: (artifactId: string) => void;
  darkMode?: boolean;
}

export const InteractiveRealmMap: React.FC<InteractiveRealmMapProps> = ({
  onSelectRegion,
}) => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('blackthorn-keep');

  const handleSelectLandmark = (regionId: string) => {
    setSelectedRegionId(regionId);
    if (onSelectRegion) {
      onSelectRegion(regionId);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-6">
      {/* Header & Cartographic Intro */}
      <div className="text-center space-y-2 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <Compass className="w-3.5 h-3.5" />
          <span>Hydrographic Chart of 1575 · Western English Channel</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl text-[#EAD4A6] tracking-wide">
          THE REALM OF ÆVERWICK
        </h2>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] max-w-2xl mx-auto leading-relaxed">
          Positioned south of Dorset and west of the Channel Islands. Known to 16th-century mariners as the “Isle of the Blackthorn”—drowned not by the ocean, but by the pen.
        </p>
        <ManuscriptDivider className="w-44 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* Main Full-Width Map Canvas Container */}
      <div className="w-full">
        <div
          className="relative w-full rounded-sm border-2 border-[#6B4E2E]/80 shadow-2xl overflow-hidden"
          style={{
            backgroundColor: '#100B08',
            backgroundImage:
              'radial-gradient(circle at 50% 50%, rgba(58, 38, 24, 0.45) 0%, rgba(16, 11, 8, 0.95) 85%)',
          }}
        >
          {/* Decorative Corner Filigrees */}
          <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-10 h-10 text-[#C5A059]/40 z-20" />
          <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-10 h-10 text-[#C5A059]/40 rotate-90 z-20" />
          <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-10 h-10 text-[#C5A059]/40 -rotate-90 z-20" />
          <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 w-10 h-10 text-[#C5A059]/40 rotate-180 z-20" />

          {/* Border Latitude / Longitude Inscriptions */}
          <div className="pointer-events-none absolute top-1 left-12 right-12 flex justify-between text-[9px] font-mono tracking-widest text-[#A88B63]/60 uppercase z-20">
            <span>2° 52' W</span>
            <span>WESTERN CHANNEL SURVEY · ANNO 1575</span>
            <span>2° 36' W</span>
          </div>
          <div className="pointer-events-none absolute bottom-1 left-12 right-12 flex justify-between text-[9px] font-mono tracking-widest text-[#A88B63]/60 uppercase z-20">
            <span>49° 52' N</span>
            <span>SOUNDINGS IN FATHOMS AT LOW WATER</span>
            <span>50° 04' N</span>
          </div>

          {/* Standalone Painted Map SVG with Interactive Nodes */}
          <svg
            viewBox="0 0 1000 680"
            className="w-full h-auto select-none block"
          >
            {/* Standalone Painted Map Image of Æverwick */}
            <image
              href={aeverwickMapImg}
              x="0"
              y="0"
              width="1000"
              height="680"
              preserveAspectRatio="none"
            />

            {/* Rhumb Lines & Navigation Graticule */}
            <g id="rhumb-lines" stroke="#c5a059" strokeWidth="0.5" strokeDasharray="3 4" opacity="0.25">
              <line x1="500" y1="0" x2="500" y2="680" />
              <line x1="0" y1="340" x2="1000" y2="340" />
              <line x1="0" y1="0" x2="1000" y2="680" />
              <line x1="1000" y1="0" x2="0" y2="680" />
              <circle cx="500" cy="340" r="280" fill="none" />
              <circle cx="500" cy="340" r="160" fill="none" />
            </g>

            {/* Interactive Map Landmark Nodes (Clickable Pins) */}
            {REALM_REGIONS.map((region) => {
              const cx = (region.coordinates.x / 100) * 1000;
              const cy = (region.coordinates.y / 100) * 680;
              const isSelected = region.id === selectedRegionId;

              return (
                <g
                  key={region.id}
                  onClick={() => handleSelectLandmark(region.id)}
                  className="cursor-pointer group"
                >
                  {/* Pulsing selection aura */}
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="26"
                      fill="#C5A059"
                      fillOpacity="0.2"
                      className="animate-ping"
                      style={{ animationDuration: '2.5s' }}
                    />
                  )}

                  {/* Marker Backing Disc */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 16 : 12}
                    fill={isSelected ? '#5C1D24' : '#18110D'}
                    stroke={isSelected ? '#EAD4A6' : '#C5A059'}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    className="transition-all duration-200"
                  />

                  {/* Inner Core Point */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6 : 4}
                    fill={isSelected ? '#EAD4A6' : '#C5A059'}
                  />

                  {/* Text Label Beneath / Beside Marker */}
                  <g transform={`translate(${cx}, ${cy + (isSelected ? 26 : 22)})`}>
                    <rect
                      x="-65"
                      y="-12"
                      width="130"
                      height="20"
                      rx="2"
                      fill="#0C0806"
                      fillOpacity="0.85"
                      stroke={isSelected ? '#C5A059' : '#523B2A'}
                      strokeWidth="0.8"
                    />
                    <text
                      textAnchor="middle"
                      y="2"
                      fill={isSelected ? '#FFF3D6' : '#EAD4A6'}
                      fontSize="10"
                      fontFamily="var(--font-display)"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      letterSpacing="0.8"
                    >
                      {region.name}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
