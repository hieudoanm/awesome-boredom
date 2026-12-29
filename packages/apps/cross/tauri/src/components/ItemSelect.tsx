import type { FC } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PiCaretDown, PiMagnifyingGlass } from 'react-icons/pi';
import type { Category, Item } from '../types';
import { ItemSelectOptions } from './ItemSelectOptions';
import { AllItemsIcon, CATEGORY_ICONS, pickIcon, renderIcon } from './item-select-icons';

interface ItemSelectProps {
  categories: Category[];
  items: Item[];
  value: string;
  onChange: (value: string) => void;
  allLabel?: string;
  placeholder?: string;
}

export const ItemSelect: FC<ItemSelectProps> = ({
  categories,
  items,
  value,
  onChange,
  allLabel = 'All',
  placeholder = 'Search…',
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const active = items.find((item) => item.value === value);
  const activeCategory = categories.find((category) => category.value === active?.category);
  const ActiveIcon =
    value === 'all'
      ? AllItemsIcon
      : pickIcon(activeCategory?.value ?? active?.value ?? 'all', CATEGORY_ICONS);

  useEffect(() => {
    if (!open) return;
    const handle = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
        setSearch('');
        setFilterCat(null);
      }
    };
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return categories
      .map((category) => {
        const matched = items.filter(
          (item) =>
            item.category === category.value &&
            (filterCat === null || category.value === filterCat) &&
            (!query ||
              item.label.toLowerCase().includes(query) ||
              category.label.toLowerCase().includes(query)),
        );
        return { category, items: matched };
      })
      .filter((group) => group.items.length > 0);
  }, [categories, items, search, filterCat]);

  const toggleExpand = (categoryValue: string) => {
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(categoryValue)) next.delete(categoryValue);
      else next.add(categoryValue);
      return next;
    });
  };

  const selectItem = (nextValue: string) => {
    onChange(nextValue);
    setOpen(false);
    setSearch('');
    setFilterCat(null);
  };

  return (
    <div ref={ref} className="relative z-10 w-full max-w-md">
      <button
        type="button"
        onClick={() => {
          if (!open) {
            setSearch('');
            setFilterCat(null);
          }
          setOpen((previous) => !previous);
        }}
        className={`flex w-full cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
          open
            ? 'border-accent/50 bg-accent/10 text-accent'
            : 'border-base-content/20 bg-base-content/5 text-base-content'
        }`}
      >
        {renderIcon(ActiveIcon, 'h-4 w-4 shrink-0')}
        <span className="flex-1 truncate text-left">{active?.label ?? allLabel}</span>
        <PiCaretDown
          className={`ml-0.5 h-3 w-3 shrink-0 transition-transform duration-200 ${
            open ? 'text-accent rotate-180' : 'text-base-content/70'
          }`}
        />
      </button>

      {open && (
        <div className="border-base-content/10 bg-base-200 absolute right-0 left-0 z-50 mt-2 rounded-2xl border p-1.5 shadow-2xl shadow-black/50 transition-all duration-200">
          <div className="px-2 pt-1 pb-1">
            <div className="border-base-content/10 bg-base-300 flex items-center gap-2 rounded-xl border px-3 py-2 text-sm">
              <PiMagnifyingGlass className="text-base-content/50 h-4 w-4 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={placeholder}
                className="w-full bg-transparent outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1 px-2 pb-2">
            <button
              type="button"
              onClick={() => setFilterCat(null)}
              className={`cursor-pointer rounded-full px-2 py-0.5 text-xs font-semibold tracking-wide transition-colors ${
                filterCat === null
                  ? 'bg-accent/20 text-accent'
                  : 'text-base-content/60 hover:bg-base-content/10'
              }`}
            >
              All
            </button>
            {categories.map((category) => {
              const CategoryIcon = pickIcon(category.value, CATEGORY_ICONS);
              return (
                <button
                  type="button"
                  key={category.value}
                  title={category.label}
                  onClick={() =>
                    setFilterCat((previous) =>
                      previous === category.value ? null : category.value,
                    )
                  }
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-xs font-semibold tracking-wide transition-colors ${
                    filterCat === category.value
                      ? 'bg-accent/20 text-accent'
                      : 'text-base-content/60 hover:bg-base-content/10'
                  }`}
                >
                  {renderIcon(CategoryIcon, 'h-3.5 w-3.5')}
                </button>
              );
            })}
          </div>

          <ItemSelectOptions
            filtered={filtered}
            expanded={expanded}
            search={search}
            value={value}
            allLabel={allLabel}
            onToggleExpand={toggleExpand}
            onSelect={selectItem}
          />
        </div>
      )}
    </div>
  );
};
