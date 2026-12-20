import { useCallback, useEffect, useState } from 'react';
import { Maximize2, Minimize2, Printer } from 'lucide-react';
import { CHARACTERS } from './data/characters';
import { STORYBOOKS } from './data/stories';
import { SYMBOL_CONCEPTS } from './data/symbols';
import { GLOSSARY_ENTRIES, RESOURCES } from './data/resources';
import { useSpeechNarration } from './hooks/useSpeechNarration';
import type { NavSection } from './types';
import { TopNav } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { GuestsView } from './components/GuestsView';
import { StoriesView } from './components/StoriesView';
import { SymbolsView } from './components/SymbolsView';
import { ExploreView } from './components/ExploreView';
import { SearchOverlay } from './components/SearchOverlay';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [printMode, setPrintMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const speech = useSpeechNarration();

  // Sync print-friendly reading mode attribute for clean print styling
  useEffect(() => {
    document.body.setAttribute('data-print-mode', printMode ? 'true' : 'false');
    return () => {
      document.body.removeAttribute('data-print-mode');
    };
  }, [printMode]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Some embedded iframes restrict programmatic fullscreen
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  const navigate = useCallback(
    (section: NavSection) => {
      speech.stop();
      setActiveSection(section);
      if (section === 'guests') {
        setSelectedCharacterId(null);
      }
      if (section === 'stories') {
        setSelectedStoryId(null);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [speech]
  );

  const openCharacter = useCallback(
    (characterId: string) => {
      speech.stop();
      setSelectedCharacterId(characterId);
      setActiveSection('guests');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [speech]
  );

  const openStory = useCallback(
    (storyId: string) => {
      speech.stop();
      setSelectedStoryId(storyId);
      setActiveSection('stories');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [speech]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav
        activeSection={activeSection}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Quiet print-mode exit banner when toggled */}
      {printMode && (
        <div className="border-b border-[#d4d4d4] bg-[#f7f7f7] px-4 py-2 text-center text-xs text-[#222] no-print">
          <span>Print-friendly reading view is active. </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="ml-2 underline font-semibold cursor-pointer"
          >
            Print this page
          </button>
          <span className="mx-2">·</span>
          <button
            type="button"
            onClick={() => setPrintMode(false)}
            className="underline cursor-pointer"
          >
            Return to museum view
          </button>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-2 sm:px-6 lg:px-8">
        {activeSection === 'home' && (
          <HomeView
            characters={CHARACTERS}
            stories={STORYBOOKS}
            onSelectCharacter={openCharacter}
            onSelectStory={openStory}
            onNavigate={navigate}
            printMode={printMode}
            onTogglePrintMode={() => setPrintMode((prev) => !prev)}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
          />
        )}

        {activeSection === 'guests' && (
          <GuestsView
            characters={CHARACTERS}
            stories={STORYBOOKS}
            selectedCharacterId={selectedCharacterId}
            onSelectCharacter={setSelectedCharacterId}
            onOpenStory={openStory}
            speech={speech}
            printMode={printMode}
          />
        )}

        {activeSection === 'stories' && (
          <StoriesView
            stories={STORYBOOKS}
            characters={CHARACTERS}
            selectedStoryId={selectedStoryId}
            onSelectStory={setSelectedStoryId}
            onOpenCharacter={openCharacter}
            speech={speech}
          />
        )}

        {activeSection === 'symbols' && (
          <SymbolsView symbols={SYMBOL_CONCEPTS} speech={speech} />
        )}

        {activeSection === 'explore' && (
          <ExploreView
            resources={RESOURCES}
            glossary={GLOSSARY_ENTRIES}
            characters={CHARACTERS}
            onOpenCharacter={openCharacter}
            speech={speech}
          />
        )}
      </main>

      <footer className="border-t border-[#dfd4be] bg-[#f3ecde] no-print">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-lg space-y-2">
              <p className="font-display text-xl font-bold text-[#241d18]">
                The Apple Chronicles
              </p>
              <p className="text-xs leading-relaxed text-[#5c5047]">
                An illustrated educational knowledge hub prepared for the international Erasmus+
                workshop in Lithuania, delivered by two Greek expert teachers. All essential reading
                content is stored locally inside this site with no student accounts required.
              </p>
              <p className="text-xs italic text-[#5c5047]">
                Inspired by the banquet cartoon concept of Italian cartoonist Marco De Angelis.
                Reproduction of the original cartoon remains subject to artist permission.
              </p>
            </div>

            <div className="flex flex-col gap-3 text-xs text-[#4a3f37]">
              <div className="flex flex-wrap gap-4 font-medium">
                <button
                  type="button"
                  onClick={() => navigate('guests')}
                  className="hover:text-[#8e1f1c] cursor-pointer"
                >
                  Meet the Guests
                </button>
                <button
                  type="button"
                  onClick={() => navigate('stories')}
                  className="hover:text-[#8e1f1c] cursor-pointer"
                >
                  The Six Stories
                </button>
                <button
                  type="button"
                  onClick={() => navigate('symbols')}
                  className="hover:text-[#8e1f1c] cursor-pointer"
                >
                  Symbol Gallery
                </button>
                <button
                  type="button"
                  onClick={() => navigate('explore')}
                  className="hover:text-[#8e1f1c] cursor-pointer"
                >
                  Explore More
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setPrintMode((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#d3c5aa] bg-[#faf6ee] px-2.5 py-1.5 font-medium hover:border-[#8e1f1c] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{printMode ? 'Normal view' : 'Print view'}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#d3c5aa] bg-[#faf6ee] px-2.5 py-1.5 font-medium hover:border-[#1f4b37] cursor-pointer"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Exit full screen</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Full screen</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        characters={CHARACTERS}
        stories={STORYBOOKS}
        symbols={SYMBOL_CONCEPTS}
        resources={RESOURCES}
        glossary={GLOSSARY_ENTRIES}
        onSelectCharacter={openCharacter}
        onSelectStory={openStory}
        onGoToSymbols={() => navigate('symbols')}
        onGoToExplore={() => navigate('explore')}
      />
    </div>
  );
}
