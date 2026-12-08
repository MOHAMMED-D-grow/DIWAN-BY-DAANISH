import { useState, useEffect, useCallback } from 'react';
import {
  Minimize2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sliders,
} from 'lucide-react';
import { OpeningCover } from './components/OpeningCover';
import { CharacterIntroSequence } from './components/CharacterIntroSequence';
import { PoetChamberView } from './components/PoetChamberView';
import { AboutArchiveView } from './components/AboutArchiveView';
import { ChroniclesView } from './components/ChroniclesView';
import { GalleryView } from './components/GalleryView';
import { InstagramPortalView } from './components/InstagramPortalView';
import { ManuscriptDivider } from './components/OrnamentalSVGs';
import { PageTurnWrapper, TurnDirection } from './components/PageTurnWrapper';
import { ManuscriptNav } from './components/ManuscriptNav';
import { ReadingSettingsModal } from './components/ReadingSettingsModal';

// Literary Universe Components
import { AeverwickHome } from './components/AeverwickHome';
import { InteractiveRealmMap } from './components/InteractiveRealmMap';
import { RoyalBloodlineView } from './components/RoyalBloodlineView';
import { CharactersView } from './components/CharactersView';
import { RoyalArchiveView } from './components/RoyalArchiveView';
import { HistoricalTimelineView } from './components/HistoricalTimelineView';
import { TheFallOfAeverwickView } from './components/TheFallOfAeverwickView';
import { TheLealEffectView } from './components/TheLealEffectView';
import { UnresolvedCasesView } from './components/UnresolvedCasesView';

export type ActiveSection =
  | 'home'
  | 'about'
  | 'chronicles'
  | 'realm'
  | 'bloodline'
  | 'characters'
  | 'archive'
  | 'timeline'
  | 'the-fall'
  | 'leal-effect'
  | 'gallery'
  | 'unresolved'
  | 'poet'
  | 'instagram'
  | 'cover';

export type IntroStage = 'cover' | 'characters' | 'complete';

const SECTION_ORDER: ActiveSection[] = [
  'home',
  'about',
  'chronicles',
  'realm',
  'bloodline',
  'characters',
  'the-fall',
  'leal-effect',
  'archive',
  'timeline',
  'unresolved',
  'gallery',
  'poet',
  'instagram',
];

export interface SlideMetadata {
  id: ActiveSection;
  title: string;
  folio: string;
}

export const SLIDE_SEQUENCE: SlideMetadata[] = [
  { id: 'home', title: 'The Lost Kingdom', folio: 'Folio I' },
  { id: 'about', title: 'About the Archive', folio: 'Folio II' },
  { id: 'chronicles', title: 'The Chronicles', folio: 'Folio III' },
  { id: 'realm', title: 'The Realm Map', folio: 'Folio IV' },
  { id: 'bloodline', title: 'House of Thornrose', folio: 'Folio V' },
  { id: 'characters', title: 'Character Archive', folio: 'Folio VI' },
  { id: 'the-fall', title: 'The Fall of 1575', folio: 'Folio VII' },
  { id: 'leal-effect', title: 'The Leal Effect', folio: 'Folio VIII' },
  { id: 'archive', title: 'Royal Archive', folio: 'Folio IX' },
  { id: 'timeline', title: 'Historical Timeline', folio: 'Folio X' },
  { id: 'unresolved', title: 'Archival Mysteries', folio: 'Folio XI' },
  { id: 'gallery', title: 'Archival Gallery', folio: 'Folio XII' },
  { id: 'poet', title: 'Behind the Quill', folio: 'Folio XIII' },
  { id: 'instagram', title: 'Instagram · @diwanbydaanish', folio: 'Folio XIV' },
];

const STORAGE_KEYS = {
  SKIP_INTRO: 'diwan_skip_intro_v1',
  DARK_MODE: 'diwan_dark_reading_v1',
  LIGHT_LEVEL: 'diwan_light_intensity_v1',
};

function safeGetStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSetStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Parse URL hash parameters into application state.
 */
function parseLocationHash(): {
  section: ActiveSection;
  hasExplicitRoute: boolean;
} {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash) {
    return { section: 'home', hasExplicitRoute: false };
  }

  const parts = hash.split('/').filter(Boolean);
  const root = parts[0]?.toLowerCase();

  if (root === 'home') return { section: 'home', hasExplicitRoute: true };
  if (root === 'about') return { section: 'about', hasExplicitRoute: true };
  if (root === 'chronicles') return { section: 'chronicles', hasExplicitRoute: true };
  if (root === 'realm') return { section: 'realm', hasExplicitRoute: true };
  if (root === 'bloodline') return { section: 'bloodline', hasExplicitRoute: true };
  if (root === 'characters') return { section: 'characters', hasExplicitRoute: true };
  if (root === 'archive') return { section: 'archive', hasExplicitRoute: true };
  if (root === 'timeline') return { section: 'timeline', hasExplicitRoute: true };
  if (root === 'the-fall' || root === 'fall') return { section: 'the-fall', hasExplicitRoute: true };
  if (root === 'leal-effect' || root === 'leal') return { section: 'leal-effect', hasExplicitRoute: true };
  if (root === 'gallery') return { section: 'gallery', hasExplicitRoute: true };
  if (root === 'unresolved' || root === 'cases') return { section: 'unresolved', hasExplicitRoute: true };
  if (root === 'instagram') return { section: 'instagram', hasExplicitRoute: true };

  // Gracefully map legacy routes to The Chronicles introduction
  if (['poem', 'poems', 'manuscript', 'chapters', 'bookmarks', 'letters'].includes(root)) {
    return { section: 'chronicles', hasExplicitRoute: true };
  }

  if (root === 'poet' || root === 'behind-the-quill') {
    return { section: 'poet', hasExplicitRoute: true };
  }

  if (root === 'cover') {
    return { section: 'cover', hasExplicitRoute: true };
  }

  return { section: 'home', hasExplicitRoute: false };
}

export default function App() {
  const initialRoute = parseLocationHash();

  const [skipIntroPref, setSkipIntroPref] = useState<boolean>(() =>
    safeGetStorage<boolean>(STORAGE_KEYS.SKIP_INTRO, false)
  );

  // Whenever a user opens the website, ensure the first thing visible is the closed book cover.
  const [introStage, setIntroStage] = useState<IntroStage>('cover');

  const [activeSection, setActiveSection] = useState<ActiveSection>(
    initialRoute.section === 'cover' ? 'home' : initialRoute.section
  );
  const [sectionTurnDir, setSectionTurnDir] = useState<TurnDirection>('next');

  const [selectedArchiveId, setSelectedArchiveId] = useState<string>('arch-a001');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>('');

  // Ambient Experience States
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    safeGetStorage<boolean>(STORAGE_KEYS.DARK_MODE, false)
  );
  const [lightIntensity, setLightIntensity] = useState<number>(() =>
    safeGetStorage<number>(STORAGE_KEYS.LIGHT_LEVEL, 100)
  );
  const [distractionFree, setDistractionFree] = useState<boolean>(false);
  const [isReadingSettingsOpen, setIsReadingSettingsOpen] = useState<boolean>(false);

  // Sync URL hash when section changes
  const updateUrlHash = useCallback(
    (
      section: ActiveSection,
      replace = false
    ) => {
      const nextHash = `#/${section}`;

      if (window.location.hash !== nextHash) {
        if (replace) {
          window.history.replaceState(null, '', nextHash);
        } else {
          window.location.hash = nextHash;
        }
      }
    },
    []
  );

  // Listen to browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseLocationHash();
      setActiveSection((prev) => {
        const oldIdx = SECTION_ORDER.indexOf(prev);
        const newIdx = SECTION_ORDER.indexOf(parsed.section);
        setSectionTurnDir(newIdx >= oldIdx ? 'next' : 'prev');
        return parsed.section;
      });
      if (parsed.section === 'cover') {
        setIntroStage('cover');
      } else {
        setIntroStage('complete');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.DARK_MODE, darkMode);
  }, [darkMode]);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.LIGHT_LEVEL, lightIntensity);
  }, [lightIntensity]);

  // Allow exiting Distraction-Free Mode with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && distractionFree) {
        setDistractionFree(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [distractionFree]);

  const handleToggleSkipIntro = (skip: boolean) => {
    setSkipIntroPref(skip);
    safeSetStorage(STORAGE_KEYS.SKIP_INTRO, skip);
  };

  const handleNavigateSection = (section: ActiveSection, preserveCharacterSelection = false) => {
    if (section === 'characters' && !preserveCharacterSelection) {
      setSelectedCharacterId('');
    }
    const oldIdx = SECTION_ORDER.indexOf(activeSection);
    const newIdx = SECTION_ORDER.indexOf(section);
    setSectionTurnDir(newIdx >= oldIdx ? 'next' : 'prev');
    setActiveSection(section);
    updateUrlHash(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseBook = () => {
    setActiveSection('home');
    setSelectedArchiveId('arch-a001');
    setSelectedCharacterId('');
    setDistractionFree(false);
    setIntroStage('cover');
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  // Determine current slide and adjacent slides for LOOK BACK & TURN OVER
  const currentSlideIndex = SLIDE_SEQUENCE.findIndex((s) => s.id === activeSection);
  const safeSlideIndex = currentSlideIndex >= 0 ? currentSlideIndex : 0;
  const prevSlide = safeSlideIndex > 0 ? SLIDE_SEQUENCE[safeSlideIndex - 1] : null;
  const nextSlide = safeSlideIndex < SLIDE_SEQUENCE.length - 1 ? SLIDE_SEQUENCE[safeSlideIndex + 1] : null;

  const handleLookBack = () => {
    if (prevSlide) {
      handleNavigateSection(prevSlide.id);
    } else {
      handleNavigateSection(SLIDE_SEQUENCE[SLIDE_SEQUENCE.length - 1].id);
    }
  };

  const handleTurnOver = () => {
    if (nextSlide) {
      handleNavigateSection(nextSlide.id);
    } else {
      handleNavigateSection(SLIDE_SEQUENCE[0].id);
    }
  };

  // Stage 1: Full-screen 1575 library entrance & leather cover
  if (introStage === 'cover') {
    return (
      <OpeningCover
        onOpenComplete={() => {
          setIntroStage('complete');
          const dest = activeSection === 'cover' ? 'home' : activeSection;
          setActiveSection(dest);
          updateUrlHash(dest, true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSkipAll={() => {
          setIntroStage('complete');
          const dest = activeSection === 'cover' ? 'home' : activeSection;
          setActiveSection(dest);
          updateUrlHash(dest, true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        skipIntroSaved={skipIntroPref}
        onToggleSkipPreference={handleToggleSkipIntro}
      />
    );
  }

  // Stage 2: Character Introduction Sequence (Sir D. Everhart -> Princess Celestine Thornrose)
  if (introStage === 'characters') {
    return (
      <CharacterIntroSequence
        onComplete={() => {
          setSectionTurnDir('next');
          setIntroStage('complete');
          setActiveSection('home');
          updateUrlHash('home', true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSkip={() => {
          setSectionTurnDir('next');
          setIntroStage('complete');
          setActiveSection('home');
          updateUrlHash('home', true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col wooden-desk-surface text-[#EADCC9] relative selection:bg-[#5C1D24] selection:text-[#F5EBD6]">
      {/* Subtle Ambient Candlelight Vignette Across Library Desk */}
      <div
        className="pointer-events-none fixed inset-0 z-0 animate-candle"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, rgba(212, 152, 72, 0.1) 0%, rgba(12, 8, 6, 0.78) 85%)',
        }}
        aria-hidden="true"
      />

      {/* TOP NAVIGATION BAR */}
      {!distractionFree && (
        <ManuscriptNav
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
          onOpenReadingSettings={() => setIsReadingSettingsOpen(true)}
          onEnterFocusMode={() => setDistractionFree(true)}
          darkMode={darkMode}
        />
      )}

      {/* COMPACT READING SETTINGS INTERFACE */}
      <ReadingSettingsModal
        isOpen={isReadingSettingsOpen}
        onClose={() => setIsReadingSettingsOpen(false)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        lightIntensity={lightIntensity}
        onChangeLightIntensity={setLightIntensity}
        onEnterFocusMode={() => setDistractionFree(true)}
        onNavigateSection={handleNavigateSection}
        onCloseBook={handleCloseBook}
        activeSection={activeSection}
      />

      {/* SLIM ARCHIVAL CONTEXT BAR */}
      {!distractionFree && (
        <div className="relative z-20 border-b border-[#C5A059]/15 bg-[#100B08]/90 backdrop-blur-xs">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B89F7D]">
            {/* Left: Current Folio & Navigation Breadcrumb */}
            <div className="flex items-center gap-2 text-[11px] font-display uppercase tracking-wider text-[#A88B63] truncate">
              <span className="text-[#C5A059] font-bold">
                {SLIDE_SEQUENCE[safeSlideIndex]?.folio || 'Folio'}:
              </span>
              <span className="text-[#EAD4A6] truncate">
                {SLIDE_SEQUENCE[safeSlideIndex]?.title || 'The Archive'}
              </span>
              <span className="hidden sm:inline text-[#6B4E2E]">·</span>
              <span className="hidden sm:inline font-serif italic lowercase text-[#9E8566]">
                diwan by daanish
              </span>
            </div>

            {/* Right: Quick Context Actions */}
            <div className="flex items-center gap-3 text-xs">
              <div className="hidden sm:inline-flex items-center gap-2 text-[11px] font-display uppercase tracking-wider text-[#A88B63]">
                <button
                  type="button"
                  onClick={() => handleNavigateSection('chronicles')}
                  className={`hover:text-[#EAD4A6] cursor-pointer ${activeSection === 'chronicles' ? 'text-[#C5A059] font-bold' : ''}`}
                >
                  Chronicles
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => handleNavigateSection('gallery')}
                  className={`hover:text-[#EAD4A6] cursor-pointer ${activeSection === 'gallery' ? 'text-[#C5A059] font-bold' : ''}`}
                >
                  Gallery
                </button>
                <span>/</span>
                <a
                  href="https://www.instagram.com/diwanbydaanish/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A059] hover:text-[#FFF3D6] hover:underline"
                >
                  @diwanbydaanish
                </a>
              </div>

              <button
                type="button"
                onClick={() => setIsReadingSettingsOpen(true)}
                className="inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-wider text-[#C5A059] hover:text-[#FFF3D6] cursor-pointer"
                title="Adjust candlelight, vellum surface, or music"
              >
                <Sliders className="w-3 h-3" />
                <span className="hidden md:inline">Desk Settings</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Exit Control When in Distraction-Free Reading Mode */}
      {distractionFree && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1.5 text-xs font-display tracking-wider uppercase bg-[#140D0A]/90 text-[#EAD4A6] border border-[#C5A059]/40 hover:border-[#C5A059] shadow-lg cursor-pointer whitespace-nowrap"
          >
            {darkMode ? 'Parchment' : 'Dark Vellum'}
          </button>
          <button
            type="button"
            onClick={() => setDistractionFree(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-display tracking-wider uppercase bg-[#4A151B] text-[#F5E6CC] border border-[#C5A059]/60 shadow-lg cursor-pointer whitespace-nowrap"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Exit Focus Mode</span>
          </button>
        </div>
      )}

      {/* MAIN CONTENT STAGE */}
      <main className="relative z-10 flex-1 flex flex-col justify-center overflow-x-hidden">
        <PageTurnWrapper
          pageKey={`section-${activeSection}`}
          direction={sectionTurnDir}
          darkMode={darkMode}
        >
          {/* SECTION 1: KINGDOM HOME */}
          {activeSection === 'home' && (
            <AeverwickHome
              onNavigateSection={handleNavigateSection}
            />
          )}

          {/* SECTION 2: ABOUT THE ARCHIVE */}
          {activeSection === 'about' && (
            <AboutArchiveView
              onNavigateSection={handleNavigateSection}
              darkMode={darkMode}
              lightIntensity={lightIntensity}
            />
          )}

          {/* SECTION 3: THE CHRONICLES */}
          {activeSection === 'chronicles' && (
            <ChroniclesView
              onNavigateSection={handleNavigateSection}
              darkMode={darkMode}
              lightIntensity={lightIntensity}
            />
          )}

          {/* SECTION 4: THE REALM (INTERACTIVE MAP) */}
          {activeSection === 'realm' && (
            <InteractiveRealmMap
              darkMode={darkMode}
              onNavigateToArtifact={(artId) => {
                setSelectedArchiveId(artId);
                handleNavigateSection('archive');
              }}
            />
          )}

          {/* SECTION 5: ROYAL BLOODLINE */}
          {activeSection === 'bloodline' && (
            <RoyalBloodlineView
              onNavigateToArchive={(artId) => {
                setSelectedArchiveId(artId);
                handleNavigateSection('archive');
              }}
              onNavigateToCharacter={(charId) => {
                setSelectedCharacterId(charId);
                handleNavigateSection('characters', true);
              }}
            />
          )}

          {/* SECTION 6: CHARACTER ARCHIVE */}
          {activeSection === 'characters' && (
            <CharactersView
              initialCharacterId={selectedCharacterId}
              onNavigateToArchive={(artId) => {
                setSelectedArchiveId(artId);
                handleNavigateSection('archive');
              }}
            />
          )}

          {/* SECTION 7: ROYAL ARCHIVE */}
          {activeSection === 'archive' && (
            <RoyalArchiveView
              initialArtifactId={selectedArchiveId}
            />
          )}

          {/* SECTION 8: HISTORICAL TIMELINE */}
          {activeSection === 'timeline' && (
            <HistoricalTimelineView
              onNavigateToArchive={(artId) => {
                setSelectedArchiveId(artId);
                handleNavigateSection('archive');
              }}
              onNavigateToMonarch={() => handleNavigateSection('bloodline')}
            />
          )}

          {/* SECTION 9: THE FALL OF ÆVERWICK */}
          {activeSection === 'the-fall' && (
            <TheFallOfAeverwickView
              onNavigateToArchive={(artId) => {
                setSelectedArchiveId(artId);
                handleNavigateSection('archive');
              }}
            />
          )}

          {/* SECTION 10: THE LEAL EFFECT */}
          {activeSection === 'leal-effect' && (
            <TheLealEffectView />
          )}

          {/* SECTION 11: UNRESOLVED CASES */}
          {activeSection === 'unresolved' && (
            <UnresolvedCasesView />
          )}

          {/* SECTION 13: ARCHIVAL GALLERY */}
          {activeSection === 'gallery' && (
            <GalleryView
              onNavigateSection={handleNavigateSection}
            />
          )}

          {/* SECTION 14: BEHIND THE QUILL */}
          {activeSection === 'poet' && (
            <PoetChamberView
              onReturnToManuscript={() => handleNavigateSection('chronicles')}
              darkMode={darkMode}
              lightIntensity={lightIntensity}
            />
          )}

          {/* SECTION 15: INSTAGRAM PORTAL (@diwanbydaanish) */}
          {activeSection === 'instagram' && (
            <InstagramPortalView
              onNavigateSection={handleNavigateSection}
              darkMode={darkMode}
              lightIntensity={lightIntensity}
            />
          )}
        </PageTurnWrapper>
      </main>

      {/* ARCHIVAL COLOPHON FOOTER */}
      {!distractionFree && (
        <footer className="relative z-10 border-t border-[#C5A059]/20 bg-[#0B0705]/95 pt-10 pb-28 px-4 sm:px-6 mt-12">
          <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-4">
            <p className="font-display text-lg sm:text-xl tracking-[0.25em] text-[#EAD4A6]">
              DIWAN BY DAANISH · THE REALM OF ÆVERWICK
            </p>

            <blockquote className="font-serif italic text-base sm:text-lg text-[#C8B294]">
              “What the tide conceals, time shall inherit.”
            </blockquote>

            <ManuscriptDivider className="w-40 h-5 text-[#C5A059]/60" />

            {/* Quick Archive Nav Links */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-display text-[#B89F7D]">
              <button
                type="button"
                onClick={() => handleNavigateSection('home')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer"
              >
                Kingdom Home
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNavigateSection('about')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer"
              >
                About Archive
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNavigateSection('chronicles')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer"
              >
                The Chronicles
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNavigateSection('characters')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer"
              >
                Character Archive
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNavigateSection('realm')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer"
              >
                The Realm Map
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNavigateSection('gallery')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer"
              >
                Gallery
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNavigateSection('poet')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer"
              >
                Behind the Quill
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNavigateSection('instagram')}
                className="hover:text-[#EAD4A6] hover:underline cursor-pointer font-bold text-[#EAD4A6]"
              >
                @diwanbydaanish
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#9E8566] pt-2 border-t border-[#C5A059]/15">
              <a
                href="https://www.instagram.com/diwanbydaanish/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D8C3A5] hover:text-[#FFF3D6] hover:underline transition-colors"
              >
                <span>Instagram · @diwanbydaanish</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.linkedin.com/in/mohammed-daanish-khan-b92290384"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D8C3A5] hover:text-[#FFF3D6] hover:underline transition-colors"
              >
                <span>LinkedIn · Mohammed Daanish Khan M N</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span aria-hidden="true">·</span>
              <span>A Curse in 1575 — The Leal Effect</span>
              <span aria-hidden="true">·</span>
              <span>
                © {new Date().getFullYear()} Diwan by Daanish. Fictional alternate-history literary universe.
              </span>
            </div>
          </div>
        </footer>
      )}

      {/* FIXED BOOK PAGE TURNING CONTROLS: LOOK BACK & TURN OVER */}
      <div className="fixed bottom-3 sm:bottom-6 left-3 sm:left-6 z-40 select-none">
        <button
          type="button"
          onClick={handleLookBack}
          className="group inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[#140D0A]/95 hover:bg-[#26140E] text-[#EAD4A6] hover:text-[#FFF3D6] border-2 border-[#C5A059]/75 hover:border-[#EAD4A6] shadow-[0_8px_30px_rgba(0,0,0,0.85)] backdrop-blur-md rounded-sm transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059]"
          title={prevSlide ? `Look back to ${prevSlide.title} (${prevSlide.folio})` : 'Look back to last folio'}
          aria-label="Look back to previous slide"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A059] group-hover:-translate-x-1 transition-transform" />
          <div className="text-left">
            <span className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase block leading-none">
              LOOK BACK
            </span>
            <span className="text-[9px] sm:text-[10px] font-serif italic text-[#A88B63] group-hover:text-[#C5A059] block pt-1 leading-none hidden sm:block">
              {prevSlide ? `${prevSlide.folio} · ${prevSlide.title}` : `${SLIDE_SEQUENCE[SLIDE_SEQUENCE.length - 1].folio} · ${SLIDE_SEQUENCE[SLIDE_SEQUENCE.length - 1].title}`}
            </span>
          </div>
        </button>
      </div>

      <div className="fixed bottom-3 sm:bottom-6 right-3 sm:right-6 z-40 select-none">
        <button
          type="button"
          onClick={handleTurnOver}
          className="group inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[#4A151B]/95 hover:bg-[#661D25] text-[#F5E6CC] hover:text-[#FFFFFF] border-2 border-[#C5A059] hover:border-[#F5E6CC] shadow-[0_8px_30px_rgba(0,0,0,0.85)] backdrop-blur-md rounded-sm transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059]"
          title={nextSlide ? `Turn over to ${nextSlide.title} (${nextSlide.folio})` : 'Turn over: Return to Folio I'}
          aria-label="Turn over to next slide"
        >
          <div className="text-right">
            <span className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase block leading-none">
              TURN OVER
            </span>
            <span className="text-[9px] sm:text-[10px] font-serif italic text-[#E5C99B] group-hover:text-[#FFFFFF] block pt-1 leading-none hidden sm:block">
              {nextSlide ? `${nextSlide.folio} · ${nextSlide.title}` : `${SLIDE_SEQUENCE[0].folio} · ${SLIDE_SEQUENCE[0].title}`}
            </span>
          </div>
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#D9B671] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
