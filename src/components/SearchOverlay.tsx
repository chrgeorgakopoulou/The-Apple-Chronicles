import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { CharacterProfile, GlossaryEntry, ResourceItem, Storybook, SymbolConcept } from '../types';
import { getCategoryLabel, runGlobalSearch } from '../utils/filters';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  characters: CharacterProfile[];
  stories: Storybook[];
  symbols: SymbolConcept[];
  resources: ResourceItem[];
  glossary: GlossaryEntry[];
  onSelectCharacter: (id: string) => void;
  onSelectStory: (id: string) => void;
  onGoToSymbols: () => void;
  onGoToExplore: () => void;
}

export function SearchOverlay({
  open,
  onClose,
  characters,
  stories,
  symbols,
  resources,
  glossary,
  onSelectCharacter,
  onSelectStory,
  onGoToSymbols,
  onGoToExplore,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(
    () =>
      runGlobalSearch(query, {
        characters,
        stories,
        symbols,
        resources,
        glossary,
      }),
    [query, characters, stories, symbols, resources, glossary]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#241d18]/55 p-4 pt-16 sm:pt-24 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search The Apple Chronicles"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-sm border border-[#d3c5aa] bg-[#faf6ee] shadow-xl">
        <div className="flex items-center gap-3 border-b border-[#dfd4be] px-4 py-3.5">
          <Search className="h-5 w-5 text-[#8e1f1c]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guests, stories, symbols, or vocabulary..."
            className="w-full bg-transparent text-base text-[#241d18] placeholder:text-[#7c6d60] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-sm p-1.5 text-[#5c5047] hover:bg-[#f3ecde] hover:text-[#241d18] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-5">
          {!query.trim() ? (
            <div className="space-y-3 text-sm text-[#5c5047]">
              <p>Try searching for a name, place, or idea:</p>
              <div className="flex flex-wrap gap-2">
                {['William Tell', 'gravity', 'Grimm', 'Aphrodite', 'Microsoft', 'freedom'].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setQuery(suggestion)}
                      className="rounded-sm border border-[#dfd4be] bg-[#f3ecde] px-3 py-1.5 text-xs font-medium text-[#241d18] hover:border-[#8e1f1c] cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : results.totalCount === 0 ? (
            <p className="py-6 text-center text-sm text-[#5c5047]">
              No matches found for “{query}”. Try a simpler keyword.
            </p>
          ) : (
            <div className="space-y-5">
              {results.characters.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#5c5047]">
                    Guests ({results.characters.length})
                  </p>
                  <div className="space-y-1.5">
                    {results.characters.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          onSelectCharacter(c.id);
                          onClose();
                        }}
                        className="flex w-full flex-col rounded-sm border border-[#e5d9c3] bg-[#fffcf6] p-3 text-left hover:border-[#8e1f1c] cursor-pointer"
                      >
                        <span className="font-display text-lg font-semibold text-[#241d18]">
                          {c.name}
                        </span>
                        <span className="text-xs text-[#5c5047]">
                          {getCategoryLabel(c.category)} · {c.shortTitle}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.stories.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#5c5047]">
                    Storybooks ({results.stories.length})
                  </p>
                  <div className="space-y-1.5">
                    {results.stories.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onSelectStory(s.id);
                          onClose();
                        }}
                        className="flex w-full flex-col rounded-sm border border-[#e5d9c3] bg-[#fffcf6] p-3 text-left hover:border-[#1f4b37] cursor-pointer"
                      >
                        <span className="font-display text-lg font-semibold text-[#241d18]">
                          {s.title}
                        </span>
                        <span className="text-xs text-[#5c5047]">{s.subtitle}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.symbols.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#5c5047]">
                    Symbols ({results.symbols.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onGoToSymbols();
                      onClose();
                    }}
                    className="flex w-full flex-col rounded-sm border border-[#e5d9c3] bg-[#fffcf6] p-3 text-left hover:border-[#a47926] cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#241d18]">
                      {results.symbols.map((sym) => sym.name).join(' · ')}
                    </span>
                    <span className="text-xs text-[#5c5047]">Open the Symbol Gallery</span>
                  </button>
                </div>
              )}

              {results.glossary.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#5c5047]">
                    Glossary ({results.glossary.length})
                  </p>
                  <div className="space-y-1.5">
                    {results.glossary.slice(0, 5).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          onGoToExplore();
                          onClose();
                        }}
                        className="flex w-full flex-col rounded-sm border border-[#e5d9c3] bg-[#fffcf6] p-3 text-left hover:border-[#1f4b37] cursor-pointer"
                      >
                        <span className="font-semibold text-sm text-[#241d18]">{g.term}</span>
                        <span className="text-xs text-[#5c5047]">{g.definition}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
