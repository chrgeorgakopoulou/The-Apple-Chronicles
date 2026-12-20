import { useState } from 'react';
import type { SymbolConcept } from '../types';
import type { SpeechState } from '../hooks/useSpeechNarration';
import { AudioControl } from './AudioControl';
import { SymbolAppleIllustration } from './MuseumArtwork';

interface SymbolsViewProps {
  symbols: SymbolConcept[];
  speech: SpeechState;
}

export function SymbolsView({ symbols, speech }: SymbolsViewProps) {
  const [selectedId, setSelectedId] = useState<string>(symbols[0]?.id ?? '');
  const selected = symbols.find((s) => s.id === selectedId) ?? symbols[0];

  return (
    <div className="animate-fade-rise space-y-8 py-6">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-medium text-[#8e1f1c]">Section 03 · Concept Gallery</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#241d18]">
          The Apple as a Symbol
        </h1>
        <p className="text-base leading-relaxed text-[#5c5047]">
          One simple fruit can express many different human ideas. Select any illustrated apple
          below to read a clear explanation of the concept. You decide for yourself which guests
          and stories connect to each idea during your classroom workshop.
        </p>
      </div>

      {/* Selected Symbol Reading Panel */}
      {selected && (
        <section
          aria-live="polite"
          className="rounded-sm border border-[#d3c5aa] bg-[#faf6ee] p-6 sm:p-8 shadow-xs print-surface"
        >
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="flex justify-center md:col-span-3">
              <SymbolAppleIllustration symbol={selected} size="lg" />
            </div>

            <div className="space-y-4 md:col-span-9">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#5c5047]">
                    Concept keyword: <span className="capitalize text-[#8e1f1c]">{selected.keyWord}</span>
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#241d18]">
                    {selected.name}
                  </h2>
                </div>
                <AudioControl
                  id={`symbol-${selected.id}`}
                  text={`${selected.name}. ${selected.shortDefinition} ${selected.explanation} Everyday example: ${selected.inEverydayLife}`}
                  label="Listen"
                  speech={speech}
                  compact
                />
              </div>

              <p className="text-base sm:text-lg font-medium text-[#3a312a]">
                {selected.shortDefinition}
              </p>
              <p className="max-w-3xl text-base leading-relaxed text-[#4a3f37]">
                {selected.explanation}
              </p>

              <div className="grid gap-4 border-t border-[#dfd4be] pt-4 sm:grid-cols-2 text-sm">
                <div>
                  <h3 className="text-xs font-semibold text-[#1f4b37]">In everyday life</h3>
                  <p className="mt-1 leading-relaxed text-[#4a3f37]">{selected.inEverydayLife}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[#8e1f1c]">To think about</h3>
                  <p className="mt-1 leading-relaxed text-[#4a3f37] italic">
                    {selected.questionToReflect}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Interactive 16-Apple Grid (no predetermined character connections) */}
      <section aria-label="Choose a symbol apple">
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
          {symbols.map((symbol) => {
            const isSelected = symbol.id === selected?.id;
            return (
              <button
                key={symbol.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  speech.stop();
                  setSelectedId(symbol.id);
                }}
                className={`group flex flex-col items-center gap-3 rounded-sm border p-5 text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#8e1f1c] bg-[#fffcf6] ring-1 ring-[#8e1f1c]/30'
                    : 'border-[#dfd4be] bg-[#faf6ee] hover:border-[#a47926] hover:bg-[#fffcf6]'
                }`}
              >
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <SymbolAppleIllustration symbol={symbol} />
                </div>
                <div className="space-y-1">
                  <h3
                    className={`font-display text-xl font-semibold ${
                      isSelected ? 'text-[#8e1f1c]' : 'text-[#241d18]'
                    }`}
                  >
                    {symbol.name}
                  </h3>
                  <p className="text-xs text-[#5c5047] line-clamp-2">{symbol.shortDefinition}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <p className="text-center text-xs text-[#5c5047] italic border-t border-[#dfd4be] pt-5">
        Note: This gallery intentionally does not link symbols to specific characters. Your
        teachers will guide you in discovering and explaining those connections during class.
      </p>
    </div>
  );
}
