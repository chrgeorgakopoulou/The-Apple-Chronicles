import { useState } from 'react';
import type { VocabularyItem } from '../types';

interface VocabularyTextProps {
  text: string;
  vocabulary: VocabularyItem[];
}

export function VocabularyText({ text, vocabulary }: VocabularyTextProps) {
  const [openTerm, setOpenTerm] = useState<string | null>(null);

  if (!vocabulary.length) {
    return <>{text}</>;
  }

  const escapedTerms = vocabulary
    .map((v) => v.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length);

  const regex = new RegExp(`\\b(${escapedTerms.join('|')})\\b`, 'gi');
  const parts = text.split(regex);
  const vocabMap = new Map(vocabulary.map((v) => [v.term.toLowerCase(), v]));

  return (
    <>
      {parts.map((part, idx) => {
        const match = vocabMap.get(part.toLowerCase());
        if (!match) {
          return <span key={idx}>{part}</span>;
        }
        const key = `${match.term}-${idx}`;
        const isOpen = openTerm === key;

        return (
          <span key={key} className="relative inline-block">
            <button
              type="button"
              onClick={() => setOpenTerm(isOpen ? null : key)}
              onMouseEnter={() => setOpenTerm(key)}
              onMouseLeave={() => setOpenTerm((prev) => (prev === key ? null : prev))}
              onFocus={() => setOpenTerm(key)}
              onBlur={() => setOpenTerm((prev) => (prev === key ? null : prev))}
              aria-expanded={isOpen}
              className="underline decoration-[#a47926] decoration-dotted underline-offset-4 font-medium text-[#241d18] hover:text-[#8e1f1c] hover:decoration-[#8e1f1c] cursor-help transition-colors"
            >
              {part}
            </button>
            {isOpen && (
              <span
                role="tooltip"
                className="absolute bottom-full left-1/2 z-30 mb-2 w-60 -translate-x-1/2 rounded-sm border border-[#d3c5aa] bg-[#241d18] p-3 text-left text-xs leading-relaxed text-[#faf6ee] shadow-lg"
              >
                <strong className="block font-semibold text-[#e6c77b] capitalize">
                  {match.term}
                </strong>
                <span className="mt-1 block">{match.definition}</span>
              </span>
            )}
          </span>
        );
      })}
    </>
  );
}
