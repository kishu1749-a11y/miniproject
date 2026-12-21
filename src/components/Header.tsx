import { LineChart, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function Header({ onRefresh, isRefreshing }: HeaderProps) {
  return (
    <header className="bg-light-surface-container-lowest border-b border-light-surface-container-highest sticky top-0 z-20">
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <LineChart className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="font-headline text-[16px] leading-none font-semibold text-light-on-surface block truncate whitespace-nowrap">
              sentiment analysis
            </span>
            <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-secondary block truncate">
              Social Listening &amp; Review Intelligence
            </span>
          </div>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-4 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-positive-container text-on-positive-container whitespace-nowrap">
            <span
              role="status"
              aria-label="All social channels connected"
              className="inline-block w-2 h-2 rounded-full bg-positive shrink-0"
            />
            <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium">
              5 Social Channels Live
            </span>
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Re-run social collection"
            title="Re-run social collection"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-surface-container-highest hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-1 transition-colors duration-120 ease-out disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={`w-[18px] h-[18px] ${isRefreshing ? 'animate-spin text-light-primary' : ''}`}
              aria-hidden="true"
            />
          </button>
        </nav>
      </div>
    </header>
  );
}
