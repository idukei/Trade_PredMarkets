'use client';

import { useMarketDetail } from '@/hooks/useMarketDetail';
import { usePriceHistory } from '@/hooks/usePriceHistory';
import { QuickTradingPanel } from '@/components/features/market-detail/QuickTradingPanel';
import { PriceEvolutionChart } from '@/components/features/market-detail/PriceEvolutionChart';
import { MarketHeader, MarketStats, RecentTrades } from '@/components/features/placeholders';
import { Skeleton } from '@/components/ui/skeleton';

export default function MarketDetailPage({ params }: { params: { id: string } }) {
  const { data: market, isLoading } = useMarketDetail(params.id);
  const { data: priceHistory } = usePriceHistory(params.id, 0, '24h');
  const { data: currentPrices } = useMarketDetail(params.id); // TODO: separate endpoint

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-32 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-96" />
            <Skeleton className="h-64" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        </div>
      </div>
    );
  }

  if (!market) {
    return <div className="container mx-auto px-4 py-8">Market not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <MarketHeader />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-6">
          <PriceEvolutionChart market={market} priceHistory={priceHistory || []} />
          <MarketStats />
          <RecentTrades />
        </div>
        
        <div className="space-y-6">
          <QuickTradingPanel 
            market={market} 
            currentPrices={currentPrices || { outcomes: [] }} 
          />
        </div>
      </div>
    </div>
  );
}