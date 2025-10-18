import { z } from 'zod';
import { router, publicProcedure, protectedProcedure } from '../../trpc/trpc';
import { userService } from './user.service';

export const userRouter = router({
  getProfile: publicProcedure
    .input(z.object({
      address: z.string(),
    }))
    .query(async ({ input }) => {
      return userService.getProfile(input.address);
    }),
  
  getPortfolio: protectedProcedure
    .query(async ({ ctx }) => {
      return userService.getPortfolio(ctx.user.address);
    }),
  
  updateProfile: protectedProcedure
    .input(z.object({
      username: z.string().min(3).max(20).optional(),
      bio: z.string().max(500).optional(),
      avatar: z.string().url().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      return userService.updateProfile(ctx.user.address, input);
    }),
});