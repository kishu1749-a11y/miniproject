import { Download, Eraser, X } from 'lucide-react';
import { exportReviewsCsv } from '../data/products';
import {
  SentimentClass,
  SocialPlatform,
  SocialReview,
} from '../types/sentiment';

interface ReviewsSectionProps {
  productName: string;
  reviews: SocialReview[];
  sentimentFilter: SentimentClass | 'all';
  onSentimentFilterChange: (filter: SentimentClass | 'all') => void;
  platformFilter: SocialPlatform | 'all';
  onPlatformFilterChange: (platform: SocialPlatform | 'all') => void;
  showRaw: boolean;
  onToggleRaw: () => void;
}

const FILTER_OPTIONS: Array<{ key: SentimentClass | 'all'; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'positive', label: 'Positive' },
  { key: 'neutral', label: 'Neutral' },
  { key: 'negative', label: 'Negative' },
];

export function ReviewsSection({
  productName,
  reviews,
  sentimentFilter,
  onSentimentFilterChange,
  platformFilter,
  onPlatformFilterChange,
  showRaw,
  onToggleRaw,
}: ReviewsSectionProps) {
  const filtered = reviews.filter((r) => {
    const matchesSentiment = sentimentFilter === 'all' || r.sentiment === sentimentFilter;
    const matchesPlatform = platformFilter === 'all' || r.platform === platformFilter;
    return matchesSentiment && matchesPlatform;
  });

  const handleResetFilters = () => {
    onSentimentFilterChange('all');
    onPlatformFilterChange('all');
  };

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-6 flex flex-col gap-4"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <h2
              id="reviews-heading"
              className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface"
            >
              Classified social comments
            </h2>
            <p className="font-body text-[14px] leading-[20px] text-light-secondary">
              Cleaned comments ready for brand &amp; marketing review
            </p>
          </div>
          {platformFilter !== 'all' && (
            <button
              type="button"
              onClick={() => onPlatformFilterChange('all')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-primary/30 bg-light-surface-variant text-light-on-surface-variant font-body text-[12px] leading-[16px] font-medium hover:bg-light-surface-variant/80 transition-colors cursor-pointer"
              aria-label={`Clear ${platformFilter} platform filter`}
            >
              <span>Channel: {platformFilter}</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1" role="group" aria-label="Filter by sentiment">
            {FILTER_OPTIONS.map((option) => {
              const active = sentimentFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => onSentimentFilterChange(option.key)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded-full font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1 ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleRaw}
            aria-pressed={showRaw}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded border font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1 ${
              showRaw
                ? 'border-light-primary bg-light-surface-variant text-light-on-surface-variant'
                : 'border-light-surface-container-highest bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            <Eraser className="w-4 h-4" aria-hidden="true" />
            <span>{showRaw ? 'Hide raw vs. cleaned' : 'Show raw vs. cleaned'}</span>
          </button>

          <button
            type="button"
            onClick={() => exportReviewsCsv(productName, filtered)}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-light-surface-container-highest bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-120 ease-out whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1"
            title="Download filtered comments as CSV"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-10 text-center border-t border-light-surface-container-high flex flex-col items-center gap-3">
          <p className="font-body text-[14px] leading-[20px] text-light-secondary">
            No sample comments match the selected channel and sentiment filter.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-3.5 py-1.5 rounded bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container font-body text-[12px] leading-[16px] font-medium transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-light-surface-container-high">
          {filtered.map((review) => {
            const badgeClass =
              review.sentiment === 'positive'
                ? 'bg-positive-container text-on-positive-container'
                : review.sentiment === 'negative'
                ? 'bg-negative-container text-on-negative-container'
                : 'bg-neutral-sentiment-container text-on-neutral-sentiment-container';
            const dotClass =
              review.sentiment === 'positive'
                ? 'bg-positive'
                : review.sentiment === 'negative'
                ? 'bg-negative'
                : 'bg-neutral-sentiment';
            const sentimentLabel =
              review.sentiment.charAt(0).toUpperCase() + review.sentiment.slice(1);

            return (
              <article key={review.id} className="py-4 flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        onPlatformFilterChange(
                          platformFilter === review.platform ? 'all' : review.platform
                        )
                      }
                      className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary uppercase hover:text-light-on-surface transition-colors cursor-pointer"
                    >
                      {review.platform}
                    </button>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${badgeClass}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${dotClass} shrink-0`}
                        aria-hidden="true"
                      />
                      <span className="font-body text-[12px] leading-[16px] font-medium">
                        {sentimentLabel}
                      </span>
                    </span>
                  </div>
                  <span className="font-mono text-[12px] leading-[16px] font-medium text-light-secondary">
                    Cleaned &amp; classified
                  </span>
                </div>

                <p className="font-body text-[14px] leading-[20px] text-light-on-surface">
                  {review.cleaned}
                </p>

                {showRaw && (
                  <div className="bg-light-surface-container-low px-3 py-2 rounded border border-light-surface-container-highest flex flex-col gap-1">
                    <p className="font-mono text-[12px] leading-[18px] text-light-secondary break-words">
                      <span className="text-light-on-surface font-semibold">Raw collected: </span>
                      {review.raw}
                    </p>
                    {review.removedItems.length > 0 && (
                      <p className="font-body text-[12px] leading-[16px] text-light-secondary">
                        Stripped: {review.removedItems.join(' · ')}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
