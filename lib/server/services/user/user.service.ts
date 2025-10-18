import { prisma } from '../../db/prisma';
import { getCache, setCache } from '../../db/redis';
import { REDIS_KEYS, CACHE_TTL } from '../../db/redis/keys';
import type { UserProfile, UserPortfolio } from './user.types';

class UserService {
  /**
   * Get user profile
   */
  async getProfile(address: string): Promise<UserProfile | null> {
    const cacheKey = REDIS_KEYS.USER_PROFILE(address);
    const cached = await getCache<UserProfile>(cacheKey);
    if (cached) return cached;
    
    let user = await prisma.user.findUnique({
      where: { address },
    });
    
    if (!user) {
      // Create user on first access
      user = await prisma.user.create({
        data: { address },
      });
    }
    
    const profile: UserProfile = {
      address: user.address,
      username: user.username,
      bio: user.bio,
      avatar: user.avatar,
      totalMarketsCreated: user.totalMarketsCreated,
      totalFeesEarned: user.totalFeesEarned.toString(),
      totalVolume: user.totalVolume.toString(),
      createdAt: user.createdAt,
    };
    
    await setCache(cacheKey, profile, CACHE_TTL.USER_PROFILE);
    return profile;
  }

  /**
   * Get user portfolio with positions and orders
   */
  async getPortfolio(address: string): Promise<UserPortfolio> {
    const cacheKey = REDIS_KEYS.USER_PORTFOLIO(address);
    const cached = await getCache<UserPortfolio>(cacheKey);
    if (cached) return cached;
    
    // Get open orders
    const openOrders = await prisma.order.findMany({
      where: {
        traderAddress: address,
        status: { in: ['OPEN', 'PARTIALLY_FILLED'] },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    
    // Get recent trades
    const trades = await prisma.trade.findMany({
      where: {
        OR: [
          { buyerAddress: address },
          { sellerAddress: address },
        ],
      },
      orderBy: { executedAt: 'desc' },
      take: 50,
    });
    
    const portfolio: UserPortfolio = {
      address,
      activePositions: [], // TODO: Calculate from trades
      openOrders: openOrders.map(o => ({
        orderId: o.orderId.toString(),
        marketId: o.marketId.toString(),
        side: o.side,
        price: o.price,
        amount: o.amount.toString(),
        filled: o.filled.toString(),
      })),
      tradeHistory: trades.map(t => ({
        id: t.id,
        marketId: t.marketId.toString(),
        type: t.buyerAddress === address ? 'BUY' : 'SELL',
        price: t.price,
        amount: t.amount.toString(),
        executedAt: t.executedAt,
      })),
    };
    
    await setCache(cacheKey, portfolio, CACHE_TTL.USER_PORTFOLIO);
    return portfolio;
  }

  /**
   * Update user profile
   */
  async updateProfile(address: string, data: {
    username?: string;
    bio?: string;
    avatar?: string;
  }) {
    const user = await prisma.user.update({
      where: { address },
      data,
    });
    
    // Invalidate cache
    await setCache(REDIS_KEYS.USER_PROFILE(address), null, 0);
    
    return user;
  }
}

export const userService = new UserService();