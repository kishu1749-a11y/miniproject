import { FormEvent } from 'react';
import { BarChart3, Search, X } from 'lucide-react';
import { POPULAR_PRODUCTS } from '../data/products';

interface SearchHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (productName: string) => void;
  currentProduct: string;
  recentProducts: string[];
  isRefreshing: boolean;
}

export function SearchHero({
  query,
  onQueryChange,
  onSubmit,
  currentProduct,
  recentProducts,
  isRefreshing,
}: SearchHeroProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSubmit(trimmed);
    }
  };

  const presetSet = new Set(POPULAR_PRODUCTS.map((p) => p.toLowerCase()));
  const customRecent = recentProducts.filter((p) => !presetSet.has(p.toLowerCase()));

  return (
    <section
      aria-labelledby="search-heading"
      className="bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-6 flex flex-col gap-4"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-prose">
          <h1
            id="search-heading"
            className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] sm:text-[36px] sm:leading-[44px] sm:tracking-[-0.5px] font-bold text-light-on-surface text-balance"
          >
            Search any product across social media
          </h1>
          <p className="font-body text-[14px] leading-[20px] text-light-secondary mt-1.5 text-pretty">
            Collects public reviews from X, Reddit, YouTube, Instagram, and TikTok, strips spam and noise, and classifies sentiment into Positive, Negative, and Neutral.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
            Formula:
          </span>
          <span className="font-mono text-[12px] leading-[16px] font-medium bg-light-surface-container-low text-light-on-surface px-2.5 py-1 rounded border border-light-surface-container-highest whitespace-nowrap">
            Net = %Pos − %Neg
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 w-full bg-light-surface border border-light-surface-container-highest rounded px-2 py-1.5 focus-within:border-light-primary transition-colors duration-120 ease-out"
      >
        <div className="flex items-center flex-1 min-w-0">
          <Search
            className="w-5 h-5 text-light-secondary mr-2 ml-1 shrink-0"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            aria-label="Search any product name"
            placeholder="Type any product name (e.g. Dyson Airwrap, Tesla Model 3, Nike Pegasus 41)..."
            className="flex-1 min-w-0 bg-transparent border-0 py-1.5 focus:outline-none focus:ring-0 font-body text-[16px] leading-[24px] text-light-on-surface placeholder:text-light-secondary"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search input"
              className="p-1.5 rounded text-light-secondary hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={!query.trim() || isRefreshing}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1 transition-colors duration-120 ease-out shrink-0 disabled:opacity-60 cursor-pointer"
        >
          <BarChart3 className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="font-body text-[14px] leading-[20px] font-medium whitespace-nowrap">
            Analyze product
          </span>
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
          Popular products:
        </span>
        {POPULAR_PRODUCTS.map((product) => {
          const active = product.toLowerCase() === currentProduct.toLowerCase();
          return (
            <button
              key={product}
              type="button"
              onClick={() => onSubmit(product)}
              aria-pressed={active}
              className={`px-3 py-1 rounded-full border font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1 ${
                active
                  ? 'border-light-primary bg-light-surface-variant text-light-on-surface-variant'
                  : 'border-light-surface-container-highest bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              {product}
            </button>
          );
        })}

        {customRecent.length > 0 && (
          <>
            <span className="text-light-surface-container-highest mx-1" aria-hidden="true">
              |
            </span>
            <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
              Recent:
            </span>
            {customRecent.map((product) => {
              const active = product.toLowerCase() === currentProduct.toLowerCase();
              return (
                <button
                  key={product}
                  type="button"
                  onClick={() => onSubmit(product)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded-full border font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1 ${
                    active
                      ? 'border-light-primary bg-light-surface-variant text-light-on-surface-variant'
                      : 'border-light-surface-container-highest bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {product}
                </button>
              );
            })}
          </>
        )}
      </div>
    </section>
  );
}
