import { trpc } from '@/lib/api/trpc-client';

export function useMarketDetail(marketId: string) {
  return trpc.market.getDetail.useQuery({ marketId });
}

export function useCurrentPrices(marketId: string) {
  return trpc.market.getCurrentPrices.useQuery({ marketId });
}