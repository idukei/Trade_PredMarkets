import { z } from 'zod';
import { router, publicProcedure, protectedProcedure } from '../../trpc/trpc';
import { marketService } from './market.service';

export const marketRouter = router({
  getList: publicProcedure
    .input(z.object({
      category: z.string().optional(),
      status: z.enum(['ACTIVE', 'CLOSED', 'RESOLVED']).optional(),
      marketType: z.enum(['TRADITIONAL', 'USER_CREATED', 'ALL']).optional().default('ALL'),
      search: z.string().optional(),
      page: z.number().default(1),
      limit: z.number().min(1).max(100).default(20),
    }))
    .query(async ({ input }) => {
      return marketService.getMarkets(input);
    }),
  
  getDetail: publicProcedure
    .input(z.object({
      marketId: z.string(),
    }))
    .query(async ({ input }) => {
      return marketService.getMarketDetail(input.marketId);
    }),
  
  getCurrentPrices: publicProcedure
    .input(z.object({
      marketId: z.string(),
    }))
    .query(async ({ input }) => {
      return marketService.getCurrentPrices(input.marketId);
    }),
  
  prepareCreateUserMarket: protectedProcedure
    .input(z.object({
      question: z.string().min(20).max(500),
      outcomes: z.array(z.string()).min(2).max(10),
      category: z.string(),
      endTime: z.date(),
      description: z.string().optional(),
      imageUrl: z.string().optional(),
      initialLiquidity: z.number().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      return marketService.prepareCreateUserMarket(input, ctx.user.address);
    }),
});