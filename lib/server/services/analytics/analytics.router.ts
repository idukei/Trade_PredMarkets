import { z } from 'zod';
import { router, publicProcedure } from '../../trpc/trpc';
import { analyticsService } from './analytics.service';

export const analyticsRouter = router({
  getPriceHistory: publicProcedure
    .input(z.object({
      marketId: z.string(),
      outcomeIndex: z.number().min(0),
      range: z.enum(['1h', '24h', '7d', '30d']).default('24h'),
    }))
    .query(async ({ input }) => {
      return analyticsService.getPriceHistory(input);
    }),
  
  getMarketStats: publicProcedure
    .input(z.object({
      marketId: z.string(),
    }))
    .query(async ({ input }) => {
      return analyticsService.getMarketStats(input.marketId);
    }),
});