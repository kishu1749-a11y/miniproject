import {
  ComputedMetrics,
  ProductSentimentData,
  SocialPlatform,
} from '../types/sentiment';

interface PlatformBarsCardProps {
  data: ProductSentimentData;
  metrics: ComputedMetrics;
  activePlatform: SocialPlatform | 'all';
  onPlatformChange: (platform: SocialPlatform | 'all') => void;
}

export function PlatformBarsCard({
  data,
  metrics,
  activePlatform,
  onPlatformChange,
}: PlatformBarsCardProps) {
  const handleToggle = (platform: SocialPlatform) => {
    onPlatformChange(activePlatform === platform ? 'all' : platform);
  };

  return (
    <article className="lg:col-span-7 h-full bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-6 flex flex-col justify-between gap-6">
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div>
          <h2 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
            Sentiment by social platform
          </h2>
          <p className="font-body text-[14px] leading-[20px] text-light-secondary">
            Positive, neutral, and negative share across collected channels
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0 pt-0.5">
          <span className="inline-flex items-center gap-1.5 font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-positive shrink-0" aria-hidden="true" />
            Pos
          </span>
          <span className="inline-flex items-center gap-1.5 font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-neutral-sentiment shrink-0" aria-hidden="true" />
            Neu
          </span>
          <span className="inline-flex items-center gap-1.5 font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-negative shrink-0" aria-hidden="true" />
            Neg
          </span>
        </div>
      </header>

      <div className="flex flex-col gap-3">
        {data.platforms.map((platform) => {
          const isSelected = activePlatform === platform.name;
          const isDimmed = activePlatform !== 'all' && !isSelected;

          return (
            <button
              key={platform.name}
              type="button"
              onClick={() => handleToggle(platform.name)}
              aria-pressed={isSelected}
              title={`Filter comments to ${platform.name}`}
              className={`w-full text-left flex flex-col gap-1.5 px-2.5 py-2 rounded transition-all duration-120 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isSelected
                  ? 'bg-light-surface-container-low ring-1 ring-light-primary/40'
                  : 'hover:bg-light-surface-container-low'
              } ${isDimmed ? 'opacity-55 hover:opacity-100' : 'opacity-100'}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-body text-[14px] leading-[20px] font-medium text-light-on-surface">
                  {platform.name}
                </span>
                <span className="font-mono text-[12px] leading-[16px] font-medium text-light-secondary tabular-nums">
                  {platform.count.toLocaleString()} reviews · {platform.pos}% Pos / {platform.neu}% Neu / {platform.neg}% Neg
                </span>
              </div>
              <div className="w-full h-3 rounded overflow-hidden flex bg-light-surface-container-low">
                <div
                  style={{ width: `${platform.pos}%` }}
                  className="bg-positive bar-segment h-full"
                />
                <div
                  style={{ width: `${platform.neu}%` }}
                  className="bg-neutral-sentiment bar-segment h-full"
                />
                <div
                  style={{ width: `${platform.neg}%` }}
                  className="bg-negative bar-segment h-full"
                />
              </div>
            </button>
          );
        })}
      </div>

      <footer className="pt-3 border-t border-light-surface-container-high flex flex-wrap items-center justify-between gap-2">
        <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
          {activePlatform === 'all'
            ? 'All 5 platforms normalized after bot & URL filtering'
            : `Showing ${activePlatform} — click again to reset`}
        </span>
        <span className="font-mono text-[12px] leading-[16px] font-medium text-light-on-surface tabular-nums">
          {metrics.cleaned.toLocaleString()} total
        </span>
      </footer>
    </article>
  );
}
