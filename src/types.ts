export type NavSection = 'home' | 'guests' | 'stories' | 'symbols' | 'explore';

export type CharacterCategory =
  | 'historical'
  | 'legendary'
  | 'mythological'
  | 'biblical'
  | 'fictional';

export interface VocabularyItem {
  term: string;
  definition: string;
  simpleExample?: string;
}

export interface ExternalSource {
  title: string;
  publisher: string;
  url: string;
  description: string;
  language: string;
  verified: boolean;
}

export interface RelatedIllustration {
  title: string;
  caption: string;
  sourceStoryId: string;
  focalPosition?: string;
  alt: string;
}

export interface CharacterProfile {
  id: string;
  seatOrder: number;
  name: string;
  shortTitle: string;
  intro: string;
  category: CharacterCategory;
  period: string;
  origin: string;
  accentColor: 'apple' | 'forest' | 'gold' | 'ink';
  whoAmI: string;
  whenAndWhere: string;
  storyOverview: string;
  storyDetailed: string[];
  appleConnection: string;
  appleSymbolism: string;
  accuracyNote: string;
  didYouKnow: string[];
  vocabulary: VocabularyItem[];
  relatedIllustrations: RelatedIllustration[];
  relatedStoryIds: string[];
  narrationText: string;
  sources: ExternalSource[];
  hotspot: {
    xPercent: number;
    yPercent: number;
    labelAlign?: 'left' | 'center' | 'right';
  };
  portraitImage?: string;
  portraitFocus?: string;
  portraitAlt: string;
}

export interface StoryScene {
  id: string;
  sceneNumber: number;
  heading: string;
  caption: string;
  narration: string;
  imageUrl?: string;
  customVisual?:
    | 'tell-linden-apple'
    | 'eden-walled-garden'
    | 'eden-middle-tree'
    | 'newton-cambridge-manor'
    | 'newton-principia-1687'
    | 'cottage-poison'
    | 'apple-offer'
    | 'queen-window-offer'
    | 'glass-chest'
    | 'innovation-desk'
    | 'innovation-gui'
    | 'innovation-rivalry'
    | 'innovation-future'
    | 'discord-three-goddesses'
    | 'discord-troy-horizon';
  focalPosition?: string;
  fit?: 'cover' | 'contain';
  alt: string;
  figureLabel: string;
  toneTint?: string;
  highlightNote?: string;
}

export interface Storybook {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  category: CharacterCategory;
  setting: string;
  characterIds: string[];
  coverImage?: string;
  coverFocus?: string;
  coverFit?: 'cover' | 'contain';
  coverCustomVisual?: 'poisoned-apple-cover' | 'innovation-cover';
  coverAlt: string;
  accuracyReminder: string;
  scenes: StoryScene[];
}

export interface SymbolConcept {
  id: string;
  name: string;
  shortDefinition: string;
  explanation: string;
  inEverydayLife: string;
  questionToReflect: string;
  colorTone: 'apple' | 'forest' | 'gold' | 'amber' | 'plum' | 'slate';
  appleMotif:
    | 'whole'
    | 'cut-seeds'
    | 'blossom'
    | 'golden'
    | 'two-tone'
    | 'leaf'
    | 'falling'
    | 'sprout'
    | 'crown'
    | 'mirror'
    | 'cross'
    | 'scales'
    | 'light'
    | 'twin'
    | 'compass'
    | 'hourglass';
  keyWord: string;
}

export type ResourceType =
  | 'article'
  | 'museum'
  | 'video'
  | 'artwork'
  | 'literary-source';

export interface ResourceItem {
  id: string;
  title: string;
  publisher: string;
  description: string;
  language: string;
  url: string;
  type: ResourceType;
  topic: string;
  characterIds: string[];
  verified: boolean;
  teacherNote?: string;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  pronunciation?: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  relatedCharacterIds: string[];
}
