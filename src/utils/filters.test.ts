import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSceneIndex,
  filterCharacters,
  filterGlossary,
  filterResources,
  getCategoryLabel,
  runGlobalSearch,
} from './filters';
import type { CharacterProfile, GlossaryEntry, ResourceItem, Storybook, SymbolConcept } from '../types';

const sampleCharacters: CharacterProfile[] = [
  {
    id: 'william-tell',
    seatOrder: 1,
    name: 'William Tell',
    shortTitle: 'Swiss folk hero',
    intro: 'A legendary archer from Switzerland.',
    category: 'legendary',
    period: 'c. 1307',
    origin: 'Switzerland',
    accentColor: 'forest',
    whoAmI: 'Archer',
    whenAndWhere: 'Altdorf',
    storyOverview: 'Crossbow shot through an apple.',
    storyDetailed: [],
    appleConnection: 'Shot an apple from his son Walter.',
    appleSymbolism: 'Courage and freedom.',
    accuracyNote: 'Swiss legend.',
    didYouKnow: [],
    vocabulary: [{ term: 'crossbow', definition: 'A weapon that shoots arrows.' }],
    relatedIllustrations: [],
    relatedStoryIds: ['apple-of-courage'],
    narrationText: '',
    sources: [],
    hotspot: { xPercent: 10, yPercent: 50 },
    portraitAlt: 'William Tell',
  },
  {
    id: 'isaac-newton',
    seatOrder: 5,
    name: 'Isaac Newton',
    shortTitle: 'English scientist',
    intro: 'Observed a falling apple in 1666.',
    category: 'historical',
    period: '1643–1727',
    origin: 'England',
    accentColor: 'gold',
    whoAmI: 'Scientist',
    whenAndWhere: 'Woolsthorpe Manor',
    storyOverview: 'Thought about gravity.',
    storyDetailed: [],
    appleConnection: 'Watched an apple fall.',
    appleSymbolism: 'Discovery and curiosity.',
    accuracyNote: 'Did not hit his head.',
    didYouKnow: [],
    vocabulary: [{ term: 'gravity', definition: 'A pulling force.' }],
    relatedIllustrations: [],
    relatedStoryIds: ['apple-of-discovery'],
    narrationText: '',
    sources: [],
    hotspot: { xPercent: 40, yPercent: 50 },
    portraitAlt: 'Isaac Newton',
  },
];

const sampleResources: ResourceItem[] = [
  {
    id: 'r1',
    title: 'Woolsthorpe Manor',
    publisher: 'National Trust',
    description: 'Newton apple tree guide.',
    language: 'English',
    url: 'https://www.nationaltrust.org.uk/',
    type: 'museum',
    topic: 'Science',
    characterIds: ['isaac-newton'],
    verified: true,
  },
  {
    id: 'r2',
    title: 'Pending Item',
    publisher: 'Archive',
    description: 'Teacher review needed.',
    language: 'English',
    url: 'https://example.org/',
    type: 'article',
    topic: 'History',
    characterIds: ['william-tell'],
    verified: false,
  },
];

const sampleGlossary: GlossaryEntry[] = [
  {
    id: 'g1',
    term: 'Gravity',
    partOfSpeech: 'noun',
    definition: 'The force that pulls objects toward Earth.',
    example: 'Gravity pulled the apple down.',
    relatedCharacterIds: ['isaac-newton'],
  },
  {
    id: 'g2',
    term: 'Crossbow',
    partOfSpeech: 'noun',
    definition: 'A bow mounted on wood.',
    example: 'William Tell held a crossbow.',
    relatedCharacterIds: ['william-tell'],
  },
];

test('filterCharacters filters by category and search query including vocabulary', () => {
  assert.equal(filterCharacters(sampleCharacters, 'all', '').length, 2);
  assert.equal(filterCharacters(sampleCharacters, 'legendary', '').length, 1);
  assert.equal(filterCharacters(sampleCharacters, 'all', 'gravity')[0].id, 'isaac-newton');
  assert.equal(filterCharacters(sampleCharacters, 'all', 'switzerland')[0].id, 'william-tell');
});

test('filterResources hides unverified links by default and supports character/type filters', () => {
  assert.equal(filterResources(sampleResources, {}).length, 1);
  assert.equal(filterResources(sampleResources, { includeUnverified: true }).length, 2);
  assert.equal(
    filterResources(sampleResources, { characterId: 'isaac-newton', type: 'museum' }).length,
    1
  );
  assert.equal(
    filterResources(sampleResources, { characterId: 'william-tell', type: 'article' }).length,
    0
  );
});

test('filterGlossary filters by letter and sorts alphabetically', () => {
  const sorted = filterGlossary(sampleGlossary, '', 'all');
  assert.equal(sorted[0].term, 'Crossbow');
  assert.equal(sorted[1].term, 'Gravity');
  assert.equal(filterGlossary(sampleGlossary, '', 'g').length, 1);
});

test('clampSceneIndex keeps index inside storybook bounds', () => {
  assert.equal(clampSceneIndex(-2, 5), 0);
  assert.equal(clampSceneIndex(0, 5), 0);
  assert.equal(clampSceneIndex(3, 5), 3);
  assert.equal(clampSceneIndex(9, 5), 4);
  assert.equal(clampSceneIndex(2, 0), 0);
});

test('runGlobalSearch aggregates matches cleanly across sections', () => {
  const stories: Storybook[] = [];
  const symbols: SymbolConcept[] = [];
  const empty = runGlobalSearch('   ', {
    characters: sampleCharacters,
    stories,
    symbols,
    resources: sampleResources,
    glossary: sampleGlossary,
  });
  assert.equal(empty.totalCount, 0);

  const results = runGlobalSearch('apple', {
    characters: sampleCharacters,
    stories,
    symbols,
    resources: sampleResources,
    glossary: sampleGlossary,
  });
  assert.equal(results.characters.length, 2);
  assert.equal(results.resources.length, 1);
  assert.equal(results.glossary.length, 1);
  assert.equal(results.totalCount, 4);
});

test('getCategoryLabel returns clean Title Case labels', () => {
  assert.equal(getCategoryLabel('mythological'), 'Mythological');
  assert.equal(getCategoryLabel('biblical'), 'Biblical');
});
