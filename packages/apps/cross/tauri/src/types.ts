export interface Category {
  value: string;
  label: string;
}

export interface Item {
  value: string;
  label: string;
  category: string;
}

export interface DataNiche {
  value: string;
  label: string;
  topics: string[];
}

export interface DataCategory {
  value: string;
  label: string;
  niches: DataNiche[];
}

export type GameId = 'build' | 'develop' | 'weird-search' | 'research';

export interface GameConfig {
  id: GameId;
  navLabel: string;
  title: string;
  itemLabel: string;
  itemLabelPlural: string;
  actionLabel: string;
  howToTitle: string;
  totalLabel: string;
  rollValue: string;
  sourceName: string;
  sourceUrl: string;
  categories: Category[];
  items: Item[];
  topicsMap: Record<string, string[]>;
  total: number;
  content: string;
}
