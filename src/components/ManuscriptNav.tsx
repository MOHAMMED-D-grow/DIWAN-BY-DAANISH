import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  BookOpen,
  Sliders,
  Maximize2,
  Menu,
  X,
  Compass,
  Crown,
  Users,
  Scroll,
  Clock,
  Castle,
  Flame,
  FileQuestion,
  Feather,
  Shield,
  Image as ImageIcon,
  ExternalLink,
} from 'lucide-react';
import { ActiveSection } from '../App';

interface NavCategoryItem {
  id: ActiveSection;
  label: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
}

interface NavCategory {
  title: string;
  items: NavCategoryItem[];
}

interface ManuscriptNavProps {
  activeSection: ActiveSection;
  onNavigateSection: (section: ActiveSection) => void;
  onOpenReadingSettings: () => void;
  onEnterFocusMode: () => void;
  darkMode: boolean;
}

export const NAV_CATEGORIES: Record<string, NavCategory> = {
  discover: {
    title: 'DISCOVER',
    items: [
      {
        id: 'home',
        label: 'Kingdom Home',
        description: 'Literary archive overview & introduction to Æverwick',
        icon: <Castle className="w-4 h-4 text-[#C5A059]" />,
      },
      {
        id: 'about',
        label: 'About the Archive',
        description: 'Literary philosophy, purpose & vision of Diwan by Daanish',
        icon: <Scroll className="w-4 h-4 text-[#E5C287]" />,
      },
      {
        id: 'chronicles',
        label: 'The Chronicles',
        description: 'A Curse in 1575 – The Leal Effect & narrative premises',
        icon: <BookOpen className="w-4 h-4 text-[#D9B671]" />,
        badge: 'Core Story',
      },
      {
        id: 'poet',
        label: 'Behind the Quill',
        description: 'Creative philosophy, inspirations & writing process by Daanish',
        icon: <Feather className="w-4 h-4 text-[#C5A059]" />,
      },
    ],
  },
  realm: {
    title: 'THE REALM',
    items: [
      {
        id: 'realm',
        label: 'The Realm Map',
        description: 'Interactive cartography of the lost island & landmarks',
        icon: <Compass className="w-4 h-4 text-[#7DD3FC]" />,
      },
      {
        id: 'characters',
        label: 'Character Archive',
        description: 'Dossiers of Sir D. Everhart, Princess Celestine & Chancellor Voss',
        icon: <Users className="w-4 h-4 text-[#CBD5E1]" />,
      },
      {
        id: 'bloodline',
        label: 'House of Thornrose',
        description: 'Royal bloodline, eight monarchs & succession tree',
        icon: <Crown className="w-4 h-4 text-[#EAD4A6]" />,
      },
      {
        id: 'the-fall',
        label: 'The Fall (1575)',
        description: 'The siege, council crisis & November disaster',
        icon: <Flame className="w-4 h-4 text-[#F87171]" />,
      },
      {
        id: 'leal-effect',
        label: 'The Leal Effect',
        description: 'The philosophical doctrine of unbreakable devotion',
        icon: <Shield className="w-4 h-4 text-[#E5C287]" />,
      },
    ],
  },
  archive: {
    title: 'THE HIDDEN ARCHIVE',
    items: [
      {
        id: 'gallery',
        label: 'Archival Gallery',
        description: 'Character portraits, heraldic emblems & realm visuals',
        icon: <ImageIcon className="w-4 h-4 text-[#E5C287]" />,
      },
      {
        id: 'timeline',
        label: 'Historical Timeline',
        description: 'Four centuries of chronicles: 1189 through 1575',
        icon: <Clock className="w-4 h-4 text-[#C5A059]" />,
      },
      {
        id: 'unresolved',
        label: 'Archival Mysteries',
        description: 'Unsolved historical cases & recorded theories',
        icon: <FileQuestion className="w-4 h-4 text-[#CBD5E1]" />,
        badge: '3 Enigmas',
      },
      {
        id: 'archive',
        label: 'Historical Records',
        description: 'Chancery charters, customs rolls & artifact catalogue',
        icon: <Scroll className="w-4 h-4 text-[#C5A059]" />,
      },
      {
        id: 'instagram',
        label: 'Instagram · @diwanbydaanish',
        description: 'Selected poetic lines, excerpts & new publications',
        icon: <ExternalLink className="w-4 h-4 text-[#EAD4A6]" />,
      },
    ],
  },
};

export const ManuscriptNav: React.FC<ManuscriptNavProps> = ({
  activeSection,
  onNavigateSection,
  onOpenReadingSettings,
  onEnterFocusMode,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>('discover');
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isCategoryActive = (categoryKey: string) => {
    const category = NAV_CATEGORIES[categoryKey];
    if (!category) return false;
    return category.items.some((item) => item.id === activeSection);
  };

  const handleSelectNav = (sectionId: ActiveSection) => {
    onNavigateSection(sectionId);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0705]/95 backdrop-blur-md border-b border-[#C5A059]/25 shadow-2xl">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 py-2.5 sm:py-3"
      >
        {/* ZONE 1: BRAND WORDMARK */}
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            handleSelectNav('home');
          }}
          className="group flex items-center gap-2 font-display text-sm sm:text-base font-semibold tracking-[0.16em] text-[#EAD4A6] hover:text-[#FFF3D6] transition-colors whitespace-nowrap shrink-0"
        >
          <span className="relative">
            DIWAN BY DAANISH
            <span className="block h-px w-0 group-hover:w-full bg-[#C5A059] transition-all duration-300" />
          </span>
          <span className="text-[10px] text-[#C5A059] font-serif italic hidden lg:inline tracking-wider border-l border-[#C5A059]/30 pl-2">
            Anno 1575
          </span>
        </a>

        {/* ZONE 2: THE THREE EXPANDABLE CATEGORIES (DESKTOP) */}
        <nav
          aria-label="Literary Archive Sections"
          className="hidden md:flex items-center gap-2 lg:gap-4 text-xs font-display tracking-[0.14em]"
        >
          {Object.entries(NAV_CATEGORIES).map(([key, category]) => {
            const isOpen = openDropdown === key;
            const hasActiveItem = isCategoryActive(key);

            return (
              <div key={key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : key)}
                  onMouseEnter={() => setOpenDropdown(key)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs transition-all cursor-pointer ${
                    hasActiveItem
                      ? 'text-[#F5E6CC] bg-[#3A1417]/70 border border-[#C5A059]/60 font-bold shadow-xs'
                      : isOpen
                      ? 'text-[#EAD4A6] bg-[#1A120E] border border-[#C5A059]/30'
                      : 'text-[#B89F7D] hover:text-[#EAD4A6] hover:bg-[#160E0B] border border-transparent'
                  }`}
                >
                  <span>{category.title}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 text-[#C5A059] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    onMouseLeave={() => setOpenDropdown(null)}
                    className="absolute top-full left-0 mt-1.5 w-72 sm:w-80 p-2 bg-[#120C09]/98 backdrop-blur-md border border-[#C5A059]/50 rounded-sm shadow-2xl z-50 animate-fade-in"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#8F775A] px-3 py-1 border-b border-[#C5A059]/20 flex items-center justify-between">
                      <span>{category.title}</span>
                      <span>1575 Codex</span>
                    </div>

                    <div className="space-y-1 pt-1.5">
                      {category.items.map((item) => {
                        const isSelected = activeSection === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelectNav(item.id)}
                            className={`w-full text-left p-2.5 rounded-xs transition-colors cursor-pointer flex items-start gap-3 ${
                              isSelected
                                ? 'bg-[#4A151B] text-[#F5E6CC] border border-[#C5A059]/60'
                                : 'hover:bg-[#1C130E] text-[#CDB896]'
                            }`}
                          >
                            <span className="p-1.5 bg-[#090504] border border-[#6B4E2E]/40 rounded-xs shrink-0 mt-0.5">
                              {item.icon}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-display text-xs tracking-wider font-semibold text-[#EAD4A6] block truncate">
                                  {item.label}
                                </span>
                                {item.badge && (
                                  <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#5C1D24] text-[#F5E6CC] border border-[#C5A059]/40 rounded-xs">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="font-serif italic text-[11px] text-[#A88B63] line-clamp-1 leading-snug">
                                {item.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* ZONE 3: INSTAGRAM PORTAL CTA + COMPACT DESK SETTINGS */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleSelectNav('instagram')}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 bg-[#4A151B] hover:bg-[#631C24] text-[#F5E6CC] border border-[#C5A059] shadow-md text-xs font-display uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap"
            title="Visit the @diwanbydaanish Instagram portal for poetic excerpts & updates"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#E5C287]" />
            <span className="hidden sm:inline">@diwanbydaanish</span>
            <span className="sm:hidden">Instagram</span>
          </button>

          <button
            type="button"
            onClick={onOpenReadingSettings}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#140D0A] hover:bg-[#1F140F] text-[#D8C3A5] hover:text-[#FFF3D6] border border-[#C5A059]/35 hover:border-[#C5A059] transition-colors rounded-xs text-xs font-display tracking-wider uppercase cursor-pointer"
            title="Open desk settings: candlelight, vellum surface, ambient music, and archive shortcuts"
          >
            <Sliders className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="hidden lg:inline">Reading Desk</span>
          </button>

          <button
            type="button"
            onClick={onEnterFocusMode}
            className="hidden xl:inline-flex items-center justify-center p-1.5 bg-[#140D0A] hover:bg-[#1F140F] text-[#B89F7D] hover:text-[#EAD4A6] border border-[#C5A059]/30 hover:border-[#C5A059] transition-colors rounded-xs cursor-pointer"
            title="Enter distraction-free viewing mode (Esc to exit)"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#C5A059]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation drawer"
            className="md:hidden inline-flex items-center justify-center p-1.5 text-[#EAD4A6] bg-[#140D0A] border border-[#C5A059]/40 hover:border-[#C5A059] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE ACCORDION NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#C5A059]/25 bg-[#120C09] px-4 py-3 space-y-3 max-h-[85vh] overflow-y-auto"
        >
          {/* Quick Jump on Mobile */}
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-[#C5A059]/20">
            <button
              type="button"
              onClick={() => handleSelectNav('chronicles')}
              className="p-2 text-center bg-[#4A151B] text-[#F5E6CC] border border-[#C5A059] text-xs font-display uppercase tracking-wider"
            >
              The Chronicles
            </button>
            <button
              type="button"
              onClick={() => handleSelectNav('instagram')}
              className="p-2 text-center bg-[#1A120E] text-[#EAD4A6] border border-[#6B4E2E]/60 text-xs font-display uppercase tracking-wider"
            >
              @diwanbydaanish
            </button>
          </div>

          {Object.entries(NAV_CATEGORIES).map(([key, category]) => {
            const isExpanded = expandedMobileCategory === key;

            return (
              <div key={key} className="border border-[#6B4E2E]/40 rounded-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedMobileCategory(isExpanded ? null : key)}
                  className="w-full flex items-center justify-between p-3 bg-[#18110D] text-xs font-display tracking-[0.16em] uppercase text-[#EAD4A6] font-semibold"
                >
                  <span>{category.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C5A059] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="p-2 bg-[#0F0A07] space-y-1">
                    {category.items.map((item) => {
                      const isSelected = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectNav(item.id)}
                          className={`w-full text-left p-2 rounded-xs flex items-center justify-between text-xs ${
                            isSelected
                              ? 'bg-[#4A151B] text-[#F5E6CC] font-bold border border-[#C5A059]/40'
                              : 'text-[#CDB896] hover:bg-[#1A110D]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            {item.icon}
                            <span>{item.label}</span>
                          </span>
                          {item.badge && (
                            <span className="text-[9px] font-mono px-1 bg-[#5C1D24] text-[#F5E6CC] rounded-xs">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-2 border-t border-[#C5A059]/20">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReadingSettings();
              }}
              className="w-full p-2.5 text-center text-xs font-display tracking-widest uppercase bg-[#18110D] hover:bg-[#241712] text-[#EAD4A6] border border-[#C5A059]/40 flex items-center justify-center gap-2"
            >
              <Sliders className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Open Reading Desk Settings</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
