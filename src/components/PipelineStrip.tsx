import { CloudDownload, Eraser, Layers, TrendingUp } from 'lucide-react';
import { ComputedMetrics, ProductSentimentData } from '../types/sentiment';

interface PipelineStripProps {
  data: ProductSentimentData;
  metrics: ComputedMetrics;
  isRefreshing: boolean;
}

export function PipelineStrip({ data, metrics, isRefreshing }: PipelineStripProps) {
  const netColorClass =
    metrics.net >= 20
      ? 'text-positive'
      : metrics.net >= 0
      ? 'text-light-on-surface'
      : 'text-negative';

  const netIconClass =
    metrics.net >= 20
      ? 'text-positive'
      : metrics.net >= 0
      ? 'text-light-secondary'
      : 'text-negative';

  return (
    <section
      aria-label="Processing pipeline"
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch transition-opacity duration-150 ${
        isRefreshing ? 'opacity-65' : 'opacity-100'
      }`}
    >
      {/* Step 1: Collect */}
      <article className="h-full bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-4 flex flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary uppercase">
            1. Collect social data
          </span>
          <CloudDownload className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-light-on-surface tabular-nums">
            {data.raw.toLocaleString()}
          </p>
          <p className="font-body text-[14px] leading-[20px] text-light-secondary">
            Raw comments across 5 platforms
          </p>
        </div>
      </article>

      {/* Step 2: Clean */}
      <article className="h-full bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-4 flex flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary uppercase">
            2. Clean comments
          </span>
          <Eraser className="w-[18px] h-[18px] text-light-tertiary shrink-0" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-light-on-surface tabular-nums">
            {metrics.cleaned.toLocaleString()}
          </p>
          <p className="font-body text-[14px] leading-[20px] text-light-secondary tabular-nums">
            {data.removed.toLocaleString()} URLs, bots &amp; spam removed
          </p>
        </div>
      </article>

      {/* Step 3: Classify */}
      <article className="h-full bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-4 flex flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary uppercase">
            3. Classify sentiment
          </span>
          <Layers className="w-[18px] h-[18px] text-light-secondary shrink-0" aria-hidden="true" />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-positive-container text-on-positive-container">
            <span className="w-1.5 h-1.5 rounded-full bg-positive shrink-0" aria-hidden="true" />
            <span className="font-mono text-[12px] leading-[16px] font-medium tabular-nums whitespace-nowrap">
              {data.pos.toFixed(1)}% Pos
            </span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neutral-sentiment-container text-on-neutral-sentiment-container">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-sentiment shrink-0" aria-hidden="true" />
            <span className="font-mono text-[12px] leading-[16px] font-medium tabular-nums whitespace-nowrap">
              {data.neu.toFixed(1)}% Neu
            </span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-negative-container text-on-negative-container">
            <span className="w-1.5 h-1.5 rounded-full bg-negative shrink-0" aria-hidden="true" />
            <span className="font-mono text-[12px] leading-[16px] font-medium tabular-nums whitespace-nowrap">
              {data.neg.toFixed(1)}% Neg
            </span>
          </span>
        </div>
      </article>

      {/* Step 4: Net Score */}
      <article className="h-full bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-4 flex flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary uppercase">
            4. Net sentiment score
          </span>
          <TrendingUp className={`w-[18px] h-[18px] shrink-0 ${netIconClass}`} aria-hidden="true" />
        </div>
        <div>
          <p className={`font-mono text-[24px] leading-[32px] tracking-[-0.25px] font-semibold tabular-nums ${netColorClass}`}>
            {metrics.netFormatted}
          </p>
          <p className="font-body text-[14px] leading-[20px] text-light-secondary">
            {metrics.verdict}
          </p>
        </div>
      </article>
    </section>
  );
}
