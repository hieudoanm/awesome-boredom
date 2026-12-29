import type { FC } from 'react';
import { PiCaretDown, PiCaretRight, PiCheckBold } from 'react-icons/pi';
import type { Category, Item } from '../types';
import {
  AllItemsIcon,
  CATEGORY_ICONS,
  ITEM_ICONS,
  pickIcon,
  renderIcon,
} from './item-select-icons';

export interface ItemGroup {
  category: Category;
  items: Item[];
}

interface ItemSelectOptionsProps {
  filtered: ItemGroup[];
  expanded: Set<string>;
  search: string;
  value: string;
  allLabel: string;
  onToggleExpand: (categoryValue: string) => void;
  onSelect: (value: string) => void;
}

export const ItemSelectOptions: FC<ItemSelectOptionsProps> = ({
  filtered,
  expanded,
  search,
  value,
  allLabel,
  onToggleExpand,
  onSelect,
}) => (
  <div className="max-h-[55vh] overflow-y-auto">
    <button
      type="button"
      onClick={() => onSelect('all')}
      className={`flex w-full cursor-pointer items-center gap-2 rounded-xl border-none px-3 py-2.5 text-left text-sm font-semibold transition-colors duration-150 ${
        value === 'all' ? 'bg-accent/20 text-accent' : 'text-base-content hover:bg-base-content/10'
      }`}
    >
      <AllItemsIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="flex-1">{allLabel}</span>
      {value === 'all' && <PiCheckBold className="h-3.5 w-3.5 shrink-0" />}
    </button>

    <div className="border-base-content/10 mx-2 my-1 border-t" />

    {filtered.map(({ category, items: categoryItems }) => {
      const isExpanded = search.trim().length > 0 || expanded.has(category.value);
      const CategoryIcon = pickIcon(category.value, CATEGORY_ICONS);
      return (
        <div key={category.value}>
          <button
            type="button"
            onClick={() => onToggleExpand(category.value)}
            className="text-base-content/50 flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-xs font-bold tracking-wider uppercase"
          >
            {isExpanded ? (
              <PiCaretDown className="h-3 w-3" />
            ) : (
              <PiCaretRight className="h-3 w-3" />
            )}
            {renderIcon(CategoryIcon, 'h-3.5 w-3.5')}
            <span>{category.label}</span>
            <span className="text-base-content/30 ml-auto">{categoryItems.length}</span>
          </button>
          {isExpanded &&
            categoryItems.map(({ label, value: itemValue }) => {
              const ItemIcon = pickIcon(itemValue, ITEM_ICONS);
              return (
                <button
                  type="button"
                  key={itemValue}
                  onClick={() => onSelect(itemValue)}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-xl border-none px-3 py-2 pl-10 text-left text-sm font-medium transition-colors duration-150 ${
                    itemValue === value
                      ? 'bg-accent/20 text-accent'
                      : 'text-base-content hover:bg-base-content/10'
                  }`}
                >
                  {renderIcon(ItemIcon, 'h-4 w-4 shrink-0')}
                  <span className="flex-1">{label}</span>
                  {itemValue === value && <PiCheckBold className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
        </div>
      );
    })}
  </div>
);
