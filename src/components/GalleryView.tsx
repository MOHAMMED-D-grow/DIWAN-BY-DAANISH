import React, { useState } from 'react';
import { Image as ImageIcon, Compass, Users, Feather, X, ChevronRight } from 'lucide-react';
import {
  ManuscriptDivider,
  CornerFiligree,
  WaxSeal,
} from './OrnamentalSVGs';
import { RoyalEmblem } from './RoyalEmblem';
import everhartPortrait from '../assets/images/knight_everhart_portrait_1792398679984.jpg';
import celestinePortrait from '../assets/images/princess_celestine_portrait_1792398312337.jpg';
import vossFallback from '../assets/images/chancellor_vaelric_voss.png';
import aeverwickMapImg from '../assets/images/aeverwick_map.jpg';
import poetPortrait from '../assets/images/portrait.jpeg';

interface GalleryItem {
  id: string;
  plateNumber: string;
  title: string;
  subtitle: string;
  category: 'Portraits' | 'Cartography' | 'Author';
  imageUrl: string;
  fallbackUrl?: string;
  caption: string;
  targetSection?: 'characters' | 'realm' | 'poet';
}

interface GalleryViewProps {
  onNavigateSection: (section: any) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  onNavigateSection,
}) => {
  const [selectedPlate, setSelectedPlate] = useState<GalleryItem | null>(null);

  const plates: GalleryItem[] = [
    {
      id: 'plate-everhart',
      plateNumber: 'PLATE I',
      title: 'Sir D. Everhart',
      subtitle: 'Knight of the Blackthorn Oath · Captain of the Inner Ward',
      category: 'Portraits',
      imageUrl: everhartPortrait,
      fallbackUrl: `${import.meta.env.BASE_URL}images/knight_everhart_portrait.jpg`,
      caption: 'Standing in crowned medieval helm and dark fluted plate amidst golden ember light.',
      targetSection: 'characters',
    },
    {
      id: 'plate-celestine',
      plateNumber: 'PLATE II',
      title: 'Princess Celestine Thornrose',
      subtitle: 'Heiress Presumptive of Æverwick · House of Thornrose',
      category: 'Portraits',
      imageUrl: celestinePortrait,
      fallbackUrl: `${import.meta.env.BASE_URL}images/princess_celestine_portrait.jpg`,
      caption: 'Robed in sixteenth-century burgundy and gold silk beneath shafts of cathedral light.',
      targetSection: 'characters',
    },
    {
      id: 'plate-voss',
      plateNumber: 'PLATE III',
      title: 'Chancellor Vaelric Voss',
      subtitle: 'Keeper of the Chancery · Royal Chancellor of Æverwick',
      category: 'Portraits',
      imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_d92e87e7.png`,
      fallbackUrl: vossFallback,
      caption: 'The twenty-five-year-old warrior-statesman pledged to the endurance of the Silver Throne.',
      targetSection: 'characters',
    },
    {
      id: 'plate-map',
      plateNumber: 'PLATE IV',
      title: 'Hydrographic Chart of Æverwick (1575)',
      subtitle: 'Western English Channel · South of Dorset',
      category: 'Cartography',
      imageUrl: aeverwickMapImg,
      caption: 'Archival cartography marking Blackthorn Keep, Greyhaven Roadstead, and the Abbey of Lealwood.',
      targetSection: 'realm',
    },
    {
      id: 'plate-poet',
      plateNumber: 'PLATE V',
      title: 'Mohammed Daanish Khan M N',
      subtitle: 'Behind the Quill · Founder of Diwan by Daanish',
      category: 'Author',
      imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-10-15_at_2.03.50_PM_7d73fbd9.jpeg`,
      fallbackUrl: poetPortrait,
      caption: 'Chronicler and poet of A Curse in 1575 – The Leal Effect.',
      targetSection: 'poet',
    },
  ];

  return (
    <section
      aria-label="Archival Visual Gallery"
      className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-8 space-y-10"
    >
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A120E] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-display uppercase tracking-widest">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Illuminated Plates & Portraiture · Anno 1575</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-[#EAD4A6] tracking-wide font-bold">
          THE ARCHIVAL GALLERY
        </h1>
        <p className="font-serif italic text-sm sm:text-base text-[#C2AB8A] leading-relaxed">
          Preserved character portraits, medieval heraldry, and sixteenth-century cartography from the literary universe of DIWAN BY DAANISH.
        </p>
        <ManuscriptDivider className="w-48 h-5 mx-auto text-[#C5A059]/60" />
      </div>

      {/* Royal Heraldic Showcase Banner */}
      <div className="parchment-dark rounded-sm border-2 border-[#C5A059]/45 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <RoyalEmblem size="md" showMotto={false} variant="shield" />
          <div className="space-y-1.5 max-w-xl">
            <span className="text-[10px] font-display uppercase tracking-[0.24em] text-[#C5A059]">
              Heraldic Emblem · House of Thornrose
            </span>
            <h2 className="font-display text-xl sm:text-2xl text-[#EAD4A6]">
              The Crown, the Briar-Thorn & the Tide
            </h2>
            <p className="font-serif text-xs sm:text-sm text-[#D4C3A9] leading-relaxed">
              Struck into obsidian and crimson wax across every official roll of Æverwick: the silver crown crossed by a blackthorn branch above three Channel waves.
            </p>
          </div>
        </div>
        <WaxSeal initials="Æ · R" variant="crimson" size="md" />
      </div>

      {/* Museum Portrait & Artwork Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plates.map((plate) => (
          <article
            key={plate.id}
            className="relative bg-[#120C09] border-2 border-[#6B4E2E]/80 hover:border-[#C5A059] rounded-sm p-3.5 shadow-2xl flex flex-col justify-between transition-all duration-300 group"
          >
            <CornerFiligree className="pointer-events-none absolute top-1.5 left-1.5 w-6 h-6 text-[#C5A059]/45" />
            <CornerFiligree className="pointer-events-none absolute top-1.5 right-1.5 w-6 h-6 rotate-90 text-[#C5A059]/45" />

            <div>
              <div
                onClick={() => setSelectedPlate(plate)}
                className="relative aspect-[4/5] w-full overflow-hidden border border-[#C5A059]/35 bg-[#090504] cursor-pointer"
              >
                <img
                  src={plate.imageUrl}
                  alt={plate.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (plate.fallbackUrl && !e.currentTarget.dataset.fallbackApplied) {
                      e.currentTarget.dataset.fallbackApplied = 'true';
                      e.currentTarget.src = plate.fallbackUrl;
                    }
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090504] via-transparent to-transparent opacity-70" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#0B0705]/90 border border-[#C5A059]/40 text-[10px] font-mono text-[#E5C287]">
                  {plate.plateNumber}
                </span>
              </div>

              <div className="pt-4 px-1 space-y-1.5">
                <span className="text-[10px] font-display uppercase tracking-widest text-[#C5A059]">
                  {plate.category}
                </span>
                <h3 className="font-display text-lg text-[#EAD4A6] font-semibold">
                  {plate.title}
                </h3>
                <p className="font-serif italic text-xs text-[#B89F7D]">
                  {plate.subtitle}
                </p>
                <p className="font-serif text-xs text-[#D4C3A9] leading-relaxed pt-1">
                  {plate.caption}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#C5A059]/20 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedPlate(plate)}
                className="text-xs font-display uppercase tracking-wider text-[#C5A059] hover:text-[#EAD4A6] cursor-pointer"
              >
                Inspect Plate
              </button>
              {plate.targetSection && (
                <button
                  type="button"
                  onClick={() => onNavigateSection(plate.targetSection)}
                  className="inline-flex items-center gap-1 text-xs font-display uppercase tracking-wider text-[#D8C3A5] hover:text-[#FFF3D6] cursor-pointer"
                >
                  <span>
                    {plate.targetSection === 'characters'
                      ? 'Dossier'
                      : plate.targetSection === 'realm'
                      ? 'Realm Map'
                      : 'Chamber'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Quick Links */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={() => onNavigateSection('characters')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-widest cursor-pointer"
        >
          <Users className="w-4 h-4 text-[#EAD4A6]" />
          <span>Explore Character Archive</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('realm')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#140D0A] hover:bg-[#1F140F] text-[#EAD4A6] border border-[#C5A059]/50 text-xs font-display uppercase tracking-widest cursor-pointer"
        >
          <Compass className="w-4 h-4 text-[#C5A059]" />
          <span>View Interactive Realm Map</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('poet')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#140D0A] hover:bg-[#1F140F] text-[#EAD4A6] border border-[#C5A059]/50 text-xs font-display uppercase tracking-widest cursor-pointer"
        >
          <Feather className="w-4 h-4 text-[#C5A059]" />
          <span>Behind the Quill</span>
        </button>
      </div>

      {/* Plate Lightbox Modal */}
      {selectedPlate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={() => setSelectedPlate(null)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-3xl bg-[#120C09] border-2 border-[#C5A059]/70 rounded-sm p-4 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#C5A059]/25 pb-3">
              <div>
                <span className="text-[10px] font-mono text-[#C5A059] uppercase tracking-widest">
                  {selectedPlate.plateNumber} · {selectedPlate.category}
                </span>
                <h3 className="font-display text-lg sm:text-xl text-[#EAD4A6]">
                  {selectedPlate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlate(null)}
                className="p-1.5 text-[#A88B63] hover:text-[#EAD4A6] cursor-pointer"
                aria-label="Close plate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-hidden border border-[#C5A059]/35 bg-[#090504] flex items-center justify-center">
              <img
                key={selectedPlate.id}
                src={selectedPlate.imageUrl}
                alt={selectedPlate.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (selectedPlate.fallbackUrl && !e.currentTarget.dataset.fallbackApplied) {
                    e.currentTarget.dataset.fallbackApplied = 'true';
                    e.currentTarget.src = selectedPlate.fallbackUrl;
                  }
                }}
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>

            <p className="font-serif italic text-sm text-[#D4C3A9] text-center">
              {selectedPlate.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
