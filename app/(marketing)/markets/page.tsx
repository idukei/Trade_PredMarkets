'use client';

import { useMarkets } from '@/hooks/useMarkets';
import { MarketCard } from '@/components/features/markets/MarketCard';
import { Skeleton } from '@/components/ui/skeleton';
import { SearchBar, MarketFilters } from '@/components/features/placeholders';

export default function MarketsPage() {
  const { data, isLoading } = useMarkets();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Markets</h1>
      
      <div className="mb-6 space-y-4">
        <SearchBar />
        <MarketFilters />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.markets.map((market: any) => (
            <MarketCard key={market.id} market={market} />
          ))}
        </div>
      )}
    </div>
  );
}