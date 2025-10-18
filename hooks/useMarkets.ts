import { trpc } from '@/lib/api/trpc-client';

export function useMarkets(filters?: {
  category?: string;
  status?: string;
  marketType?: string;
  search?: string;
}) {
  return trpc.market.getList.useQuery({
    ...filters,
    page: 1,
    limit: 20,
  });
}