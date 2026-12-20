import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, User } from 'lucide-react';
import type { CharacterProfile, StoryScene, Storybook } from '../types';
import type { SpeechState } from '../hooks/useSpeechNarration';
import { clampSceneIndex, getCategoryLabel } from '../utils/filters';
import { AudioControl } from './AudioControl';
import { MuseumImage, StoryCustomPlate } from './MuseumArtwork';

interface StoriesViewProps {
  stories: Storybook[];
  characters: CharacterProfile[];
  selectedStoryId: string | null;
  onSelectStory: (storyId: string | null) => void;
  onOpenCharacter: (characterId: string) => void;
  speech: SpeechState;
}

type FlipDirection = 'next' | 'prev';

const BOOK_SPINE_ACCENT: Record<Storybook['category'], string> = {
  legendary: 'border-l-[#1f4b37]',
  biblical: 'border-l-[#a47926]',
  historical: 'border-l-[#2c4a5e]',
  fictional: 'border-l-[#5f2b4b]',
  mythological: 'border-l-[#8e1f1c]',
};

function SceneArtwork({ scene }: { scene: StoryScene }) {
  if (scene.imageUrl) {
    return (
      <MuseumImage
        src={scene.imageUrl}
        alt={scene.alt}
        focalPosition={scene.focalPosition ?? '50% 50%'}
        fit={scene.fit ?? 'cover'}
        aspectClass="aspect-[16/9]"
        className="w-full rounded-[2px]"
      />
    );
  }
  if (scene.customVisual) {
    return (
      <div className="overflow-hidden rounded-[2px]">
        <StoryCustomPlate variant={scene.customVisual} alt={scene.alt} />
      </div>
    );
  }
  return null;
}

export function StoriesView({
  stories,
  characters,
  selectedStoryId,
  onSelectStory,
  onOpenCharacter,
  speech,
}: StoriesViewProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<FlipDirection | null>(null);
  const [turningFromScene, setTurningFromScene] = useState<StoryScene | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);

  const selectedStory = stories.find((s) => s.id === selectedStoryId) ?? null;

  const clearTimers = () => {
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearTimers();
    setSceneIndex(0);
    setFlipDirection(null);
    setTurningFromScene(null);
    speech.stop();
    return clearTimers;
  }, [selectedStoryId]);

  const turnToScene = (targetIdx: number) => {
    if (!selectedStory) return;
    const clampedTarget = clampSceneIndex(targetIdx, selectedStory.scenes.length);
    const currentIdx = clampSceneIndex(sceneIndex, selectedStory.scenes.length);
    if (clampedTarget === currentIdx || flipDirection !== null) return;

    speech.stop();
    const direction: FlipDirection = clampedTarget > currentIdx ? 'next' : 'prev';
    const currentScene = selectedStory.scenes[currentIdx];

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setSceneIndex(clampedTarget);
      return;
    }

    setTurningFromScene(currentScene);
    setFlipDirection(direction);

    // Swap underlying spread smoothly as the turning leaf crosses the spine
    swapTimerRef.current = window.setTimeout(() => {
      setSceneIndex(clampedTarget);
    }, 180);

    flipTimerRef.current = window.setTimeout(() => {
      setFlipDirection(null);
      setTurningFromScene(null);
    }, 520);
  };

  useEffect(() => {
    if (!selectedStory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        turnToScene(sceneIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        turnToScene(sceneIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStory, sceneIndex, flipDirection]);

  if (selectedStory) {
    const safeIdx = clampSceneIndex(sceneIndex, selectedStory.scenes.length);
    const scene = selectedStory.scenes[safeIdx];
    const totalScenes = selectedStory.scenes.length;
    const linkedCharacters = characters.filter((c) => selectedStory.characterIds.includes(c.id));
    const canGoPrev = safeIdx > 0;
    const canGoNext = safeIdx < totalScenes - 1;
    const leftPageNum = safeIdx * 2 + 1;
    const rightPageNum = safeIdx * 2 + 2;

    return (
      <article className="animate-fade-rise space-y-8 py-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 no-print">
          <button
            type="button"
            onClick={() => {
              speech.stop();
              onSelectStory(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5c5047] hover:text-[#8e1f1c] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All six books</span>
          </button>

          <p className="text-xs tabular-nums text-[#5c5047]">
            Book {selectedStory.number} of 06 · Spread {safeIdx + 1} of {totalScenes} · Pages{' '}
            {leftPageNum}–{rightPageNum}
          </p>
        </div>

        {/* Storybook Title Block */}
        <header className="space-y-1.5 border-b border-[#dfd4be] pb-5">
          <p className="text-xs font-medium text-[#8e1f1c]">
            {getCategoryLabel(selectedStory.category)} · {selectedStory.setting}
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#241d18]">
                {selectedStory.title}
              </h1>
              <p className="font-display text-xl italic text-[#5c5047]">{selectedStory.subtitle}</p>
            </div>
            <p className="hidden sm:flex items-center gap-1.5 text-xs text-[#5c5047] no-print">
              <BookOpen className="h-3.5 w-3.5 text-[#8e1f1c]" aria-hidden="true" />
              <span>Click the right page to turn forward, or left page to turn back</span>
            </p>
          </div>
        </header>

        {/* Interactive Hardcover Open Flipping Book */}
        <section
          aria-label={`${selectedStory.title} interactive flipping book`}
          className="book-perspective mx-auto max-w-6xl"
        >
          <div className="book-cover-frame rounded-[6px] p-2.5 sm:p-4 lg:p-5 print:bg-white print:p-0 print:shadow-none">
            {/* Stacked paper edges wrapper */}
            <div className="relative rounded-[3px] md:book-stacked-left">
              <div className="relative grid overflow-visible rounded-[3px] border border-[#c8b99d] md:book-stacked-right md:grid-cols-2">
                {/* LEFT PAGE — Illustration Plate (Click to flip back) */}
                <div
                  role={canGoPrev ? 'button' : undefined}
                  tabIndex={canGoPrev ? 0 : undefined}
                  aria-label={canGoPrev ? 'Previous page' : undefined}
                  onClick={() => canGoPrev && turnToScene(safeIdx - 1)}
                  onKeyDown={(e) => {
                    if (canGoPrev && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      turnToScene(safeIdx - 1);
                    }
                  }}
                  className={`group/left book-page-left relative flex min-h-[340px] flex-col justify-between gap-5 border-b border-[#dfd4be] p-5 sm:p-7 lg:min-h-[455px] lg:p-8 md:rounded-l-[2px] md:border-b-0 md:border-r md:border-[#d1c1a5] ${
                    canGoPrev ? 'cursor-pointer select-none' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-medium tracking-wide text-[#756657]">
                    <span className="uppercase">{selectedStory.title}</span>
                    <span>{scene.figureLabel}</span>
                  </div>

                  {/* Framed illustration centered on parchment so zero faces clip */}
                  <div
                    key={`left-${scene.id}`}
                    className={`my-auto rounded-[3px] border border-[#cbb99b] bg-[#f4ecdc] p-1.5 shadow-inner sm:p-2 ${
                      flipDirection ? 'animate-book-reveal' : ''
                    }`}
                  >
                    <SceneArtwork scene={scene} />
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs text-[#6b5d4e]">
                    <span className="tabular-nums font-medium">p. {leftPageNum}</span>
                    {canGoPrev ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8e1f1c] opacity-75 transition-opacity group-hover/left:opacity-100 no-print">
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Previous page</span>
                      </span>
                    ) : (
                      <span className="text-[11px] italic text-[#8a7a68]">Opening spread</span>
                    )}
                  </div>

                  {/* Subtle curled bottom-left corner cue */}
                  {canGoPrev && (
                    <span
                      aria-hidden="true"
                      className="book-curl-left pointer-events-none absolute bottom-0 left-0 h-8 w-8 no-print"
                    />
                  )}
                </div>

                {/* RIGHT PAGE — Heading, Text, Audio (Click to flip forward) */}
                <div
                  role={canGoNext ? 'button' : undefined}
                  tabIndex={canGoNext ? 0 : undefined}
                  aria-label={canGoNext ? 'Next page' : undefined}
                  onClick={() => canGoNext && turnToScene(safeIdx + 1)}
                  onKeyDown={(e) => {
                    if (canGoNext && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      turnToScene(safeIdx + 1);
                    }
                  }}
                  className={`group/right book-page-right relative flex min-h-[340px] flex-col justify-between gap-5 p-6 sm:p-7 lg:min-h-[430px] lg:p-8 md:rounded-r-[2px] ${
                    canGoNext ? 'cursor-pointer select-none' : ''
                  }`}
                >
                  <div
                    key={`right-${scene.id}`}
                    className={`flex flex-1 flex-col justify-between gap-5 ${
                      flipDirection ? 'animate-book-reveal' : ''
                    }`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-wide text-[#8e1f1c]">
                        <span className="uppercase">
                          Chapter {selectedStory.number} · Scene {scene.sceneNumber} of {totalScenes}
                        </span>
                        <span className="text-[#756657]">{selectedStory.subtitle}</span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-[2.1rem] font-bold leading-tight text-[#241d18]">
                        {scene.sceneNumber}. {scene.heading}
                      </h2>

                      <div className="h-[1px] w-16 bg-[#c6a662]" aria-hidden="true" />

                      <p className="archival-drop-cap text-base sm:text-[1.125rem] leading-[1.78] text-[#2e2620]">
                        {scene.caption}
                      </p>

                      {scene.highlightNote && (
                        <p className="border-l-2 border-[#a47926] bg-[#f3ecde]/80 px-3.5 py-2.5 text-xs sm:text-sm italic leading-relaxed text-[#4f4339]">
                          Museum note: {scene.highlightNote}
                        </p>
                      )}
                    </div>

                    {/* Keep audio clicks completely isolated from page flipping */}
                    <div
                      className="no-print"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <AudioControl
                        id={`scene-${scene.id}`}
                        text={scene.narration}
                        label="Listen to page"
                        speech={speech}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#e3d7c0] pt-3 text-xs text-[#6b5d4e]">
                    {canGoNext ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8e1f1c] opacity-80 transition-opacity group-hover/right:opacity-100 no-print">
                        <span>Click page to turn</span>
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="text-[11px] italic text-[#1f4b37]">End of story</span>
                    )}
                    <span className="tabular-nums font-medium">p. {rightPageNum}</span>
                  </div>

                  {/* Subtle curled bottom-right corner cue */}
                  {canGoNext && (
                    <span
                      aria-hidden="true"
                      className="book-curl-right pointer-events-none absolute bottom-0 right-0 h-9 w-9 no-print"
                    />
                  )}
                </div>

                {/* Central stitched spine crease highlight (desktop only) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#2e231a]/22 via-[#2e231a]/6 to-[#2e231a]/20"
                />

                {/* 3D Animated Turning Paper Sheet Overlay */}
                {flipDirection === 'next' && turningFromScene && (
                  <div
                    aria-hidden="true"
                    className="animate-book-flip-next book-page-right pointer-events-none hidden md:flex absolute inset-y-0 right-0 w-1/2 flex-col justify-between rounded-r-[2px] border-l border-[#cbb99b] p-10 shadow-xl z-20"
                  >
                    <div className="space-y-4 opacity-85">
                      <p className="text-[11px] uppercase tracking-wide text-[#8e1f1c]">
                        Scene {turningFromScene.sceneNumber} of {totalScenes}
                      </p>
                      <h3 className="font-display text-3xl font-bold text-[#241d18]">
                        {turningFromScene.sceneNumber}. {turningFromScene.heading}
                      </h3>
                      <p className="text-base leading-relaxed text-[#3e342c] line-clamp-5">
                        {turningFromScene.caption}
                      </p>
                    </div>
                  </div>
                )}

                {flipDirection === 'prev' && turningFromScene && (
                  <div
                    aria-hidden="true"
                    className="animate-book-flip-prev book-page-left pointer-events-none hidden md:flex absolute inset-y-0 left-0 w-1/2 flex-col justify-center rounded-l-[2px] border-r border-[#cbb99b] p-8 shadow-xl z-20"
                  >
                    <div className="rounded-[3px] border border-[#cbb99b] bg-[#f4ecdc] p-2 opacity-90">
                      <SceneArtwork scene={turningFromScene} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Compact Flipping Book Controls Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#dfd4be] bg-[#faf6ee] px-4 py-3 sm:px-6 no-print">
            <button
              type="button"
              disabled={!canGoPrev || flipDirection !== null}
              onClick={() => turnToScene(safeIdx - 1)}
              className="inline-flex items-center gap-2 rounded-sm border border-[#d3c5aa] bg-[#f3ecde] px-4 py-2 text-sm font-medium text-[#241d18] transition-colors hover:border-[#8e1f1c] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous page</span>
            </button>

            <div className="flex items-center gap-2" role="group" aria-label="Jump to story page">
              {selectedStory.scenes.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  aria-label={`Open spread ${sc.sceneNumber}: ${sc.heading}`}
                  aria-current={idx === safeIdx ? 'step' : undefined}
                  onClick={() => turnToScene(idx)}
                  className={`h-8 w-8 rounded-sm text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    idx === safeIdx
                      ? 'bg-[#8e1f1c] text-[#faf6ee]'
                      : 'bg-[#f3ecde] text-[#5c5047] hover:bg-[#e5d8be]'
                  }`}
                >
                  {sc.sceneNumber}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={!canGoNext || flipDirection !== null}
              onClick={() => turnToScene(safeIdx + 1)}
              className="inline-flex items-center gap-2 rounded-sm bg-[#8e1f1c] px-4 py-2 text-sm font-medium text-[#faf6ee] transition-colors hover:bg-[#6b1412] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next page</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Accuracy Reminder & Linked Character Profiles */}
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-12">
          <div className="rounded-sm border border-[#d6c8ad] bg-[#f3ecde] p-5 space-y-1.5 md:col-span-7 print-surface">
            <h3 className="text-sm font-semibold text-[#241d18]">
              Fact, Legend, Myth or Fiction?
            </h3>
            <p className="text-sm leading-relaxed text-[#4a3f37]">
              {selectedStory.accuracyReminder}
            </p>
          </div>

          <div className="rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-5 space-y-3 md:col-span-5 no-print">
            <h3 className="text-sm font-semibold text-[#241d18]">Characters in this story</h3>
            <div className="flex flex-wrap gap-2">
              {linkedCharacters.map((guest) => (
                <button
                  key={guest.id}
                  type="button"
                  onClick={() => {
                    speech.stop();
                    onOpenCharacter(guest.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#d3c5aa] bg-[#f3ecde] px-3 py-1.5 text-xs font-medium text-[#241d18] hover:border-[#1f4b37] hover:text-[#1f4b37] transition-colors cursor-pointer"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{guest.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Full print summary of all pages when printing */}
        <div className="hidden print:block space-y-4 border-t border-[#d4d4d4] pt-6">
          <h3 className="font-display text-2xl font-bold">All Pages in {selectedStory.title}</h3>
          {selectedStory.scenes.map((sc) => (
            <div key={sc.id} className="space-y-1 border-b border-[#e5e5e5] pb-3">
              <p className="font-semibold">
                Scene {sc.sceneNumber}: {sc.heading}
              </p>
              <p className="text-sm">{sc.caption}</p>
            </div>
          ))}
        </div>
      </article>
    );
  }

  return (
    <div className="animate-fade-rise space-y-8 py-6">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-medium text-[#8e1f1c]">Section 02 · Interactive Storybooks</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#241d18]">
          The Six Stories
        </h1>
        <p className="text-base leading-relaxed text-[#5c5047]">
          Choose any illustrated hardcover book below to open it and turn through five spreads—with
          the illustration on the left page, accessible English storytelling on the right, and
          optional audio narration.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => {
          const castNames = characters
            .filter((c) => story.characterIds.includes(c.id))
            .map((c) => c.name)
            .join(', ');

          return (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectStory(story.id)}
              className={`group flex flex-col overflow-hidden rounded-r-[5px] rounded-l-[2px] border border-[#d6c8ad] border-l-[6px] ${BOOK_SPINE_ACCENT[story.category]} bg-[#faf6ee] text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8e1f1c] hover:bg-[#fffcf6] hover:shadow-md cursor-pointer`}
            >
              {story.coverImage ? (
                <MuseumImage
                  src={story.coverImage}
                  alt={story.coverAlt}
                  focalPosition={story.coverFocus ?? '50% 50%'}
                  fit={story.coverFit ?? 'cover'}
                  aspectClass="aspect-[16/9]"
                  className="group-hover:[&_img]:scale-[1.03]"
                />
              ) : story.coverCustomVisual ? (
                <StoryCustomPlate variant={story.coverCustomVisual} alt={story.coverAlt} />
              ) : null}
              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-1.5">
                  <p className="text-xs tabular-nums text-[#5c5047]">
                    Book {story.number} · {getCategoryLabel(story.category)} · 5 spreads
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#241d18] group-hover:text-[#8e1f1c] transition-colors">
                    {story.title}
                  </h2>
                  <p className="text-xs font-medium text-[#1f4b37]">{castNames}</p>
                  <p className="pt-1 text-sm leading-relaxed text-[#4a3f37]">{story.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8e1f1c] group-hover:underline">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open book</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
