import { trpc } from '@/lib/api/trpc-client';

export function usePriceHistory(
  marketId: string,
  outcomeIndex: number,
  range: '1h' | '24h' | '7d' | '30d' = '24h'
) {
  return trpc.analytics.getPriceHistory.useQuery({
    marketId,
    outcomeIndex,
    range,
  });
}