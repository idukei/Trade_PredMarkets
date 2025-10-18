import { router } from './trpc';
import { marketRouter } from '../services/market/market.router';
import { tradingRouter } from '../services/trading/trading.router';
import { analyticsRouter } from '../services/analytics/analytics.router';
import { userRouter } from '../services/user/user.router';

/**
 * Root tRPC router
 * All service routers are merged here
 */
export const appRouter = router({
  market: marketRouter,
  trading: tradingRouter,
  analytics: analyticsRouter,
  user: userRouter,
});

export type AppRouter = typeof appRouter;