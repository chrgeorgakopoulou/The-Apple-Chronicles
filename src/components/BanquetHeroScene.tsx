import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CharacterProfile } from '../types';
import { getCategoryLabel } from '../utils/filters';

interface BanquetHeroSceneProps {
  characters: CharacterProfile[];
  onSelectCharacter: (characterId: string) => void;
  activeId?: string | null;
  onActiveChange?: (id: string | null) => void;
}

/**
 * Exact hotspot positions (percentage of the 910 x 1168 Marco De Angelis cartoon)
 * placed beside each guest's torso/shoulder so every cartoon expression stays visible.
 */
const CARTOON_HOTSPOTS: Record<
  string,
  { x: number; y: number; seat: string; labelSide: 'left' | 'right' | 'top' }
> = {
  'william-tell': { x: 37.5, y: 23.2, seat: '01', labelSide: 'top' },
  'the-serpent': { x: 54.0, y: 15.5, seat: '02', labelSide: 'top' },
  adam: { x: 67.2, y: 20.8, seat: '03', labelSide: 'left' },
  eve: { x: 75.5, y: 29.2, seat: '04', labelSide: 'left' },
  'isaac-newton': { x: 76.5, y: 50.0, seat: '05', labelSide: 'left' },
  'snow-white': { x: 86.2, y: 66.8, seat: '06', labelSide: 'left' },
  'bill-gates': { x: 68.5, y: 81.2, seat: '07', labelSide: 'left' },
  'the-evil-queen': { x: 42.2, y: 71.8, seat: '08', labelSide: 'right' },
  aphrodite: { x: 32.0, y: 59.8, seat: '09', labelSide: 'right' },
  paris: { x: 26.8, y: 48.2, seat: '10', labelSide: 'right' },
  walter: { x: 24.8, y: 36.8, seat: '11', labelSide: 'right' },
};

/**
 * Hand-inked scalloped fig-leaf garments overlaid directly in the 910x1168
 * coordinate space so Adam and Eve are modestly dressed for 12-year-old students
 * while keeping the supplied Marco De Angelis cartoon file untouched.
 */
function ModestFigLeafOverlays() {
  return (
    <svg
      viewBox="0 0 910 1168"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="figSage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#729958" />
          <stop offset="100%" stopColor="#4f743a" />
        </linearGradient>
        <linearGradient id="figOlive" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#5e8646" />
          <stop offset="100%" stopColor="#3e612e" />
        </linearGradient>
        <linearGradient id="figDeep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4c7038" />
          <stop offset="100%" stopColor="#304e23" />
        </linearGradient>
      </defs>

      {/* Adam: scalloped botanical fig-leaf tunic covering shoulders, chest, torso, and waist */}
      <g stroke="#241d18" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
        {/* Back/base lobed leaf silhouette matching shoulder line to table edge */}
        <path
          d="M540,322
             Q526,334 519,352
             Q507,366 510,384
             Q504,402 515,418
             Q517,438 529,454
             Q535,478 552,497
             Q570,480 582,458
             Q598,442 597,418
             Q606,396 599,372
             Q601,346 584,332
             Q570,322 554,328
             Q548,318 540,322 Z"
          fill="url(#figOlive)"
        />
        {/* Left lobed shoulder leaf */}
        <path
          d="M541,323
             Q526,334 522,350
             Q514,358 518,370
             Q529,376 539,368
             Q546,380 556,374
             Q562,360 558,342
             Q554,328 541,323 Z"
          fill="url(#figSage)"
        />
        {/* Right lobed shoulder leaf */}
        <path
          d="M562,326
             Q578,328 589,344
             Q598,354 595,372
             Q583,380 572,372
             Q564,380 555,368
             Q552,350 562,326 Z"
          fill="url(#figSage)"
        />
        {/* Central scalloped fig leaf covering chest & belly */}
        <path
          d="M555,362
             Q542,360 532,372
             Q516,370 515,388
             Q510,404 524,414
             Q526,432 544,434
             Q554,444 568,434
             Q586,434 590,414
             Q601,402 594,384
             Q590,368 574,372
             Q566,358 555,362 Z"
          fill="url(#figDeep)"
        />
        {/* Lower waist scalloped leaf tucked naturally beside the table */}
        <path
          d="M527,426
             Q542,422 555,432
             Q568,422 586,432
             Q580,454 568,470
             Q560,486 551,496
             Q540,480 534,462
             Q524,444 527,426 Z"
          fill="url(#figSage)"
        />
        {/* Delicate hand-drawn veins */}
        <g stroke="#1e2d17" strokeWidth="1.15" opacity="0.72" fill="none">
          <path d="M540,326 Q538,348 536,368" />
          <path d="M566,330 Q572,348 578,368" />
          <path d="M556,366 Q555,400 555,432" />
          <path d="M556,386 L530,378 M556,396 L582,388 M555,412 L532,410 M555,414 L582,414" />
          <path d="M554,434 Q552,462 551,490" />
        </g>
        {/* Neckline leaf collar */}
        <path
          d="M532,326 Q554,339 576,328"
          fill="none"
          stroke="#2d4c23"
          strokeWidth="2.4"
        />
      </g>

      {/* Eve: modest scalloped fig-leaf dress/wrap covering chest, torso, side, and lap */}
      <g stroke="#241d18" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
        {/* Base lobed leaf silhouette covering from collar cleanly down to lap */}
        <path
          d="M600,404
             Q582,414 574,434
             Q562,448 559,468
             Q552,492 558,514
             Q556,536 566,554
             Q574,578 592,589
             Q614,586 628,570
             Q644,552 643,528
             Q649,500 644,474
             Q640,444 624,422
             Q616,406 600,404 Z"
          fill="url(#figOlive)"
        />
        {/* Upper bodice scalloped fig leaf covering chest modestly */}
        <path
          d="M598,408
             Q582,416 574,434
             Q562,442 561,460
             Q558,476 574,480
             Q586,488 602,480
             Q618,486 628,472
             Q638,456 629,436
             Q626,418 612,412
             Q606,406 598,408 Z"
          fill="url(#figSage)"
        />
        {/* Shoulder drape leaf tucked under Eve's hair */}
        <path
          d="M612,412
             Q628,422 637,440
             Q644,458 638,476
             Q624,480 612,468
             Q606,450 612,412 Z"
          fill="url(#figDeep)"
        />
        {/* Overlapping lobed waist fig leaf */}
        <path
          d="M562,478
             Q576,472 590,480
             Q608,472 626,480
             Q640,488 640,508
             Q640,528 626,536
             Q610,544 592,538
             Q574,544 562,528
             Q554,510 562,478 Z"
          fill="url(#figDeep)"
        />
        {/* Seated skirt scalloped fig leaf over lower torso & hip */}
        <path
          d="M564,530
             Q582,524 600,534
             Q620,526 636,538
             Q640,558 626,574
             Q610,588 590,584
             Q574,578 566,558
             Q558,544 564,530 Z"
          fill="url(#figSage)"
        />
        {/* Delicate hand-drawn veins */}
        <g stroke="#1e2d17" strokeWidth="1.15" opacity="0.72" fill="none">
          <path d="M598,412 Q594,444 592,478" />
          <path d="M595,436 L572,438 M594,456 L622,452" />
          <path d="M620,418 Q626,442 626,468" />
          <path d="M598,482 Q596,510 595,536" />
          <path d="M596,502 L568,498 M596,514 L628,508 M596,536 Q596,560 596,582" />
        </g>
        {/* Neckline leaf collar */}
        <path
          d="M580,420 Q602,432 624,420"
          fill="none"
          stroke="#2d4c23"
          strokeWidth="2.4"
        />
      </g>
    </svg>
  );
}

export function BanquetHeroScene({
  characters,
  onSelectCharacter,
  activeId: controlledActiveId,
  onActiveChange,
}: BanquetHeroSceneProps) {
  const [internalHoveredId, setInternalHoveredId] = useState<string | null>(null);
  const activeId = controlledActiveId !== undefined ? controlledActiveId : internalHoveredId;

  const setHovered = (id: string | null) => {
    setInternalHoveredId(id);
    onActiveChange?.(id);
  };

  const activeCharacter = activeId ? characters.find((c) => c.id === activeId) ?? null : null;

  return (
    <figure className="mx-auto w-full max-w-[540px]">
      <div className="relative rounded-sm border border-[#d6c8ad] bg-[#faf6ee] p-2.5 sm:p-3 shadow-sm">
        {/* Fine gold museum exhibition inner border — overflow-visible so tooltips never clip */}
        <div className="relative rounded-[2px] border border-[#c8b38f]/70 bg-white">
          <div className="relative aspect-[910/1168] w-full select-none">
            <img
              src="/assets/aistudio/image_6530fa98.png"
              alt="Interactive banquet cartoon by Marco De Angelis showing eleven characters connected to an apple gathered around a dinner table."
              className="h-full w-full object-cover"
              draggable={false}
            />

            {/* School-appropriate botanical fig-leaf clothing overlays for Adam & Eve */}
            <ModestFigLeafOverlays />

            {/* Eleven clickable character hotspots */}
            {characters.map((guest) => {
              const spot = CARTOON_HOTSPOTS[guest.id];
              if (!spot) return null;
              const isActive = activeId === guest.id;

              const tooltipPosClass =
                spot.labelSide === 'right'
                  ? 'left-full top-1/2 -translate-y-1/2 ml-2'
                  : spot.labelSide === 'top'
                  ? 'bottom-full left-1/2 -translate-x-1/2 mb-2'
                  : 'right-full top-1/2 -translate-y-1/2 mr-2';

              return (
                <button
                  key={guest.id}
                  type="button"
                  data-testid={`hotspot-${guest.id}`}
                  aria-label={`Open profile for ${guest.name} (${getCategoryLabel(guest.category)})`}
                  onMouseEnter={() => setHovered(guest.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(guest.id)}
                  onBlur={() => setHovered(null)}
                  onClick={() => onSelectCharacter(guest.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-6 w-6 sm:h-[26px] sm:w-[26px] items-center justify-center rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e1f1c] ${
                    isActive
                      ? 'z-30 scale-115 bg-[#8e1f1c] text-[#faf6ee] ring-2 ring-[#faf6ee] shadow-md'
                      : 'z-20 bg-[#faf6ee]/90 text-[#241d18] ring-[1.5px] ring-[#8e1f1c] hover:bg-[#8e1f1c] hover:text-[#faf6ee] shadow-sm'
                  }`}
                >
                  <span className="text-[9px] sm:text-[10px] font-bold tabular-nums leading-none">
                    {spot.seat}
                  </span>

                  {/* Hover / focus name tooltip — always points inward so it never clips */}
                  <span
                    className={`pointer-events-none absolute whitespace-nowrap rounded-sm border border-[#d3c5aa] bg-[#241d18] px-2.5 py-1 text-[11px] font-medium text-[#faf6ee] shadow-md transition-opacity duration-150 ${tooltipPosClass} ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="block leading-tight">{guest.name}</span>
                    <span className="block text-[9px] font-normal text-[#e3d4b8]">
                      {getCategoryLabel(guest.category)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Museum plate attribution caption */}
      <figcaption className="mt-2.5 space-y-1 text-center text-[11px] leading-snug text-[#5c5047]">
        <p className="font-medium text-[#241d18]">
          {activeCharacter ? (
            <button
              type="button"
              onClick={() => onSelectCharacter(activeCharacter.id)}
              className="inline-flex items-center gap-1 text-[#8e1f1c] hover:underline cursor-pointer"
            >
              <span>
                {activeCharacter.name} ({getCategoryLabel(activeCharacter.category)}) — Open profile
              </span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </button>
          ) : (
            'Select any numbered guest (01–11) on the cartoon to open their profile.'
          )}
        </p>
        <p className="italic">
          Cartoon by Italian artist Marco De Angelis (use subject to artist permission). Modest
          fig-leaf overlays added for school use.
        </p>
      </figcaption>
    </figure>
  );
}
