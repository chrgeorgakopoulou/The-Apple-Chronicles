import { Volume2, Square } from 'lucide-react';
import type { SpeechState } from '../hooks/useSpeechNarration';

interface AudioControlProps {
  id: string;
  text: string;
  label?: string;
  speech: SpeechState;
  compact?: boolean;
}

export function AudioControl({
  id,
  text,
  label = 'Listen in English',
  speech,
  compact = false,
}: AudioControlProps) {
  if (!speech.supported) {
    return null;
  }

  const isPlaying = speech.speakingId === id;

  return (
    <div className="inline-flex flex-wrap items-center gap-2 no-print">
      <button
        type="button"
        onClick={() => speech.toggle(id, text)}
        aria-pressed={isPlaying}
        className={`inline-flex items-center gap-2 rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'px-3 py-1.5 text-xs font-medium' : 'px-4 py-2 text-sm font-medium'
        } ${
          isPlaying
            ? 'bg-[#8e1f1c] border-[#8e1f1c] text-[#faf6ee]'
            : 'bg-[#faf6ee] border-[#d3c5aa] text-[#241d18] hover:border-[#8e1f1c] hover:text-[#8e1f1c]'
        }`}
      >
        {isPlaying ? (
          <>
            <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Stop audio</span>
          </>
        ) : (
          <>
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>

      {!compact && (
        <div
          className="inline-flex items-center rounded-sm border border-[#dfd4be] bg-[#f3ecde] p-0.5 text-xs"
          role="group"
          aria-label="Reading speed"
        >
          <button
            type="button"
            onClick={() => speech.setRate(0.78)}
            aria-pressed={speech.rate < 0.85}
            className={`px-2 py-1 rounded-[2px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              speech.rate < 0.85
                ? 'bg-[#faf6ee] text-[#241d18] shadow-xs'
                : 'text-[#5c5047] hover:text-[#241d18]'
            }`}
          >
            Slow
          </button>
          <button
            type="button"
            onClick={() => speech.setRate(0.92)}
            aria-pressed={speech.rate >= 0.85}
            className={`px-2 py-1 rounded-[2px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              speech.rate >= 0.85
                ? 'bg-[#faf6ee] text-[#241d18] shadow-xs'
                : 'text-[#5c5047] hover:text-[#241d18]'
            }`}
          >
            Normal
          </button>
        </div>
      )}
    </div>
  );
}
