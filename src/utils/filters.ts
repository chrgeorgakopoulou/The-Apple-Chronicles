import type {
  CharacterCategory,
  CharacterProfile,
  GlossaryEntry,
  ResourceItem,
  ResourceType,
  Storybook,
  SymbolConcept,
} from '../types';

export function filterCharacters(
  characters: CharacterProfile[],
  category: CharacterCategory | 'all',
  query: string
): CharacterProfile[] {
  const q = query.trim().toLowerCase();
  return characters.filter((character) => {
    const matchesCategory = category === 'all' || character.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      character.name.toLowerCase().includes(q) ||
      character.shortTitle.toLowerCase().includes(q) ||
      character.intro.toLowerCase().includes(q) ||
      character.origin.toLowerCase().includes(q) ||
      character.period.toLowerCase().includes(q) ||
      character.appleSymbolism.toLowerCase().includes(q) ||
      character.storyOverview.toLowerCase().includes(q) ||
      character.vocabulary.some(
        (item) =>
          item.term.toLowerCase().includes(q) ||
          item.definition.toLowerCase().includes(q)
      )
    );
  });
}

export function filterResources(
  resources: ResourceItem[],
  options: {
    characterId?: string | 'all';
    topic?: string | 'all';
    type?: ResourceType | 'all';
    query?: string;
    includeUnverified?: boolean;
  }
): ResourceItem[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const characterId = options.characterId ?? 'all';
  const topic = options.topic ?? 'all';
  const type = options.type ?? 'all';
  const includeUnverified = options.includeUnverified ?? false;

  return resources.filter((item) => {
    if (!includeUnverified && !item.verified) return false;
    if (characterId !== 'all' && !item.characterIds.includes(characterId)) {
      return false;
    }
    if (topic !== 'all' && item.topic !== topic) {
      return false;
    }
    if (type !== 'all' && item.type !== type) {
      return false;
    }
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.publisher.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.topic.toLowerCase().includes(q)
    );
  });
}

export function filterGlossary(
  entries: GlossaryEntry[],
  query: string,
  letter: string | 'all'
): GlossaryEntry[] {
  const q = query.trim().toLowerCase();
  const targetLetter = letter.toLowerCase();
  return entries
    .filter((entry) => {
      if (targetLetter !== 'all' && !entry.term.toLowerCase().startsWith(targetLetter)) {
        return false;
      }
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => a.term.localeCompare(b.term));
}

export function clampSceneIndex(index: number, totalScenes: number): number {
  if (totalScenes <= 0) return 0;
  if (index < 0) return 0;
  if (index >= totalScenes) return totalScenes - 1;
  return index;
}

export interface GlobalSearchResults {
  characters: CharacterProfile[];
  stories: Storybook[];
  symbols: SymbolConcept[];
  resources: ResourceItem[];
  glossary: GlossaryEntry[];
  totalCount: number;
}

export function runGlobalSearch(
  query: string,
  data: {
    characters: CharacterProfile[];
    stories: Storybook[];
    symbols: SymbolConcept[];
    resources: ResourceItem[];
    glossary: GlossaryEntry[];
  }
): GlobalSearchResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      characters: [],
      stories: [],
      symbols: [],
      resources: [],
      glossary: [],
      totalCount: 0,
    };
  }

  const characters = filterCharacters(data.characters, 'all', q);
  const stories = data.stories.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.subtitle.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.setting.toLowerCase().includes(q) ||
      s.scenes.some(
        (scene) =>
          scene.heading.toLowerCase().includes(q) ||
          scene.caption.toLowerCase().includes(q)
      )
  );
  const symbols = data.symbols.filter(
    (sym) =>
      sym.name.toLowerCase().includes(q) ||
      sym.shortDefinition.toLowerCase().includes(q) ||
      sym.explanation.toLowerCase().includes(q) ||
      sym.keyWord.toLowerCase().includes(q)
  );
  const resources = filterResources(data.resources, { query: q });
  const glossary = filterGlossary(data.glossary, q, 'all');

  return {
    characters,
    stories,
    symbols,
    resources,
    glossary,
    totalCount:
      characters.length +
      stories.length +
      symbols.length +
      resources.length +
      glossary.length,
  };
}

export function getCategoryLabel(category: CharacterCategory): string {
  switch (category) {
    case 'historical':
      return 'Historical';
    case 'legendary':
      return 'Legendary';
    case 'mythological':
      return 'Mythological';
    case 'biblical':
      return 'Biblical';
    case 'fictional':
      return 'Fictional';
  }
}
