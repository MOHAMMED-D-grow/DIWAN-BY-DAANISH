import React from 'react';
import {
  X,
  Flame,
  Sun,
  Moon,
  Maximize2,
  BookOpen,
  BookMarked,
  Users,
  Library,
  RotateCcw,
  Sliders,
  Volume2,
  Sparkles,
} from 'lucide-react';
import { CodexAudioBar } from './CodexAudioBar';
import { CornerFiligree } from './OrnamentalSVGs';

interface ReadingSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  lightIntensity: number;
  onChangeLightIntensity: (level: number) => void;
  onEnterFocusMode: () => void;
  onNavigateSection: (section: any) => void;
  onCloseBook: () => void;
  activeSection: string;
}

export const ReadingSettingsModal: React.FC<ReadingSettingsModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  onToggleDarkMode,
  lightIntensity,
  onChangeLightIntensity,
  onEnterFocusMode,
  onNavigateSection,
  onCloseBook,
  activeSection,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fade-in select-none">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card */}
      <div
        className={`relative z-10 w-full max-w-lg rounded-sm border-2 border-[#C5A059]/60 p-5 sm:p-7 shadow-2xl overflow-y-auto max-h-[90vh] ${
          darkMode ? 'parchment-dark' : 'parchment-light'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reading-settings-title"
      >
        <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-8 h-8 text-[#C5A059]/60" />
        <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-8 h-8 text-[#C5A059]/60 rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-8 h-8 text-[#C5A059]/60 -rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 w-8 h-8 text-[#C5A059]/60 rotate-180" />

        {/* Header */}
        <div className={`flex items-center justify-between pb-3 border-b ${darkMode ? 'border-[#C5A059]/30' : 'border-[#785937]/30'}`}>
          <div className="flex items-center gap-2">
            <Sliders className={`w-4 h-4 ${darkMode ? 'text-[#C5A059]' : 'text-[#5C1D24]'}`} />
            <h2
              id="reading-settings-title"
              className={`font-display text-sm sm:text-base tracking-[0.16em] uppercase font-semibold ${darkMode ? 'text-[#EAD4A6]' : 'text-[#1F150E]'}`}
            >
              Reading Desk Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`p-1.5 rounded-xs transition-colors cursor-pointer ${
              darkMode
                ? 'text-[#A88B63] hover:text-[#EAD4A6] hover:bg-[#C5A059]/10'
                : 'text-[#523A24] hover:text-[#1F150E] hover:bg-[#785937]/15'
            }`}
            aria-label="Close reading settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-6">
          {/* Section 1: Ambient Music & Device Routing */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-display uppercase tracking-widest flex items-center gap-1.5 ${darkMode ? 'text-[#C5A059]' : 'text-[#5C1D24] font-semibold'}`}>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Codex Audio & Bluetooth</span>
              </span>
              <span className={`text-[10px] font-mono ${darkMode ? 'text-[#8F775A]' : 'text-[#523A24]'}`}>Golden Brown · 432Hz</span>
            </div>
            <div className="p-3 bg-[#120C09]/80 border border-[#6B4E2E]/50 rounded-xs">
              <CodexAudioBar darkMode={darkMode} />
            </div>
          </div>

          <div className={`w-full h-px ${darkMode ? 'bg-[#C5A059]/20' : 'bg-[#785937]/25'}`} />

          {/* Section 2: Visual Reading Atmosphere */}
          <div className="space-y-3">
            <span className={`text-xs font-display uppercase tracking-widest block ${darkMode ? 'text-[#C5A059]' : 'text-[#5C1D24] font-semibold'}`}>
              Parchment & Light
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Parchment Mode Toggle */}
              <button
                type="button"
                onClick={onToggleDarkMode}
                className="flex items-center justify-between p-3 bg-[#140D0A]/90 hover:bg-[#1E140F] border border-[#6B4E2E]/60 hover:border-[#C5A059] transition-colors rounded-xs cursor-pointer text-left"
              >
                <div>
                  <span className="text-xs font-display tracking-wider text-[#EAD4A6] block">
                    Surface Tone
                  </span>
                  <span className="text-[11px] font-serif italic text-[#A88B63]">
                    {darkMode ? 'Nocturne Vellum' : 'Warm Aged Parchment'}
                  </span>
                </div>
                <div className="p-1.5 bg-[#1F140F] border border-[#C5A059]/40 rounded-xs">
                  {darkMode ? (
                    <Moon className="w-4 h-4 text-[#C5A059]" />
                  ) : (
                    <Sun className="w-4 h-4 text-[#D9B671]" />
                  )}
                </div>
              </button>

              {/* Distraction-Free Focus Mode */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnterFocusMode();
                }}
                className="flex items-center justify-between p-3 bg-[#140D0A]/90 hover:bg-[#1E140F] border border-[#6B4E2E]/60 hover:border-[#C5A059] transition-colors rounded-xs cursor-pointer text-left"
              >
                <div>
                  <span className="text-xs font-display tracking-wider text-[#EAD4A6] block">
                    Focus Mode
                  </span>
                  <span className="text-[11px] font-serif italic text-[#A88B63]">
                    Hide chrome & desk bars
                  </span>
                </div>
                <div className="p-1.5 bg-[#1F140F] border border-[#C5A059]/40 rounded-xs">
                  <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                </div>
              </button>
            </div>

            {/* Candlelight Intensity Slider */}
            <div className="p-3 bg-[#140D0A]/90 border border-[#6B4E2E]/60 rounded-xs space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-display text-[#EAD4A6]">
                  <Flame className="w-3.5 h-3.5 text-[#D99B4E]" />
                  <span>Candlelight Luminance</span>
                </span>
                <span className="font-mono text-[#C5A059] text-[11px]">
                  {lightIntensity}%
                </span>
              </div>
              <input
                type="range"
                min={65}
                max={115}
                step={5}
                value={lightIntensity}
                onChange={(e) => onChangeLightIntensity(Number(e.target.value))}
                aria-label="Adjust parchment reading brightness"
                className="w-full accent-[#C5A059] cursor-pointer h-1.5 bg-[#2B1B12] rounded-xs"
              />
              <div className="flex justify-between text-[10px] text-[#7A6448] font-serif italic">
                <span>Dim chamber</span>
                <span>Warm amber</span>
                <span>Bright lamp</span>
              </div>
            </div>
          </div>

          <div className={`w-full h-px ${darkMode ? 'bg-[#C5A059]/20' : 'bg-[#785937]/25'}`} />

          {/* Section 3: Literary Archive Chambers */}
          <div className="space-y-2.5">
            <span className={`text-xs font-display uppercase tracking-widest block ${darkMode ? 'text-[#C5A059]' : 'text-[#5C1D24] font-semibold'}`}>
              Archive Chambers
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  onNavigateSection('chronicles');
                  onClose();
                }}
                className={`p-2.5 text-left border rounded-xs transition-colors cursor-pointer flex items-center gap-2 ${
                  activeSection === 'chronicles'
                    ? 'bg-[#4A151B] border-[#C5A059] text-[#F5E6CC]'
                    : 'bg-[#140D0A] border-[#6B4E2E]/50 text-[#CDB896] hover:border-[#C5A059]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>The Chronicles</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSection('about');
                  onClose();
                }}
                className={`p-2.5 text-left border rounded-xs transition-colors cursor-pointer flex items-center gap-2 ${
                  activeSection === 'about'
                    ? 'bg-[#4A151B] border-[#C5A059] text-[#F5E6CC]'
                    : 'bg-[#140D0A] border-[#6B4E2E]/50 text-[#CDB896] hover:border-[#C5A059]'
                }`}
              >
                <Library className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>About Archive</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSection('gallery');
                  onClose();
                }}
                className={`p-2.5 text-left border rounded-xs transition-colors cursor-pointer flex items-center gap-2 ${
                  activeSection === 'gallery'
                    ? 'bg-[#4A151B] border-[#C5A059] text-[#F5E6CC]'
                    : 'bg-[#140D0A] border-[#6B4E2E]/50 text-[#CDB896] hover:border-[#C5A059]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Archival Gallery</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSection('characters');
                  onClose();
                }}
                className={`p-2.5 text-left border rounded-xs transition-colors cursor-pointer flex items-center gap-2 ${
                  activeSection === 'characters'
                    ? 'bg-[#4A151B] border-[#C5A059] text-[#F5E6CC]'
                    : 'bg-[#140D0A] border-[#6B4E2E]/50 text-[#CDB896] hover:border-[#C5A059]'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Character Archive</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSection('instagram');
                  onClose();
                }}
                className={`col-span-2 p-2.5 text-left border rounded-xs transition-colors cursor-pointer flex items-center gap-2 ${
                  activeSection === 'instagram'
                    ? 'bg-[#4A151B] border-[#C5A059] text-[#F5E6CC]'
                    : 'bg-[#140D0A] border-[#6B4E2E]/50 text-[#CDB896] hover:border-[#C5A059]'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Instagram · @diwanbydaanish (Poetic Excerpts)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-[#C5A059]/30 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            type="button"
            onClick={() => {
              onClose();
              onCloseBook();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-display tracking-widest uppercase bg-[#24130F] text-[#EAD4A6] hover:bg-[#3B1914] border border-[#C5A059]/40 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Close Tome (Cover)</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display tracking-widest uppercase font-semibold transition-colors cursor-pointer"
          >
            Apply & Return
          </button>
        </div>
      </div>
    </div>
  );
};
