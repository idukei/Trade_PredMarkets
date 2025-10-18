import { z } from 'zod';
import { router, publicProcedure, protectedProcedure } from '../../trpc/trpc';
import { tradingService } from './trading.service';

export const tradingRouter = router({
  preparePlaceOrder: protectedProcedure
    .input(z.object({
      marketId: z.string(),
      outcomeIndex: z.number().min(0),
      side: z.enum(['BUY', 'SELL']),
      price: z.number().min(0).max(10000),
      amount: z.number().positive(),
    }))
    .mutation(async ({ input, ctx }) => {
      return tradingService.preparePlaceOrder(input, ctx.user.address);
    }),
  
  getOrderBook: publicProcedure
    .input(z.object({
      marketId: z.string(),
      outcomeIndex: z.number().min(0),
    }))
    .query(async ({ input }) => {
      return tradingService.getOrderBook(input.marketId, input.outcomeIndex);
    }),
  
  getRecentTrades: publicProcedure
    .input(z.object({
      marketId: z.string(),
      limit: z.number().min(1).max(100).default(50),
    }))
    .query(async ({ input }) => {
      return tradingService.getRecentTrades(input.marketId, input.limit);
    }),
});