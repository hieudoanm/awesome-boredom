import productsData from './data/products.json';
import queries from './data/queries.json';
import skillsData from './data/skills.json';
import topicsData from './data/topics.json';
import { HOW_TO as BUILD_HOW_TO } from './data/how-to/build';
import { HOW_TO as DEVELOP_HOW_TO } from './data/how-to/develop';
import { HOW_TO as RESEARCH_HOW_TO } from './data/how-to/research';
import { HOW_TO as WEIRD_SEARCH_HOW_TO } from './data/how-to/weird-search';
import type { Category, DataCategory, GameConfig, Item } from './types';

const scopedItemValue = (category: string, value: string): string => `${category}/${value}`;

const buildGameData = (data: DataCategory[], allLabel: string) => {
  const categories: Category[] = [
    { value: 'general', label: 'General' },
    ...data.map(({ value, label }) => ({ value, label })),
  ];
  const items: Item[] = [
    { value: 'all', label: allLabel, category: 'general' },
    ...data.flatMap(({ value: category, niches }) =>
      niches.map(({ value, label }) => ({
        value: scopedItemValue(category, value),
        label,
        category,
      })),
    ),
  ];
  const nicheTopics: Record<string, string[]> = Object.fromEntries(
    data.flatMap(({ value: category, niches }) =>
      niches.map(({ value, topics }) => [scopedItemValue(category, value), topics]),
    ),
  );
  const allTopics = Object.values(nicheTopics).flat();
  return {
    categories,
    items,
    topicsMap: { ...nicheTopics, all: allTopics },
    total: allTopics.length,
  };
};

const products = buildGameData(productsData as DataCategory[], 'All Products');
const skills = buildGameData(skillsData as DataCategory[], 'All Skills');
const research = buildGameData(topicsData as DataCategory[], 'All Topics');
const weirdQueries = queries as string[];

export const GAMES: GameConfig[] = [
  {
    id: 'build',
    navLabel: 'Build',
    title: 'Build Products',
    itemLabel: 'Product',
    itemLabelPlural: 'products',
    actionLabel: 'Build It with AI',
    howToTitle: 'How to Build Products with AI',
    totalLabel: 'Products',
    rollValue: 'product',
    sourceName: 'Build Your Own',
    sourceUrl: 'https://github.com/codecrafters-io/build-your-own-x',
    categories: products.categories,
    items: products.items,
    topicsMap: products.topicsMap,
    total: products.total,
    content: BUILD_HOW_TO,
  },
  {
    id: 'develop',
    navLabel: 'Develop',
    title: 'Develop Skills',
    itemLabel: 'Skill',
    itemLabelPlural: 'skills',
    actionLabel: 'Develop It with AI',
    howToTitle: 'How to Develop Skills with AI',
    totalLabel: 'Skills',
    rollValue: 'skill',
    sourceName: 'Bored',
    sourceUrl: 'https://bored-api.appbrewery.com/',
    categories: skills.categories,
    items: skills.items,
    topicsMap: skills.topicsMap,
    total: skills.total,
    content: DEVELOP_HOW_TO,
  },
  {
    id: 'weird-search',
    navLabel: 'Weird Search',
    title: 'Weird Search',
    itemLabel: 'Query',
    itemLabelPlural: 'queries',
    actionLabel: 'Search Weirdly with AI',
    howToTitle: 'How to Weird-Search with AI',
    totalLabel: 'Queries',
    rollValue: 'query',
    sourceName: 'Atlas Obscura',
    sourceUrl: 'https://www.atlasobscura.com/',
    categories: [{ value: 'general', label: 'General' }],
    items: [{ value: 'all', label: 'All Queries', category: 'general' }],
    topicsMap: { all: weirdQueries },
    total: weirdQueries.length,
    content: WEIRD_SEARCH_HOW_TO,
  },
  {
    id: 'research',
    navLabel: 'Research',
    title: 'Deep Research',
    itemLabel: 'Niche',
    itemLabelPlural: 'niches',
    actionLabel: 'Research in Depth with AI',
    howToTitle: 'How to Research with AI',
    totalLabel: 'Topics',
    rollValue: 'topic',
    sourceName: 'Unprompted',
    sourceUrl: 'https://www.unprompted.cool/',
    categories: research.categories,
    items: research.items,
    topicsMap: research.topicsMap,
    total: research.total,
    content: RESEARCH_HOW_TO,
  },
];
