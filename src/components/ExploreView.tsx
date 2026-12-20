import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search } from 'lucide-react';
import type { CharacterProfile, GlossaryEntry, ResourceItem, ResourceType } from '../types';
import type { SpeechState } from '../hooks/useSpeechNarration';
import { filterGlossary, filterResources } from '../utils/filters';
import { RESOURCE_TOPICS } from '../data/resources';
import { AudioControl } from './AudioControl';

interface ExploreViewProps {
  resources: ResourceItem[];
  glossary: GlossaryEntry[];
  characters: CharacterProfile[];
  onOpenCharacter: (characterId: string) => void;
  speech: SpeechState;
}

const TYPE_OPTIONS: Array<{ id: ResourceType | 'all'; label: string }> = [
  { id: 'all', label: 'All types' },
  { id: 'article', label: 'Articles' },
  { id: 'museum', label: 'Museums & archives' },
  { id: 'artwork', label: 'Artworks' },
  { id: 'literary-source', label: 'Original sources' },
];

const TYPE_LABELS: Record<ResourceType, string> = {
  article: 'Educational article',
  museum: 'Museum / archive',
  video: 'Video',
  artwork: 'Artwork & portraits',
  'literary-source': 'Literary / historical source',
};

export function ExploreView({
  resources,
  glossary,
  characters,
  onOpenCharacter,
  speech,
}: ExploreViewProps) {
  const [subTab, setSubTab] = useState<'library' | 'glossary'>('library');
  const [characterFilter, setCharacterFilter] = useState<string>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<ResourceType | 'all'>('all');
  const [query, setQuery] = useState('');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryLetter, setGlossaryLetter] = useState<string>('all');

  const verifiedResources = useMemo(
    () =>
      filterResources(resources, {
        characterId: characterFilter,
        topic: topicFilter,
        type: typeFilter,
        query,
        includeUnverified: false,
      }),
    [resources, characterFilter, topicFilter, typeFilter, query]
  );

  const pendingReviewCount = useMemo(
    () => resources.filter((r) => !r.verified).length,
    [resources]
  );

  const filteredGlossary = useMemo(
    () => filterGlossary(glossary, glossaryQuery, glossaryLetter),
    [glossary, glossaryQuery, glossaryLetter]
  );

  const letters = useMemo(() => {
    const set = new Set(glossary.map((g) => g.term[0].toUpperCase()));
    return Array.from(set).sort();
  }, [glossary]);

  return (
    <div className="animate-fade-rise space-y-8 py-6">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-medium text-[#8e1f1c]">Section 04 · Curated Reference Library</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#241d18]">
          Explore More
        </h1>
        <p className="text-base leading-relaxed text-[#5c5047]">
          Continue your research using verified museums, encyclopedias, and literary archives, or
          check unfamiliar English words in the illustrated workshop glossary.
        </p>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#dfd4be] pb-0.5 no-print" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'library'}
          onClick={() => setSubTab('library')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-[1px] transition-colors cursor-pointer ${
            subTab === 'library'
              ? 'border-[#8e1f1c] text-[#8e1f1c]'
              : 'border-transparent text-[#5c5047] hover:text-[#241d18]'
          }`}
        >
          Verified External Library ({resources.filter((r) => r.verified).length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'glossary'}
          onClick={() => setSubTab('glossary')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-[1px] transition-colors cursor-pointer ${
            subTab === 'glossary'
              ? 'border-[#8e1f1c] text-[#8e1f1c]'
              : 'border-transparent text-[#5c5047] hover:text-[#241d18]'
          }`}
        >
          English Vocabulary Glossary ({glossary.length})
        </button>
      </div>

      {subTab === 'library' ? (
        <section className="space-y-6">
          {/* Library Filter Controls */}
          <div className="grid gap-3 rounded-sm border border-[#dfd4be] bg-[#f3ecde] p-4 sm:grid-cols-2 lg:grid-cols-4 no-print">
            <label className="block space-y-1 text-xs font-medium text-[#4a3f37]">
              <span>Character</span>
              <select
                value={characterFilter}
                onChange={(e) => setCharacterFilter(e.target.value)}
                className="w-full rounded-sm border border-[#d3c5aa] bg-[#faf6ee] px-3 py-2 pr-8 text-sm text-[#241d18] focus:border-[#8e1f1c] focus:outline-none"
              >
                <option value="all">All characters</option>
                {characters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs font-medium text-[#4a3f37]">
              <span>Topic</span>
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="w-full rounded-sm border border-[#d3c5aa] bg-[#faf6ee] px-3 py-2 pr-8 text-sm text-[#241d18] focus:border-[#8e1f1c] focus:outline-none"
              >
                <option value="all">All topics</option>
                {RESOURCE_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs font-medium text-[#4a3f37]">
              <span>Resource type</span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as ResourceType | 'all')}
                className="w-full rounded-sm border border-[#d3c5aa] bg-[#faf6ee] px-3 py-2 pr-8 text-sm text-[#241d18] focus:border-[#8e1f1c] focus:outline-none"
              >
                {TYPE_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs font-medium text-[#4a3f37]">
              <span>Search library</span>
              <span className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#5c5047]" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Grimm, Newton, museum..."
                  className="w-full rounded-sm border border-[#d3c5aa] bg-[#faf6ee] py-2 pl-8 pr-3 text-sm text-[#241d18] placeholder:text-[#7c6d60] focus:border-[#8e1f1c] focus:outline-none"
                />
              </span>
            </label>
          </div>

          {verifiedResources.length === 0 ? (
            <div className="rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-8 text-center space-y-2">
              <p className="font-display text-2xl text-[#241d18]">No matching resources found</p>
              <button
                type="button"
                onClick={() => {
                  setCharacterFilter('all');
                  setTopicFilter('all');
                  setTypeFilter('all');
                  setQuery('');
                }}
                className="rounded-sm bg-[#8e1f1c] px-4 py-2 text-xs font-semibold text-[#faf6ee] cursor-pointer"
              >
                Show all resources
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {verifiedResources.map((item) => {
                const relatedNames = characters
                  .filter((c) => item.characterIds.includes(c.id))
                  .map((c) => c.name);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-5 print-surface"
                  >
                    <div className="space-y-2">
                      <p className="text-xs text-[#5c5047]">
                        {TYPE_LABELS[item.type]} · {item.publisher} · {item.language}
                      </p>
                      <h2 className="font-display text-2xl font-semibold text-[#241d18]">
                        {item.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#4a3f37]">{item.description}</p>
                      {relatedNames.length > 0 && (
                        <p className="text-xs text-[#1f4b37]">
                          Topic: {item.topic} · Related: {relatedNames.join(', ')}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5d9c3] pt-3">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8e1f1c] hover:underline"
                      >
                        <span>Visit resource</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Quiet teacher transparency note — unverified links remain hidden */}
          {pendingReviewCount > 0 && (
            <div className="rounded-sm border border-[#d6c8ad] bg-[#f3ecde] p-4 text-xs leading-relaxed text-[#5c5047]">
              <strong className="text-[#241d18]">Note for teachers:</strong> All links shown above
              point to verified institutional websites. {pendingReviewCount} optional external items
              (including ad-free videos and permission-dependent reproduction of the original Marco
              De Angelis cartoon) are held back for teacher review and are not displayed to students
              until approved.
            </div>
          )}
        </section>
      ) : (
        <section className="space-y-6">
          <div className="flex flex-col gap-4 rounded-sm border border-[#dfd4be] bg-[#f3ecde] p-4 sm:flex-row sm:items-center sm:justify-between no-print">
            <label className="relative flex w-full sm:w-80 items-center">
              <span className="sr-only">Search vocabulary glossary</span>
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#5c5047]" aria-hidden="true" />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Search any English word..."
                className="w-full rounded-sm border border-[#d3c5aa] bg-[#faf6ee] py-2 pl-9 pr-3 text-sm text-[#241d18] placeholder:text-[#7c6d60] focus:border-[#8e1f1c] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap gap-1" role="group" aria-label="Filter glossary by letter">
              <button
                type="button"
                aria-pressed={glossaryLetter === 'all'}
                onClick={() => setGlossaryLetter('all')}
                className={`rounded-sm px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  glossaryLetter === 'all'
                    ? 'bg-[#241d18] text-[#faf6ee]'
                    : 'bg-[#faf6ee] text-[#4a3f37] hover:bg-[#e7dcc6]'
                }`}
              >
                All
              </button>
              {letters.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  aria-pressed={glossaryLetter === letter.toLowerCase()}
                  onClick={() => setGlossaryLetter(letter.toLowerCase())}
                  className={`rounded-sm px-2 py-1 text-xs font-medium cursor-pointer ${
                    glossaryLetter === letter.toLowerCase()
                      ? 'bg-[#8e1f1c] text-[#faf6ee]'
                      : 'bg-[#faf6ee] text-[#4a3f37] hover:bg-[#e7dcc6]'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredGlossary.map((entry) => {
              const linkedGuests = characters.filter((c) =>
                entry.relatedCharacterIds.includes(c.id)
              );
              return (
                <div
                  key={entry.id}
                  className="flex flex-col justify-between gap-3 rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-5 print-surface"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#241d18]">
                          {entry.term}
                        </h3>
                        <p className="text-xs text-[#5c5047]">
                          {entry.partOfSpeech}
                          {entry.pronunciation ? ` · ${entry.pronunciation}` : ''}
                        </p>
                      </div>
                      <AudioControl
                        id={`gl-${entry.id}`}
                        text={`${entry.term}. ${entry.definition}`}
                        label="Hear"
                        speech={speech}
                        compact
                      />
                    </div>
                    <p className="text-sm leading-relaxed text-[#3a312a]">{entry.definition}</p>
                    <p className="text-xs italic text-[#5c5047]">Example: {entry.example}</p>
                  </div>

                  {linkedGuests.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 border-t border-[#e5d9c3] pt-2.5 text-xs no-print">
                      <BookOpen className="h-3.5 w-3.5 text-[#1f4b37]" aria-hidden="true" />
                      {linkedGuests.map((guest) => (
                        <button
                          key={guest.id}
                          type="button"
                          onClick={() => onOpenCharacter(guest.id)}
                          className="font-medium text-[#1f4b37] hover:text-[#8e1f1c] hover:underline cursor-pointer"
                        >
                          {guest.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
