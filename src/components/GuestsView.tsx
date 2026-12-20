import { useMemo, useState } from 'react';
import {
  Apple,
  ArrowLeft,
  BookOpen,
  ChevronDown,
  Clock,
  ExternalLink,
  Globe,
  Info,
  Lightbulb,
  Search,
  User,
} from 'lucide-react';
import type { CharacterCategory, CharacterProfile, Storybook } from '../types';
import type { SpeechState } from '../hooks/useSpeechNarration';
import { filterCharacters, getCategoryLabel } from '../utils/filters';
import { AudioControl } from './AudioControl';
import { CharacterEmblemPlate, MuseumImage, StoryCustomPlate } from './MuseumArtwork';
import { VocabularyText } from './VocabularyText';

interface GuestsViewProps {
  characters: CharacterProfile[];
  stories: Storybook[];
  selectedCharacterId: string | null;
  onSelectCharacter: (characterId: string | null) => void;
  onOpenStory: (storyId: string) => void;
  speech: SpeechState;
  printMode: boolean;
}

const CATEGORIES: Array<{ id: CharacterCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Guests (11)' },
  { id: 'historical', label: 'Historical' },
  { id: 'legendary', label: 'Legendary' },
  { id: 'mythological', label: 'Mythological' },
  { id: 'biblical', label: 'Biblical' },
  { id: 'fictional', label: 'Fictional' },
];

type AccordionSectionId =
  | 'who'
  | 'when'
  | 'story'
  | 'connection'
  | 'meaning'
  | 'facts'
  | 'explore';

export function GuestsView({
  characters,
  stories,
  selectedCharacterId,
  onSelectCharacter,
  onOpenStory,
  speech,
  printMode,
}: GuestsViewProps) {
  const [category, setCategory] = useState<CharacterCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [openSections, setOpenSections] = useState<Record<AccordionSectionId, boolean>>({
    who: false,
    when: false,
    story: false,
    connection: false,
    meaning: false,
    facts: false,
    explore: false,
  });
  const [showDetailedStory, setShowDetailedStory] = useState(false);

  const selected = useMemo(
    () => characters.find((c) => c.id === selectedCharacterId) ?? null,
    [characters, selectedCharacterId]
  );

  const filtered = useMemo(
    () => filterCharacters(characters, category, query),
    [characters, category, query]
  );

  const handleOpenProfile = (id: string) => {
    setOpenSections({
      who: false,
      when: false,
      story: false,
      connection: false,
      meaning: false,
      facts: false,
      explore: false,
    });
    setShowDetailedStory(false);
    speech.stop();
    onSelectCharacter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSection = (id: AccordionSectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = Object.values(openSections).every(Boolean);
  const toggleAllSections = () => {
    const next = !allExpanded;
    setOpenSections({
      who: next,
      when: next,
      story: next,
      connection: next,
      meaning: next,
      facts: next,
      explore: next,
    });
  };

  if (selected) {
    const relatedStories = stories.filter((s) => selected.relatedStoryIds.includes(s.id));

    const accordionItems: Array<{
      id: AccordionSectionId;
      label: string;
      icon: typeof User;
      content: React.ReactNode;
    }> = [
      {
        id: 'who',
        label: 'Who am I?',
        icon: User,
        content: (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="max-w-3xl text-base leading-relaxed text-[#3a312a] archival-drop-cap">
                <VocabularyText text={selected.whoAmI} vocabulary={selected.vocabulary} />
              </p>
              <AudioControl
                id={`who-${selected.id}`}
                text={selected.whoAmI}
                label="Hear"
                speech={speech}
                compact
              />
            </div>
            <div className="rounded-sm border border-[#e3d7c1] bg-[#f3ecde] px-4 py-3 text-sm text-[#4a3f37]">
              <span className="font-semibold text-[#241d18]">Accuracy note: </span>
              {selected.accuracyNote}
            </div>
          </div>
        ),
      },
      {
        id: 'when',
        label: 'When and where?',
        icon: Clock,
        content: (
          <div className="space-y-4">
            <p className="max-w-3xl text-base leading-relaxed text-[#3a312a]">
              <VocabularyText text={selected.whenAndWhere} vocabulary={selected.vocabulary} />
            </p>
            <dl className="grid gap-3 border-t border-[#e8decb] pt-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-[#706253]">Classification</dt>
                <dd className="mt-0.5 font-medium text-[#241d18]">
                  {getCategoryLabel(selected.category)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#706253]">Period / Publication</dt>
                <dd className="mt-0.5 font-medium text-[#241d18]">{selected.period}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#706253]">Origin</dt>
                <dd className="mt-0.5 font-medium text-[#241d18]">{selected.origin}</dd>
              </div>
            </dl>
          </div>
        ),
      },
      {
        id: 'story',
        label: 'My story',
        icon: BookOpen,
        content: (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="max-w-3xl text-base leading-relaxed text-[#3a312a]">
                <VocabularyText text={selected.storyOverview} vocabulary={selected.vocabulary} />
              </p>
              <AudioControl
                id={`story-summary-${selected.id}`}
                text={`${selected.storyOverview} ${showDetailedStory ? selected.storyDetailed.join(' ') : ''}`}
                label="Hear"
                speech={speech}
                compact
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 no-print">
              <button
                type="button"
                onClick={() => setShowDetailedStory((prev) => !prev)}
                aria-expanded={showDetailedStory}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#d3c5aa] bg-[#f3ecde] px-3.5 py-1.5 text-xs font-medium text-[#241d18] hover:border-[#8e1f1c] hover:text-[#8e1f1c] transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showDetailedStory ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
                <span>{showDetailedStory ? 'Hide detailed version' : 'Read the detailed version'}</span>
              </button>

              {relatedStories.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => {
                    speech.stop();
                    onOpenStory(story.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#1f4b37]/40 bg-[#e6efe9] px-3.5 py-1.5 text-xs font-medium text-[#1f4b37] hover:bg-[#1f4b37] hover:text-[#faf6ee] transition-colors cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open storybook: {story.title}</span>
                </button>
              ))}
            </div>

            {(showDetailedStory || printMode) && (
              <div className="space-y-3 border-t border-[#e8decb] pt-4">
                {selected.storyDetailed.map((paragraph, idx) => (
                  <p key={idx} className="max-w-3xl text-base leading-relaxed text-[#3a312a]">
                    <VocabularyText text={paragraph} vocabulary={selected.vocabulary} />
                  </p>
                ))}
              </div>
            )}
          </div>
        ),
      },
      {
        id: 'connection',
        label: 'My connection to the apple',
        icon: Apple,
        content: (
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="max-w-3xl text-base leading-relaxed text-[#3a312a]">
              <VocabularyText text={selected.appleConnection} vocabulary={selected.vocabulary} />
            </p>
            <AudioControl
              id={`apple-conn-${selected.id}`}
              text={selected.appleConnection}
              label="Hear"
              speech={speech}
              compact
            />
          </div>
        ),
      },
      {
        id: 'meaning',
        label: 'The meaning of the apple',
        icon: Lightbulb,
        content: (
          <div className="space-y-3">
            <p className="max-w-3xl text-base leading-relaxed text-[#3a312a]">
              <VocabularyText text={selected.appleSymbolism} vocabulary={selected.vocabulary} />
            </p>
            <p className="text-xs italic text-[#5c5047]">
              Compare this meaning with other guests inside “The Apple as a Symbol” gallery.
            </p>
          </div>
        ),
      },
      {
        id: 'facts',
        label: 'Did you know?',
        icon: Info,
        content: (
          <div className="space-y-5">
            <ul className="space-y-2.5 text-base leading-relaxed text-[#3a312a]">
              {selected.didYouKnow.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-[#a47926] select-none" aria-hidden="true">
                    ◆
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            {selected.vocabulary.length > 0 && (
              <div className="border-t border-[#e8decb] pt-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#5c5047]">
                  Key Vocabulary
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {selected.vocabulary.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-sm border border-[#e5d9c3] bg-[#f7f2e8] p-3.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-semibold capitalize text-[#8e1f1c]">
                          {item.term}
                        </span>
                        <AudioControl
                          id={`vocab-${selected.id}-${item.term}`}
                          text={`${item.term}. ${item.definition}`}
                          label="Hear"
                          speech={speech}
                          compact
                        />
                      </div>
                      <p className="text-xs leading-relaxed text-[#3a312a]">{item.definition}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ),
      },
      {
        id: 'explore',
        label: 'Explore more',
        icon: Globe,
        content: (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {selected.sources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-2 rounded-sm border border-[#e5d9c3] bg-[#f7f2e8] p-4 transition-colors hover:border-[#8e1f1c] hover:bg-[#fffcf6]"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#706253]">
                      {src.publisher} · {src.language}
                    </p>
                    <h4 className="font-display text-lg font-semibold text-[#241d18] group-hover:text-[#8e1f1c] transition-colors">
                      {src.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#5c5047]">{src.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1f4b37] group-hover:text-[#8e1f1c]">
                    <span>Open source</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>

            {selected.relatedIllustrations.length > 0 && (
              <div className="border-t border-[#e8decb] pt-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#5c5047]">
                  Related Illustrations
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {selected.relatedIllustrations.map((ill, idx) => {
                    const sourceStory = stories.find((s) => s.id === ill.sourceStoryId);
                    return (
                      <figure
                        key={idx}
                        className="overflow-hidden rounded-sm border border-[#e5d9c3] bg-[#faf6ee]"
                      >
                        {sourceStory?.coverImage ? (
                          <MuseumImage
                            src={sourceStory.coverImage}
                            alt={ill.alt}
                            focalPosition={sourceStory.coverFocus ?? ill.focalPosition ?? '50% 50%'}
                            fit={sourceStory.coverFit ?? 'cover'}
                          />
                        ) : sourceStory?.coverCustomVisual ? (
                          <StoryCustomPlate variant={sourceStory.coverCustomVisual} alt={ill.alt} />
                        ) : null}
                        <figcaption className="p-3 space-y-0.5">
                          <p className="font-display text-base font-semibold text-[#241d18]">
                            {ill.title}
                          </p>
                          <p className="text-xs text-[#5c5047]">{ill.caption}</p>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ),
      },
    ];

    return (
      <article className="animate-fade-rise mx-auto max-w-4xl space-y-6 py-6">
        {/* Top back bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 no-print">
          <button
            type="button"
            onClick={() => {
              speech.stop();
              onSelectCharacter(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5c5047] hover:text-[#8e1f1c] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all eleven guests</span>
          </button>

          <span className="text-xs tabular-nums text-[#5c5047]">
            Guest {String(selected.seatOrder).padStart(2, '0')} of 11
          </span>
        </div>

        {/* Interactive Museum Character Card */}
        <div className="rounded-xl border border-[#dfd4be] bg-[#faf6ee] p-5 sm:p-8 shadow-xs print-surface space-y-6">
          {/* Card Header: Portrait + Name + Quick Audio */}
          <header className="flex flex-col gap-5 sm:flex-row sm:items-center border-b border-[#e5d9c3] pb-6">
            <div className="shrink-0">
              <div className="h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-xl border border-[#d3c5aa] bg-[#f3ecde] shadow-xs">
                {selected.portraitImage ? (
                  <img
                    src={selected.portraitImage}
                    alt={selected.portraitAlt}
                    style={{ objectPosition: selected.portraitFocus ?? '50% 25%' }}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <CharacterEmblemPlate characterId={selected.id} alt={selected.portraitAlt} />
                )}
              </div>
            </div>

            <div className="flex-1 space-y-2.5">
              <div className="space-y-1">
                <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#241d18]">
                  {selected.name}
                </h1>
                <p className="text-sm text-[#6b5d50]">
                  {selected.origin.split('(')[0].trim()} · {getCategoryLabel(selected.category)}{' '}
                  character
                </p>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#3a312a] max-w-2xl">
                {selected.intro}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1 no-print">
                <AudioControl
                  id={`char-${selected.id}`}
                  text={selected.narrationText}
                  label="Listen to profile"
                  speech={speech}
                />
                {relatedStories.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => {
                      speech.stop();
                      onOpenStory(story.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#1f4b37]/40 bg-[#e6efe9] px-3 py-1.5 text-xs font-medium text-[#1f4b37] hover:bg-[#1f4b37] hover:text-[#faf6ee] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{story.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </header>

          {/* Compact Expandable Accordion Sections */}
          <div className="space-y-2.5">
            {accordionItems.map((item) => {
              const Icon = item.icon;
              const isOpen = printMode || openSections[item.id];
              return (
                <section
                  key={item.id}
                  className={`overflow-hidden rounded-lg border transition-colors ${
                    isOpen
                      ? 'border-[#c8b38f] bg-[#fffdf8]'
                      : 'border-[#e2d6c0] bg-[#fffdf9] hover:border-[#8e1f1c]/60'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(item.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isOpen ? 'text-[#8e1f1c]' : 'text-[#5c5047]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-sm sm:text-base font-semibold text-[#241d18]">
                        {item.label}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5c5047] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#8e1f1c]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#ece2d0] px-4 py-4 sm:px-5 sm:py-5 animate-fade-rise">
                      {item.content}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Subtle footer hint matching educational design */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#6b5d50] no-print">
            <p className="italic">
              Select any section above to read only the information you need.
            </p>
            <button
              type="button"
              onClick={toggleAllSections}
              className="font-medium text-[#8e1f1c] hover:underline cursor-pointer"
            >
              {allExpanded ? 'Collapse all sections' : 'Open all sections'}
            </button>
          </div>
        </div>

        {/* Quiet Character Navigation Strip */}
        <div className="border-t border-[#dfd4be] pt-5 no-print">
          <p className="mb-3 text-xs font-medium text-[#5c5047]">Jump to another guest:</p>
          <div className="flex flex-wrap gap-2">
            {characters.map((guest) => (
              <button
                key={guest.id}
                type="button"
                onClick={() => handleOpenProfile(guest.id)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  guest.id === selected.id
                    ? 'border-[#8e1f1c] bg-[#8e1f1c] text-[#faf6ee]'
                    : 'border-[#dfd4be] bg-[#faf6ee] text-[#3a312a] hover:border-[#8e1f1c]'
                }`}
              >
                {guest.name}
              </button>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="animate-fade-rise space-y-8 py-6">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-medium text-[#8e1f1c]">Section 01 · Illustrated Encyclopedia</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#241d18]">
          Meet the Guests
        </h1>
        <p className="text-base leading-relaxed text-[#5c5047]">
          Explore all eleven characters seated around the table. Use the category tabs or search
          bar to compare historical people, legends, myths, biblical figures, and fairy-tale
          characters.
        </p>
      </div>

      {/* Category Filter Tabs & Search */}
      <div className="flex flex-col gap-4 border-y border-[#dfd4be] py-4 lg:flex-row lg:items-center lg:justify-between no-print">
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter guests by category"
        >
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategory(cat.id)}
                className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#241d18] text-[#faf6ee]'
                    : 'bg-[#f3ecde] text-[#4a3f37] hover:bg-[#e7dcc6]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <label className="relative flex w-full lg:w-72 items-center">
          <span className="sr-only">Search characters</span>
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-[#5c5047]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, place, or word..."
            className="w-full rounded-sm border border-[#d3c5aa] bg-[#faf6ee] py-2 pl-9 pr-3 text-sm text-[#241d18] placeholder:text-[#7c6d60] focus:border-[#8e1f1c] focus:outline-none"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-10 text-center space-y-3">
          <p className="font-display text-2xl text-[#241d18]">No guests match your search</p>
          <p className="text-sm text-[#5c5047]">
            Try choosing “All Guests” or searching for a simpler word such as “apple”, “Swiss”, or
            “gravity”.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="rounded-sm bg-[#8e1f1c] px-4 py-2 text-xs font-semibold text-[#faf6ee] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((character) => (
            <button
              key={character.id}
              type="button"
              onClick={() => handleOpenProfile(character.id)}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#dfd4be] bg-[#faf6ee] text-left transition-colors hover:border-[#8e1f1c] hover:bg-[#fffcf6] cursor-pointer"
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
              <div className="flex flex-1 flex-col justify-between p-5 gap-3">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#5c5047]">
                    {getCategoryLabel(character.category)} · {character.origin.split(',')[0]}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#241d18] group-hover:text-[#8e1f1c] transition-colors">
                    {character.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4a3f37] line-clamp-3">
                    {character.intro}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#8e1f1c] group-hover:underline">
                  Read profile
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
