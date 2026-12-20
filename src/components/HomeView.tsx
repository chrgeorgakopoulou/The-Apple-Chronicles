import { useState } from 'react';
import { ArrowRight, BookOpen, Maximize2, Minimize2, Printer, Users } from 'lucide-react';
import type { CharacterProfile, NavSection, Storybook } from '../types';
import { getCategoryLabel } from '../utils/filters';
import { BanquetHeroScene } from './BanquetHeroScene';
import { CharacterEmblemPlate, MuseumImage } from './MuseumArtwork';

interface HomeViewProps {
  characters: CharacterProfile[];
  stories: Storybook[];
  onSelectCharacter: (characterId: string) => void;
  onSelectStory: (storyId: string) => void;
  onNavigate: (section: NavSection) => void;
  printMode: boolean;
  onTogglePrintMode: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function HomeView({
  characters,
  stories,
  onSelectCharacter,
  onSelectStory,
  onNavigate,
  printMode,
  onTogglePrintMode,
  isFullscreen,
  onToggleFullscreen,
}: HomeViewProps) {
  const [activeGuestId, setActiveGuestId] = useState<string | null>(null);
  const activeGuest = activeGuestId ? characters.find((c) => c.id === activeGuestId) ?? null : null;

  return (
    <div className="animate-fade-rise space-y-16">
      {/* Editorial Museum Hero Section */}
      <section className="space-y-8 pt-6 sm:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Title, Intro, Museum Entry & Live Guest Index */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#5c5047]">
                Digital Museum · Illustrated Encyclopedia
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.04] tracking-tight text-[#241d18] text-balance">
                The Apple Chronicles
              </h1>
              <p className="font-display text-xl sm:text-2xl italic text-[#8e1f1c]">
                Eleven Characters. Six Stories. One Apple.
              </p>
              <p className="text-base leading-relaxed text-[#4a3f37]">
                An interactive journey through mythology, religion, legends, science, literature and
                technology. Every guest at this table has a story—and every apple carries a
                different meaning.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 no-print">
              <button
                type="button"
                onClick={() => onNavigate('guests')}
                className="inline-flex items-center gap-2 rounded-sm bg-[#8e1f1c] px-4 py-2.5 text-sm font-medium text-[#faf6ee] shadow-xs transition-colors hover:bg-[#6e1614] cursor-pointer"
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Meet the 11 Guests</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('stories')}
                className="inline-flex items-center gap-2 rounded-sm border border-[#c8b38f] bg-[#faf6ee] px-4 py-2.5 text-sm font-medium text-[#241d18] transition-colors hover:border-[#1f4b37] hover:text-[#1f4b37] cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Read the 6 Stories</span>
              </button>
            </div>

            {/* Quiet Interactive Seat Legend synced with the cartoon hotspots */}
            <div className="rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-4 space-y-3 no-print">
              <div className="flex items-baseline justify-between gap-2 border-b border-[#e8decb] pb-2">
                <p className="text-xs font-semibold tracking-wide uppercase text-[#5c5047]">
                  At the Banquet Table
                </p>
                <span className="text-[11px] text-[#7a6b5e]">Hover or select</span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                {[
                  { id: 'william-tell', seat: '01', name: 'William Tell' },
                  { id: 'the-serpent', seat: '02', name: 'The Serpent' },
                  { id: 'adam', seat: '03', name: 'Adam' },
                  { id: 'eve', seat: '04', name: 'Eve' },
                  { id: 'isaac-newton', seat: '05', name: 'Isaac Newton' },
                  { id: 'snow-white', seat: '06', name: 'Snow White' },
                  { id: 'bill-gates', seat: '07', name: 'Bill Gates' },
                  { id: 'the-evil-queen', seat: '08', name: 'The Evil Queen' },
                  { id: 'aphrodite', seat: '09', name: 'Aphrodite' },
                  { id: 'paris', seat: '10', name: 'Paris' },
                  { id: 'walter', seat: '11', name: 'Walter Tell' },
                ].map((entry) => {
                  const isActive = activeGuestId === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setActiveGuestId(entry.id)}
                      onMouseLeave={() => setActiveGuestId(null)}
                      onFocus={() => setActiveGuestId(entry.id)}
                      onBlur={() => setActiveGuestId(null)}
                      onClick={() => onSelectCharacter(entry.id)}
                      className={`flex items-center gap-2 rounded-sm px-2 py-1 text-left text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#8e1f1c] text-[#faf6ee]'
                          : 'text-[#3a312b] hover:bg-[#efe7d7]'
                      }`}
                    >
                      <span
                        className={`font-semibold tabular-nums text-[10px] ${
                          isActive ? 'text-[#f3dfc4]' : 'text-[#8e1f1c]'
                        }`}
                      >
                        {entry.seat}
                      </span>
                      <span className="truncate font-medium">{entry.name}</span>
                    </button>
                  );
                })}
              </div>
              {activeGuest && (
                <p className="border-t border-[#e8decb] pt-2 text-xs leading-snug text-[#5c5047]">
                  <span className="font-semibold text-[#241d18]">{activeGuest.name}:</span>{' '}
                  {activeGuest.shortTitle} · {getCategoryLabel(activeGuest.category)}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Marco De Angelis Banquet Cartoon */}
          <div className="lg:col-span-7">
            <BanquetHeroScene
              characters={characters}
              onSelectCharacter={onSelectCharacter}
              activeId={activeGuestId}
              onActiveChange={setActiveGuestId}
            />
          </div>
        </div>

        {/* Quiet Reading & Projection Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#dfd4be] py-3.5 text-sm no-print">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#5c5047]">
            <span>CEFR A2–B1 English</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>Optional audio narration</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>Erasmus+ Workshop, Lithuania</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onTogglePrintMode}
              aria-pressed={printMode}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#d3c5aa] bg-[#faf6ee] px-3 py-1.5 text-xs font-medium text-[#241d18] hover:border-[#8e1f1c] hover:text-[#8e1f1c] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{printMode ? 'Exit reading view' : 'Print-friendly view'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#d3c5aa] bg-[#faf6ee] px-3 py-1.5 text-xs font-medium text-[#241d18] hover:border-[#1f4b37] hover:text-[#1f4b37] transition-colors whitespace-nowrap cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Exit full screen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Classroom full screen</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Four Main Reference Sections Overview */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 border-b border-[#dfd4be] pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241d18]">
            Inside the Museum
          </h2>
          <span className="text-xs text-[#5c5047]">Four reference galleries</span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: '01',
              title: 'Meet the Guests',
              desc: 'Read illustrated profiles of all eleven characters, with clear notes on history, myth, legend, and fiction.',
              action: 'Open profiles',
              target: 'guests' as NavSection,
            },
            {
              num: '02',
              title: 'The Six Stories',
              desc: 'Step through six visual storybooks, each with five illustrated scenes, simple captions, and optional narration.',
              action: 'Read stories',
              target: 'stories' as NavSection,
            },
            {
              num: '03',
              title: 'The Apple as a Symbol',
              desc: 'Discover sixteen ideas connected to apples—from courage and curiosity to deception and consequences.',
              action: 'Explore symbols',
              target: 'symbols' as NavSection,
            },
            {
              num: '04',
              title: 'Explore More',
              desc: 'Browse verified museum archives, encyclopedia articles, and a helpful A2–B1 English vocabulary glossary.',
              action: 'Open library',
              target: 'explore' as NavSection,
            },
          ].map((card) => (
            <button
              key={card.num}
              type="button"
              onClick={() => onNavigate(card.target)}
              className="group flex flex-col justify-between rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-5 text-left transition-colors hover:border-[#8e1f1c] hover:bg-[#fffcf6] cursor-pointer"
            >
              <div className="space-y-2.5">
                <p className="text-xs tabular-nums text-[#8e1f1c] font-semibold">
                  Gallery {card.num}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#241d18] group-hover:text-[#8e1f1c] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5c5047]">{card.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f4b37] group-hover:text-[#8e1f1c]">
                <span>{card.action}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Accessible Alternative Character Gallery */}
      <section className="space-y-6" aria-labelledby="gallery-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dfd4be] pb-3">
          <div>
            <h2 id="gallery-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#241d18]">
              Character Gallery
            </h2>
            <p className="mt-1 text-sm text-[#5c5047]">
              An accessible list of all eleven dinner guests, seated from left to right.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('guests')}
            className="text-sm font-medium text-[#8e1f1c] hover:underline whitespace-nowrap cursor-pointer"
          >
            Filter by category
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {characters.map((character) => (
            <button
              key={character.id}
              type="button"
              onClick={() => onSelectCharacter(character.id)}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#dfd4be] bg-[#faf6ee] text-left transition-colors hover:border-[#8e1f1c] cursor-pointer"
            >
              {character.portraitImage ? (
                <MuseumImage
                  src={character.portraitImage}
                  alt={character.portraitAlt}
                  focalPosition={character.portraitFocus}
                  aspectClass="aspect-[4/3]"
                  className="group-hover:[&_img]:scale-[1.03]"
                />
              ) : (
                <CharacterEmblemPlate characterId={character.id} alt={character.portraitAlt} />
              )}
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <p className="text-xs text-[#5c5047]">
                  Seat {String(character.seatOrder).padStart(2, '0')} · {getCategoryLabel(character.category)}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#241d18] group-hover:text-[#8e1f1c] transition-colors">
                  {character.name}
                </h3>
                <p className="text-xs leading-relaxed text-[#5c5047] line-clamp-2">
                  {character.shortTitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Storybooks Preview */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dfd4be] pb-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241d18]">
              Six Illustrated Stories
            </h2>
            <p className="mt-1 text-sm text-[#5c5047]">
              Select any storybook to read it scene by scene with optional English audio.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('stories')}
            className="text-sm font-medium text-[#8e1f1c] hover:underline whitespace-nowrap cursor-pointer"
          >
            View all storybooks
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectStory(story.id)}
              className="group flex flex-col gap-2 rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-5 text-left transition-colors hover:border-[#1f4b37] hover:bg-[#fffcf6] cursor-pointer"
            >
              <span className="text-xs tabular-nums font-medium text-[#5c5047]">
                Story {story.number} · {getCategoryLabel(story.category)}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#241d18] group-hover:text-[#1f4b37] transition-colors">
                {story.title}
              </h3>
              <p className="text-xs font-medium text-[#8e1f1c]">{story.subtitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#5c5047] line-clamp-2">
                {story.summary}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
