import { useState } from 'react';
import {
  ComputedMetrics,
  ProductSentimentData,
  SentimentClass,
} from '../types/sentiment';

interface SentimentDonutCardProps {
  data: ProductSentimentData;
  metrics: ComputedMetrics;
  activeFilter: SentimentClass | 'all';
  onFilterChange: (filter: SentimentClass | 'all') => void;
}

const RADIUS = 46;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ~289.0265

export function SentimentDonutCard({
  data,
  metrics,
  activeFilter,
  onFilterChange,
}: SentimentDonutCardProps) {
  const [hovered, setHovered] = useState<SentimentClass | null>(null);

  const posLen = (data.pos / 100) * CIRCUMFERENCE;
  const neuLen = (data.neu / 100) * CIRCUMFERENCE;
  const negLen = Math.max(0, CIRCUMFERENCE - posLen - neuLen);

  const classes: Array<{
    key: SentimentClass;
    label: string;
    pct: number;
    count: number;
    color: string;
    dotClass: string;
    length: number;
    offset: number;
  }> = [
    {
      key: 'positive',
      label: 'Positive',
      pct: data.pos,
      count: metrics.posCount,
      color: '#15803D',
      dotClass: 'bg-positive',
      length: posLen,
      offset: 0,
    },
    {
      key: 'neutral',
      label: 'Neutral',
      pct: data.neu,
      count: metrics.neuCount,
      color: '#475569',
      dotClass: 'bg-neutral-sentiment',
      length: neuLen,
      offset: -posLen,
    },
    {
      key: 'negative',
      label: 'Negative',
      pct: data.neg,
      count: metrics.negCount,
      color: '#B91C1C',
      dotClass: 'bg-negative',
      length: negLen,
      offset: -(posLen + neuLen),
    },
  ];

  const focusedKey: SentimentClass =
    hovered ?? (activeFilter !== 'all' ? activeFilter : 'positive');
  const focused = classes.find((c) => c.key === focusedKey) ?? classes[0];

  const handleToggle = (key: SentimentClass) => {
    onFilterChange(activeFilter === key ? 'all' : key);
  };

  return (
    <article className="lg:col-span-5 h-full bg-light-surface-container-lowest border border-light-surface-container-highest rounded p-6 flex flex-col justify-between gap-6">
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
            Sentiment breakdown
          </h2>
          <p className="font-body text-[14px] leading-[20px] text-light-secondary truncate">
            {data.name} · {metrics.cleaned.toLocaleString()} cleaned reviews
          </p>
        </div>
        <span className="font-mono text-[12px] leading-[16px] font-medium bg-light-surface-container-low text-light-on-surface px-2.5 py-1 rounded whitespace-nowrap shrink-0">
          3 Classes
        </span>
      </header>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full -rotate-90"
            role="img"
            aria-label={`Sentiment classification donut chart: ${data.pos.toFixed(1)}% positive, ${data.neu.toFixed(1)}% neutral, ${data.neg.toFixed(1)}% negative`}
          >
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="#ECEEF0"
              strokeWidth="14"
            />
            {classes.map((item) => {
              const dimmed =
                (hovered !== null && hovered !== item.key) ||
                (hovered === null && activeFilter !== 'all' && activeFilter !== item.key);
              return (
                <circle
                  key={item.key}
                  cx="60"
                  cy="60"
                  r={RADIUS}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={hovered === item.key ? 16 : 14}
                  strokeDasharray={`${item.length.toFixed(1)} ${CIRCUMFERENCE.toFixed(1)}`}
                  strokeDashoffset={item.offset.toFixed(1)}
                  opacity={dimmed ? 0.35 : 1}
                  className="donut-segment cursor-pointer"
                  onMouseEnter={() => setHovered(item.key)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => handleToggle(item.key)}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="font-mono text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-light-on-surface tabular-nums">
              {focused.pct.toFixed(1)}%
            </span>
            <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
              {focused.label}
            </span>
          </div>
        </div>

        <div className="flex-1 w-full flex flex-col gap-2">
          {classes.map((item) => {
            const isSelected = activeFilter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleToggle(item.key)}
                onMouseEnter={() => setHovered(item.key)}
                onMouseLeave={() => setHovered(null)}
                aria-pressed={isSelected}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded text-left transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isSelected
                    ? 'bg-light-surface-container-low ring-1 ring-light-surface-container-highest'
                    : 'hover:bg-light-surface-container-low'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className={`w-3 h-3 rounded-[2px] shrink-0 ${item.dotClass}`} aria-hidden="true" />
                  <span className="font-body text-[14px] leading-[20px] text-light-on-surface">
                    {item.label}
                  </span>
                </span>
                <span className="font-mono text-[12px] leading-[16px] font-medium text-light-on-surface tabular-nums whitespace-nowrap">
                  {item.count.toLocaleString()} ({item.pct.toFixed(1)}%)
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <footer className="pt-3 border-t border-light-surface-container-high flex flex-wrap items-center justify-between gap-2">
        <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary">
          Top praise: {data.praise}
        </span>
        <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-negative">
          Top complaint: {data.complaint}
        </span>
      </footer>
    </article>
  );
}
