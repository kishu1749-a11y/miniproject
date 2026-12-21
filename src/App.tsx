import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { PipelineStrip } from './components/PipelineStrip';
import { PlatformBarsCard } from './components/PlatformBarsCard';
import { ReviewsSection } from './components/ReviewsSection';
import { SearchHero } from './components/SearchHero';
import { SentimentDonutCard } from './components/SentimentDonutCard';
import {
  computeMetrics,
  getProductSentiment,
  POPULAR_PRODUCTS,
} from './data/products';
import { SentimentClass, SocialPlatform } from './types/sentiment';

const STORAGE_KEY = 'sentiment-dashboard-recent-products';
const DEFAULT_PRODUCT = POPULAR_PRODUCTS[0];

function loadRecentProducts(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string').slice(0, 5)
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentProduct, setCurrentProduct] = useState<string>(DEFAULT_PRODUCT);
  const [query, setQuery] = useState<string>(DEFAULT_PRODUCT);
  const [sentimentFilter, setSentimentFilter] = useState<SentimentClass | 'all'>('all');
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>('all');
  const [showRaw, setShowRaw] = useState<boolean>(false);
  const [jitterSeed, setJitterSeed] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [recentProducts, setRecentProducts] = useState<string[]>(() => loadRecentProducts());
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recentProducts));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentProducts]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const data = useMemo(
    () => getProductSentiment(currentProduct, jitterSeed),
    [currentProduct, jitterSeed]
  );

  const metrics = useMemo(() => computeMetrics(data), [data]);

  const runRefreshPulse = (callback: () => void) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setIsRefreshing(true);
    timerRef.current = window.setTimeout(() => {
      callback();
      setIsRefreshing(false);
      timerRef.current = null;
    }, 220);
  };

  const handleAnalyzeProduct = (productName: string) => {
    const trimmed = productName.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setSentimentFilter('all');
    setPlatformFilter('all');

    runRefreshPulse(() => {
      setCurrentProduct(trimmed);
      setJitterSeed(0);
      setRecentProducts((prev) => {
        const filtered = prev.filter((p) => p.toLowerCase() !== trimmed.toLowerCase());
        return [trimmed, ...filtered].slice(0, 5);
      });
    });
  };

  const handleRefresh = () => {
    runRefreshPulse(() => {
      setJitterSeed((prev) => prev + 1);
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header onRefresh={handleRefresh} isRefreshing={isRefreshing} />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 py-8 flex flex-col gap-8">
        <SearchHero
          query={query}
          onQueryChange={setQuery}
          onSubmit={handleAnalyzeProduct}
          currentProduct={currentProduct}
          recentProducts={recentProducts}
          isRefreshing={isRefreshing}
        />

        <PipelineStrip data={data} metrics={metrics} isRefreshing={isRefreshing} />

        <section
          aria-label="Sentiment charts and graphs"
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch transition-opacity duration-150 ${
            isRefreshing ? 'opacity-65' : 'opacity-100'
          }`}
        >
          <SentimentDonutCard
            data={data}
            metrics={metrics}
            activeFilter={sentimentFilter}
            onFilterChange={setSentimentFilter}
          />
          <PlatformBarsCard
            data={data}
            metrics={metrics}
            activePlatform={platformFilter}
            onPlatformChange={setPlatformFilter}
          />
        </section>

        <ReviewsSection
          productName={data.name}
          reviews={data.reviews}
          sentimentFilter={sentimentFilter}
          onSentimentFilterChange={setSentimentFilter}
          platformFilter={platformFilter}
          onPlatformFilterChange={setPlatformFilter}
          showRaw={showRaw}
          onToggleRaw={() => setShowRaw((prev) => !prev)}
        />
      </main>
    </div>
  );
}
