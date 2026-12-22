import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TIMEPIECES, type CollectionCategory } from '../data/timepieces';
import { ImageWithFallback } from './ImageWithFallback';

type FilterOption = 'All' | CollectionCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'ref';

const FILTER_OPTIONS: FilterOption[] = ['All', 'Classic', 'Modern', 'Heritage'];

interface CatalogueProps {
  activeFilter: FilterOption;
  onFilterChange: (category: FilterOption) => void;
  onNavigateDetail: (ref: string) => void;
}

export function Catalogue({
  activeFilter,
  onFilterChange,
  onNavigateDetail,
}: CatalogueProps) {
  const [sortMode, setSortMode] = useState<SortOption>('featured');

  const filteredAndSorted = useMemo(() => {
    const items = TIMEPIECES.filter(
      (item) => activeFilter === 'All' || item.category === activeFilter
    );

    return [...items].sort((a, b) => {
      if (sortMode === 'price-asc') return a.price - b.price;
      if (sortMode === 'price-desc') return b.price - a.price;
      if (sortMode === 'ref') return a.ref.localeCompare(b.ref);
      return a.order - b.order;
    });
  }, [activeFilter, sortMode]);

  return (
    <>
      {/* Editorial Header */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20">
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="horologue-eyebrow uppercase text-primary">
              Geneva Manufacture Catalogue
            </span>
            <h1 className="font-display text-[32px] md:text-[48px] leading-[1.12] tracking-[-0.015em] text-on-surface uppercase">
              The Collection
            </h1>
            <p className="font-body text-[16px] leading-[26px] font-light text-on-surface-muted text-pretty">
              Every HOROLOGUE reference is produced in strictly numbered annual editions and presented by private enquiry.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters & Sort Toolbar */}
      <section className="border-b border-outline bg-surface-container">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by collection"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onFilterChange(option)}
                  aria-pressed={isSelected}
                  className={`px-6 py-2.5 border horologue-eyebrow uppercase whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline bg-transparent text-on-surface hover:border-primary'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <span className="text-[13px] leading-5 text-on-surface-muted tabular-nums whitespace-nowrap shrink-0">
              {filteredAndSorted.length}{' '}
              {filteredAndSorted.length === 1 ? 'Timepiece' : 'Timepieces'}
            </span>

            <label className="flex items-center gap-3">
              <span className="horologue-eyebrow uppercase text-on-surface-muted whitespace-nowrap shrink-0">
                Sort
              </span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortOption)}
                className="bg-surface text-on-surface border border-outline focus:border-primary focus:outline-none px-4 py-2.5 text-[13px] leading-5 transition-colors duration-150 cursor-pointer"
              >
                <option value="featured">Curated Order</option>
                <option value="price-asc">Indicative Price: Low to High</option>
                <option value="price-desc">Indicative Price: High to Low</option>
                <option value="ref">Reference Number</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          {filteredAndSorted.length === 0 ? (
            <div className="border border-outline bg-surface-container p-12 text-center flex flex-col items-center gap-4">
              <span className="font-headline text-[24px] text-on-surface">
                No references match this collection.
              </span>
              <button
                type="button"
                onClick={() => onFilterChange('All')}
                className="px-6 py-3 bg-primary text-on-primary horologue-cta-label uppercase cursor-pointer"
              >
                View All Timepieces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {filteredAndSorted.map((watch) => (
                <button
                  key={watch.ref}
                  type="button"
                  onClick={() => onNavigateDetail(watch.ref)}
                  className="group text-left bg-surface-container text-on-surface-container border border-outline hover:border-primary p-6 flex flex-col justify-between gap-6 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="flex flex-col gap-4 w-full">
                    <div className="w-full aspect-[3/4] bg-surface border border-outline-subtle overflow-hidden">
                      <ImageWithFallback
                        src={watch.primaryImage}
                        alt={`${watch.name} REF. ${watch.ref}`}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400"
                        fallbackLabel={watch.ref}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="horologue-eyebrow uppercase text-primary">
                          {watch.category}
                        </span>
                        <span className="horologue-eyebrow uppercase text-on-surface-muted tabular-nums">
                          REF. {watch.ref}
                        </span>
                      </div>
                      <h2 className="font-headline text-[24px] leading-8 text-on-surface-container group-hover:text-primary transition-colors duration-150">
                        {watch.name}
                      </h2>
                      <p className="text-[13px] leading-5 text-on-surface-muted text-pretty">
                        {watch.summary}
                      </p>
                    </div>
                  </div>
                  <div className="w-full pt-4 border-t border-outline flex items-center justify-between">
                    <span className="text-[14px] leading-[22px] text-primary tabular-nums">
                      {watch.formattedPrice}
                    </span>
                    <span className="horologue-eyebrow uppercase text-on-surface inline-flex items-center gap-1.5">
                      <span>Inspect</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
