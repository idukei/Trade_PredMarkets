import { prisma } from '../../db/prisma';
import { getCache, setCache } from '../../db/redis';
import { REDIS_KEYS, CACHE_TTL } from '../../db/redis/keys';
import type { PriceHistoryInput, PricePoint, MarketStatsData } from './analytics.types';

class AnalyticsService {
  /**
   * Get price history for specific outcome
   */
  async getPriceHistory(input: PriceHistoryInput): Promise<PricePoint[]> {
    const cacheKey = REDIS_KEYS.PRICE_HISTORY(
      input.marketId,
      input.outcomeIndex,
      input.range
    );
    const cached = await getCache<PricePoint[]>(cacheKey);
    if (cached) return cached;
    
    const hoursBack = this.getRangeHours(input.range);
    const since = new Date(Date.now() - hoursBack * 60 * 60 * 1000);
    
    const history = await prisma.priceHistory.findMany({
      where: {
        marketId: BigInt(input.marketId),
        outcomeIndex: input.outcomeIndex,
        timestamp: { gte: since },
      },
      orderBy: { timestamp: 'asc' },
    });
    
    const result = history.map(h => ({
      timestamp: h.timestamp,
      price: h.price,
    }));
    
    await setCache(cacheKey, result, CACHE_TTL.PRICE_HISTORY);
    return result;
  }

  /**
   * Get market statistics
   */
  async getMarketStats(marketId: string): Promise<MarketStatsData> {
    const cacheKey = REDIS_KEYS.MARKET_STATS(marketId);
    const cached = await getCache<MarketStatsData>(cacheKey);
    if (cached) return cached;
    
    const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    
    const [trades, uniqueTraders] = await Promise.all([
      prisma.trade.findMany({
        where: {
          marketId: BigInt(marketId),
          executedAt: { gte: since24h },
        },
      }),
      prisma.trade.findMany({
        where: {
          marketId: BigInt(marketId),
          executedAt: { gte: since24h },
        },
        select: {
          buyerAddress: true,
          sellerAddress: true,
        },
        distinct: ['buyerAddress', 'sellerAddress'],
      }),
    ]);
    
    const totalVolume = trades.reduce(
      (sum, t) => sum + Number(t.amount) * t.price / 10000,
      0
    );
    
    const stats: MarketStatsData = {
      totalVolume24h: totalVolume,
      totalTrades24h: trades.length,
      uniqueTraders24h: uniqueTraders.length,
      averageTradeSize: trades.length > 0 ? totalVolume / trades.length : 0,
    };
    
    await setCache(cacheKey, stats, CACHE_TTL.MARKET_STATS);
    return stats;
  }

  private getRangeHours(range: string): number {
    const map = { '1h': 1, '24h': 24, '7d': 168, '30d': 720 };
    return map[range as keyof typeof map] || 24;
  }
}

export const analyticsService = new AnalyticsService();